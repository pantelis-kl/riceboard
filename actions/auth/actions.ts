"use server";

import { createClient } from "@/lib/supabase/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export type ActionState={
    values?:{
        full_name?:string,
        email?:string
    },
    errors:{
        full_name?:string,
        email?:string,
        password?:string,
        confirm_password?:string,
        form?:string,
    },
    success?:boolean
}
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePassword(password: string): string | undefined {
  if (!password) return "Please enter a password";
  if (password.length < 8) return "Password must be at least 8 characters";
  if (!/[A-Z]/.test(password)) return "Password must include at least one uppercase letter";
  if (!/\d/.test(password)) return "Password must include at least one number";
  return undefined;
}

export async function signIn(prevState:ActionState,formData:FormData):Promise<ActionState>{
    const email = (formData.get("email") as string)?.trim().toLowerCase() ?? "";
    const password = (formData.get("password") as string) ?? "";
    const errors:ActionState["errors"]={};

    if(!email) errors.email="Please enter your email";
    else if(!emailRegex.test(email)) errors.email="Please enter a valid email";
    if(!password) errors.password="Please enter your password";

    if(Object.keys(errors).length>0) return {errors};

    const supabase=await createClient();
    
    const {error:signInError}=await supabase.auth.signInWithPassword({email,password});
    if(signInError){
        const message=signInError.message==="Invalid login credentials"?
        "Invalid email or password":
        signInError.message
        return {errors:{form:message}}
    }
    redirect('/dashboard');
}

export async function signUp(prevState:ActionState,formData:FormData):Promise<ActionState>{
    const full_name=(formData.get("full_name") as string)?.trim() ?? "";
    const email=(formData.get("email") as string)?.trim().toLowerCase() ?? "";
    const password=(formData.get("password") as string) ?? "";
    const confirm_password=(formData.get("confirm_password") as string) ?? "";
    const errors:ActionState['errors']={};

    if(!full_name) errors.full_name="Please enter your full name";
    if(!email) errors.email="Please enter your email";
    else if(!emailRegex.test(email)) errors.email="Please enter a valid email";
    const passwordError=validatePassword(password)
    if(passwordError) errors.password=passwordError;
    else if(!confirm_password) errors.confirm_password="Please confirm your password";
    else if(password!==confirm_password) errors.confirm_password="Passwords do not match";
    if(Object.keys(errors).length>0) return {errors,values:{full_name,email},success:false}

    const supabase=await createClient();
    const origin=(await headers()).get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL;
    const {error:signUpError}=await supabase.auth.signUp({
        email,
        password,
        options:{
            data:{full_name},
            emailRedirectTo:`${origin}/auth/confirm?next=/dashboard`
        }
    });
    if(signUpError) return {errors:{form:signUpError.message},values:{full_name,email},success:false};
    redirect(`/confirm-email?email=${encodeURIComponent(email)}`);
}

export async function forgotPassword(prevState:ActionState,formData:FormData):Promise<ActionState>{
    const email=(formData.get("email") as string)?.trim().toLocaleLowerCase() ?? "";
    const errors:ActionState['errors']={};

    if(!email) errors.email="Please enter your email";
    else if(!emailRegex.test(email)) errors.email="Please enter a valid email";
    if(Object.keys(errors).length>0) return {values:{email},errors,success:false}

    const origin=(await headers()).get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL;
    const supabase=await createClient();
    const {error:passwordError}=await supabase.auth.resetPasswordForEmail(email,{
        redirectTo:`${origin}/auth/confirm?next=/reset-password`
    });
    if(passwordError) return {values:{email},errors:{form:passwordError.message},success:false};
    return {errors,success:true}
}

export async function resetPassword(prevState:ActionState,formData:FormData):Promise<ActionState>{
    const password=(formData.get("password") as string) ?? "";
    const confirm_password=(formData.get("confirm_password") as string) ?? "";
    const errors:ActionState['errors']={};
    const passwordError=validatePassword(password);
    if(passwordError) errors.password=passwordError;
    else if(!confirm_password) errors.confirm_password="Please confirm your password";
    else if(password!==confirm_password) errors.confirm_password="Passwords do not match";
    if(Object.keys(errors).length>0) return {errors,success:false}

    const supabase=await createClient();
    const {data:{user},error:userError}=await supabase.auth.getUser();
    if(userError || !user || user.is_anonymous) redirect('/forgot-password?error=expired');

    const {error:resetError}=await supabase.auth.updateUser({password});
    if(resetError) return {errors:{form:resetError.message},success:false};
    redirect('/dashboard');
}

export async function signInWithOauth(provider:"google" | "github"){
    const supabase=await createClient();
    const origin = (await headers()).get("origin");
    const {data,error:oauthError}=await supabase.auth.signInWithOAuth({provider,
        options:{redirectTo:`${origin}/auth/confirm?next=/dashboard`}
    });

    if(oauthError || !data?.url) redirect('/sign-in?error=oauth');
    redirect(data.url);
}