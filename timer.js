const duration = 30;   //30second
let remaining = duration;
let running = true;
let timer;

const time =document.querySelector("#time");
const ring =document.querySelector("#ring");
const pause =document.querySelector("#pause");
const timerStatus = document.querySelector("#status");

function update() {
    time.textContent = `00:${String(remaining).padStart(2,"0")}`;
    ring.style.setProperty("--progress", (remaining / duration)*100);
}

function start(){
    clearInterval(timer);
    running = true;
    pause.textContent = "Ⅱ";
    pause.setAttribute("aria-label", "Pause timer");
    timerStatus.textContent = "TIME TO FOCUS";

    timer = setInterval(() =>{
        remaining--;
        update();

        if(remaining <= 0){
            clearInterval(timer);
            running= false;
            pause.textContent = "▶";
            pause.setAttribute("aria-label", "Timer finished");
            timerStatus.textContent = "TIME'S UP";
        }
    }, 1000);
}

pause.onclick = () => {
    if (running){
        clearInterval(timer);
        running = false;
        pause.textContent = "▶";
        pause.setAttribute("aria-label", "Resume timer");
        timerStatus.textContent = "PAUSED";
    }
    else if (remaining > 0){
        start();
    }
};

document.querySelector("#restart").onclick = () => {
    remaining = duration;
    update();
    start();
};

update();
start();