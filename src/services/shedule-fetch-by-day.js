import { apiConfig } from "./api-config";   
import dayjs from "dayjs";

export async function sheduleFetchByDay({date}){
    try {
        const response = await fetch(`${apiConfig.baseURL}/schedules`);

        const data = await response.json();

        const dailyShedules = data.filter((shedule) => {
            return dayjs(date).isSame(shedule.when, "day");
        })
        return dailyShedules;       
    } catch (error) {
        console.log(error);
        alert("Erro ao buscar os agendamentos, tente novamente mais tarde.");   
    }
}