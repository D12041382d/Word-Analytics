const textareaEl = document.querySelector(".textarea");
const numberofcharactersEl = document.querySelector(
  ".stste__number--characters",
);
const twitterNumberEl = document.querySelector(".stste__number--twitter");
const facebookNumberEl = document.querySelector(".stste__number--facebook");
const wordsNumberEl = document.querySelector(".stste__number--words");

const inputHandler = () => {
  if (textareaEl.value.includes("script")) {
    alert("wrong input");
    textareaEl.value = textareaEl.value.replace("script", " ");
  }
  let numberOfwords = textareaEl.value.split(" ").length;
  if (textareaEl.value.length === 0) {
    numberOfwords = 0;
  }
  const numberofcharacters = textareaEl.value.length;
  const twittercharactersLeft = 280 - numberofcharacters;
  const facebookcharactersLeft = 2200 - numberofcharacters;

  if (twittercharactersLeft < 0) {
    twitterNumberEl.classList.add("state--number--limit");
  } else {
    twitterNumberEl.classList.remove("state--number--limit");
  }
  if (facebookcharactersLeft < 0) {
    twitterNumberEl.classList.add("state--number--limit");
  } else {
    facebookNumberEl.classList.remove("state--number--limit");
  }

  numberofcharactersEl.textContent = numberofcharacters;
  twitterNumberEl.textContent = twittercharactersLeft;
  facebookNumberEl.textContent = facebookcharactersLeft;
  wordsNumberEl.textContent = numberOfwords;
};

textareaEl.addEventListener("input", inputHandler);
