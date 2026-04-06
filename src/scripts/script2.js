let timer = document.getElementById("timer");

let reset = document.getElementById("reset");

const COUNT_HOURS = +prompt("Введи часы");

const COUNT_MINUTE = +prompt("Введи минуты");

const COUNT_SECONDS = +prompt("Введи секунды");

const TOTAL_SECONDS = (COUNT_HOURS * 3600) + (COUNT_MINUTE * 60) + COUNT_SECONDS;

let formattedtime = (seconds) => {
    if(seconds === null) return "00:00:00";

    let hours = Math.floor(seconds / 3600);

    let minutes = Math.floor((seconds % 3600) / 60);

    let secs = seconds % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

let getRemainingSeconds = () => {
    if(localStorage.getItem('target_time') === null)
        localStorage.setItem('target_time', Math.floor(Date.now() / 1000) + TOTAL_SECONDS);

    let remaining = localStorage.getItem('target_time') - Math.floor(Date.now() / 1000);

    return remaining <= 0 ? 0 : remaining;
};


let updateTimeDisplay = () => {
    let remaining = getRemainingSeconds();

    timer.innerText = formattedtime(remaining);

    if(remaining === 0) {
        timer.classList.add('expired');

        clearInterval(interval);
    }

    else timer.classList.remove('expired');
};

reset.addEventListener("click", () => {
    localStorage.setItem('target_time', Math.floor(Date.now() / 1000) + TOTAL_SECONDS);

    updateTimeDisplay();

    if(interval) clearInterval(interval);

    interval = setInterval(updateTimeDisplay, 1000);
});

let interval = setInterval(updateTimeDisplay, 1000);

updateTimeDisplay();
