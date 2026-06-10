let taps = [];

document.getElementById("tapBtn").addEventListener("click", () => {

    const now = Date.now();
    taps.push(now);

    if(taps.length > 5){
        taps.shift();
    }

    if(taps.length >= 2){
        let intervals = [];

        for(let i = 1; i < taps.length; i++){
            intervals.push(taps[i] - taps[i - 1]);
        }

        let avg = intervals.reduce((a,b)=>a+b) / intervals.length;
        let bpm = Math.round(60000 / avg);

        document.getElementById("bpm").textContent =
            bpm + " BPM";
    }
});

function calculateTime(){

    let t1 = document.getElementById("time1").value;
    let t2 = document.getElementById("time2").value;

    function toSeconds(time){
        let parts = time.split(":");
        return Number(parts[0]) * 60 + Number(parts[1]);
    }

    let total = toSeconds(t1) + toSeconds(t2);

    let minutes = Math.floor(total / 60);
    let seconds = total % 60;

    document.getElementById("result").textContent =
        `Total: ${minutes}:${String(seconds).padStart(2,'0')}`;
}