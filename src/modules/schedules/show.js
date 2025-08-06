import dayjs from "dayjs";

//Seleciona as Seções manhã, tarde e noite
const periodMorning = document.querySelector(".period-morning");
const periodAfternoon = document.querySelector(".period-afternoon");
const periodNight = document.querySelector(".period-night");

export function scheduleShow({dailyShedule}){

    try {
        periodMorning.innerHTML = "";
        periodAfternoon.innerHTML = "";
        periodNight.innerHTML = "";

        //Percorre os agendamentos diários
        dailyShedule.forEach((schedule) => {
           const item = document.createElement("li");
           const time = document.createElement("strong");
           const name = document.createElement("span");

           //Adicionnado o ID do agendamento ao item
           item.setAttribute("data-id", schedule.id);
            
           time.textContent = dayjs(schedule.when).format("HH:mm");
           name.textContent = schedule.name;

           const cancelIcon = document.createElement("img");
           cancelIcon.classList.add("cancel-icon");
           cancelIcon.setAttribute("src", "./src/assets/cancel.svg");

            //Adiona o tempo nome e icone 
            item.append(time, name, cancelIcon);

            //Obtem a hora do agendamento
            const hour = dayjs(schedule.when).hour()
            
            //rederizando o agendamento na seção correta
            if(hour < 12){
                periodMorning.appendChild(item);
            } else if (hour >= 12 && hour < 18){
                periodAfternoon.appendChild(item);
            } else {
                periodNight.appendChild(item);
            }
        });
    } catch (error) {
        alert("Erro ao carregar os agendamentos, tente novamente mais tarde.");
        console.error(error);
    }
}