function calculateSpeed() {
    const distanceEle = document.getElementById("distance");
    const timeEle = document.getElementById("time");

    const distance = parseFloat(distanceEle.value);
    const time = parseFloat(timeEle.value);

    if (!distance || distance < 1 || distance > 300) {
        return
    }
    if (!time || time < 0.5 || time > 24) {
        return
    }

    const speed = distance / time;

    const result = document.getElementById("result");

    result.classList.remove("hidden");
    result.classList.add("shown");

    
    if (speed > 25) {
        result.classList.add("race-pace");
    }
    else if (speed < 15) {
        result.classList.add("walking-pace");
    }
    else {
        result.classList.add("good-pace");
    }

    result.textContent = "Viteza media: " + String(speed.toFixed(1));
}

const submit = document.getElementById("calculate");
submit.addEventListener("click", () => {
    calculateSpeed();
})

