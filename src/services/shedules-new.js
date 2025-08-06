import { apiConfig } from "./api-config"

export async function sheduleNew({id, name, when}){
    try {
        await fetch(`${apiConfig.baseURL}/schedules`, {
            method: "POST",
            headers:{
                "Content-Type": "application/json", 
            }, 
            body: JSON.stringify({id, name, when})
        })
    } catch (error) {
        console.log("Erro ao criar o agendamento:");
        alert("Erro ao criar o agendamento, tente novamente mais tarde.");

    }
}