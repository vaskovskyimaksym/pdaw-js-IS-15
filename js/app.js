function calculateSpeed() {
    const distanceInput = document.getElementById("distance");
    const timeInput = document.getElementById("time");

    const distance = parseFloat(distanceInput.value);
    const time = parseFloat(timeInput.value);

    const distanceError = document.getElementById("distance-error");
    const timeError = document.getElementById("time-error");


    if (!distance || distance < 1 || distance > 300) {
        distanceInput.classList.add("input-error");

        distanceError.classList.add("shown");
        distanceError.classList.remove("hidden");
        return
    }
    if (!time || time < 0.5 || time > 24) {
        timeInput.classList.add("input-error");

        timeError.classList.add("shown");
        timeError.classList.remove("hidden");
        return
    }

    const speed = distance / time;

    const result = document.getElementById("result");

    result.classList.remove("hidden");
    result.classList.add("shown");

    distanceError.classList.remove("shown");
    distanceError.classList.add("hidden");

    timeError.classList.remove("shown");
    timeError.classList.add("hidden");

    distanceInput.classList.remove("input-error");
    timeInput.classList.remove("input-error");

    const resultTextLower = document.getElementById("result-text-lower");

    if (speed > 25) {
        result.classList.add("race-pace");
        resultTextLower.textContent = "Ritm de cursă!";
    }
    else if (speed < 15) {
        result.classList.add("walking-pace");
        resultTextLower.textContent = "Ritm de plimbare";
    }
    else {
        result.classList.add("good-pace");
        resultTextLower.textContent = "Ritm bun";
    }

    const resultTextMain = document.getElementById("result-text-main");
    resultTextMain.textContent = "Viteza media: " + String(speed.toFixed(1)) + " km/h";
}

function clearForm() {
    const distanceInput = document.getElementById("distance");
    const timeInput = document.getElementById("time");

    distanceInput.value = "";
    timeInput.value = "";

    distanceInput.classList.remove("input-error");
    timeInput.classList.remove("input-error");

    const distanceError = document.getElementById("distance-error");
    const timeError = document.getElementById("time-error");

    distanceError.classList.remove("shown");
    distanceError.classList.add("hidden");

    timeError.classList.remove("shown");
    timeError.classList.add("hidden");

    const result = document.getElementById("result");
    result.classList.remove("shown");
    result.classList.add("hidden");
}

const submit = document.getElementById("calculate");
submit.addEventListener("click", () => {
    calculateSpeed();
})

const clear = document.getElementById("clear");
clear.addEventListener("click", () => {
    clearForm();
})

