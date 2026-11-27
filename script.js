const dashboard = document.querySelector("#dashboard");
const wallet = document.querySelector("#wallet");
const studentCard = document.querySelector("#student-card");
const openWalletButton = document.querySelector("#open-wallet");
const backHomeButton = document.querySelector("#back-home");
const flipCardButton = document.querySelector("#flip-card");

function showWallet() {
  dashboard.hidden = true;
  wallet.hidden = false;
  studentCard.classList.remove("is-flipped");
}

function showDashboard() {
  wallet.hidden = true;
  dashboard.hidden = false;
}

function flipCard() {
  studentCard.classList.toggle("is-flipped");
}

openWalletButton.addEventListener("click", showWallet);
backHomeButton.addEventListener("click", showDashboard);
flipCardButton.addEventListener("click", flipCard);
studentCard.addEventListener("click", flipCard);
