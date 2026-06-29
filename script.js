const display = document.getElementById("display");

// Start value
display.value = "0";

// Handle all button clicks using event delegation
document.querySelector(".buttons").addEventListener("click", (e) => {
	const button = e.target;
	if (!button.tagName === "BUTTON") return;

	const value = button.dataset.value;
	const action = button.dataset.action;

	if (value) handleInput(value);
	else if (action) handleAction(action);
});

function handleInput(value) {
	if (display.value === "0" || display.value === "Error") {
		display.value = value;
	} else {
		display.value += value;
	}
}

function handleAction(action) {
	switch (action) {
		case "clear":
			display.value = "0";
			break;

		case "delete":
			deleteLast();
			break;

		case "calculate":
			calculateResult();
			break;
	}
}

function deleteLast() {
	if (display.value === "Error") {
		display.value = "0";
		return;
	}

	display.value = display.value.slice(0, -1) || "0";
}

// Safer calculation (instead of raw eval abuse)
function calculateResult() {
	try {
		let expression = display.value
			.replace(/÷/g, "/")
			.replace(/×/g, "*")
			.replace(/%/g, "/100");

		// Basic safety check (only numbers/operators allowed)
		if (!/^[0-9+\-*/().% ]+$/.test(expression)) {
			throw new Error("Invalid input");
		}

		const result = Function(`"use strict"; return (${expression})`)();
		display.value = Number.isFinite(result) ? result : "Error";

	} catch (err) {
		display.value = "Error";
	}
}