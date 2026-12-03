
const form = document.getElementById("predictionForm");
const hours = document.getElementById("hours");
const slider = document.getElementById("slider");
const button = document.getElementById("predictButton");

hours.addEventListener("input", () => {
    if (hours.value !== "") {
        slider.value = Math.min(24, Math.max(0, Number(hours.value)));
    }
});

slider.addEventListener("input", () => {
    hours.value = slider.value;
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const value = Number(hours.value);
    const error = document.getElementById("errorMessage");

    error.textContent = "";

    if (
        hours.value.trim() === "" ||
        !Number.isFinite(value) ||
        value < 0 ||
        value > 24
    ) {
        error.textContent = "Enter study hours between 0 and 24.";
        return;
    }

    button.disabled = true;
    button.textContent = "Calculating...";

    try {
        const response = await fetch("/api/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                study_hours: value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Prediction failed."
            );
        }

        document.getElementById("score").textContent =
            Number(data.predicted_marks).toFixed(1);

        document.getElementById("hoursResult").textContent =
            `${data.study_hours} hours`;

        document.getElementById("caption").textContent =
            `Estimated marks for ${data.study_hours} study hours.`;

        document.getElementById("progressBar").style.width =
            `${data.predicted_marks}%`;

        document.getElementById("predictionStatus").textContent =
            "Generated Successfully";

    } catch (err) {
        error.textContent = err.message;

    } finally {
        button.disabled = false;
        button.innerHTML = 'Generate Prediction <span>→</span>';
    }
});
