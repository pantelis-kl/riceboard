
export function getRice(reach:number,impact:number,confidence:number,effort:number){
    return Number(Math.round((reach*impact*(confidence)/100)/effort));
}