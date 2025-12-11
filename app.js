const value = document.getElementById("value");
        const decreaseBtn = document.getElementById("decrease");
        const resetBtn = document.getElementById("reset");
        const increaseBtn = document.getElementById("increase");

        count = 0;

        increaseBtn.addEventListener("click", () => {
            count++;
            updateValue();
        })
        decreaseBtn.addEventListener("click", () => {
            count--;
            updateValue();
        })
        resetBtn.addEventListener("click", () => {
            count = 0;
            updateValue();
        })

        function updateValue() {
            value.textContent = count;

            if(count > 0) value.style.color = "green";
            else if(count < 0) value.style.color = "red";
            else value.style.color = "black";
        }