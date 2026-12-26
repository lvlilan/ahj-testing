import "../css/style.css";
import { validateCard } from "./card-validator";

const input = document.getElementById("card-input");
const logo = document.getElementById("card-logo");
const result = document.getElementById("result");

const logoModules = {
  visa: require("../img/visa.png"),
  mastercard: require("../img/mastercard.png"),
  mir: require("../img/mir.png"),
};

input.addEventListener("input", () => {
  const value = input.value;
  const { valid, system } = validateCard(value);

  if (system !== "unknown" && logoModules[system]) {
    logo.src = logoModules[system];
    logo.classList.remove("hidden");
  } else {
    logo.classList.add("hidden");
  }

  if (!value.trim()) {
    result.textContent = "";
    result.className = "result";
    return;
  }

  if (valid) {
    result.textContent = "Номер карты валиден";
    result.className = "result valid";
  } else {
    result.textContent = "Номер карты невалиден";
    result.className = "result invalid";
  }
});
