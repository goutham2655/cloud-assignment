let totalSeconds = 0;
let timerInterval = null;

function startTimer() {
    if (timerInterval !== null) return;

    if (totalSeconds === 0) {
        const minutes = parseInt(document.getElementById("minutes").value) || 0;
        const seconds = parseInt(document.getElementById("seconds").value) || 0;
        totalSeconds = (minutes * 60) + seconds;
    }

    if (totalSeconds <= 0) {
        document.getElementById("message").innerText =
            "Please enter a valid time.";
        return;
    }

    document.getElementById("message").innerText = "";
    displayTime();

    timerInterval = setInterval(function () {
        totalSeconds--;

        if (totalSeconds <= 0) {
            totalSeconds = 0;
            displayTime();
            clearInterval(timerInterval);
            timerInterval = null;
            document.getElementById("message").innerText = "⏰ Time's up!";
        } else {
            displayTime();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    totalSeconds = 0;

    document.getElementById("timer").innerText = "00:00";
    document.getElementById("minutes").value = "";
    document.getElementById("seconds").value = "";
    document.getElementById("message").innerText = "";
}

function displayTime() {
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");
    document.getElementById("timer").innerText = minutes + ":" + seconds;
}
