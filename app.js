apiUrl = "https://api.adviceslip.com/advice";

const adviceIdElement = document.querySelector(".advice-id");
const adviceTextElement = document.querySelector("#advice-text");
const newAdviceButton = document.getElementById("new-advice-button");

newAdviceButton.addEventListener("click", getAdvice);

async function getAdvice() {
  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    const adviceId = data.slip.id;
    const adviceText = data.slip.advice;

    adviceIdElement.textContent = `Advice #${adviceId}`;
    adviceTextElement.innerHTML = `"${adviceText}"`;

    return data.slip;
  } catch (error) {
    console.error("Error fetching advice:", error);
    return null;
  }
}
