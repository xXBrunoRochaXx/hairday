import { sheduleFetchByDay } from "../../services/shedule-fetch-by-day.js"; 
import { hoursLoad } from "../form/hours-load.js";
import {scheduleShow} from "../schedules/show.js";  


const selectedDate = document.getElementById("date");


export async  function schedulesDay(){
    //Obtém a data do input
    const date = selectedDate.value;

    const dailyShedules = await sheduleFetchByDay({date});
    
    //Exibe os agendamentos do dia selecionado.
    scheduleShow({dailyShedules})
    //Renderiza as horas disponíveis no dia selecionado.
    hoursLoad({date});

}