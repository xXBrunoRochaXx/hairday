import dayjs from "dayjs";
import {sheduleNew} from "../../services/shedules-new.js";

const form = document.querySelector("form");
const nameClient = document.getElementById("client")
const selectedDate = document.getElementById("date")

//Pegamos o valor da data atual.
selectedDate.value = dayjs(new Date()).format("YYYY-MM-DD");
//Defindo o valor mínimo do input date para a data atual.
selectedDate.min = dayjs(new Date()).format("YYYY-MM-DD");

form.onsubmit = async (event) => {
    event.preventDefault();   

    try {
        const name = nameClient.value.trim();

        //Recuperando o horario selecionado.
        const hourSelected = document.querySelector(".hour-selected")
       

        if(!hourSelected){
            return alert("Selecione um horário para o agendamento.");  
        }

        const [hour] = hourSelected.textContent.split(":");

        //Inserindo a data e hora no
        const when = dayjs(selectedDate.value).add(hour, "hour")
        console.log(when)

        const id = new Date().getTime();
        await sheduleNew({
            id, 
            name,
            when,
        })
    } catch (error) {
        alert("Ocorreu um erro ao enviar o formulário. Tente novamente mais tarde.");
        console.error(error);
    }
}