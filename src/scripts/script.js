let timer = document.getElementById("timer");

let reset = document.getElementById("reset");

let formattedtime = (seconds) => {
    if(seconds === null) return "00:00:00";

    let hours = Math.floor(seconds / 3600);

    let minutes = Math.floor(seconds % 3600 / 60);

    let secs = seconds % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

let getRemaingSeconds = () => {
    if(localStorage.getItem('target_time') === null)
        localStorage.setItem('target_time', Math.floor(Date.now() / 1000) + 3600);

    let remaing = localStorage.getItem('target_time') - Math.floor(Date.now() / 1000);

    return remaing <= 0 ? 0 : remaing;
}

let updateTimeDisplay = () => {
    timer.innerText = formattedtime(getRemaingSeconds());

    if(localStorage.getItem('target_time') === null) timer.classList.add('expired');

    else timer.classList.remove('expired');
}

reset.addEventListener("click", () => {
    localStorage.setItem('target_time', Math.floor(Date.now() / 1000) + 3600);

    updateTimeDisplay();
})

updateTimeDisplay();

setInterval(updateTimeDisplay, 1000);