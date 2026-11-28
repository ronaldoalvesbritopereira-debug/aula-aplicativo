const dashboard = document.querySelector("#dashboard");
const wallet = document.querySelector("#wallet");
const studentCard = document.querySelector("#student-card");
const openWalletButton = document.querySelector("#open-wallet");
const backHomeButton = document.querySelector("#back-home");
const flipCardButton = document.querySelector("#flip-card");
const openUserPickerButton = document.querySelector("#open-user-picker");
const closeUserPickerButton = document.querySelector("#close-user-picker");
const userPicker = document.querySelector("#user-picker");
const userOptionButtons = document.querySelectorAll(".user-option");

const academicDetails = {
  campus: "CÂMPUS GOIÂNIA",
  status: "Concluinte",
  modality: "Especialização",
  course: "Especialização em Inteligência Artificial Aplicada",
  entry: "2023/2",
};

const studentProfiles = {
  sarah: {
    ...academicDetails,
    name: "Sarah Peixoto Montalvão",
    firstName: "Sarah",
    enrollment: "2023201128005",
    birth: "02/08/2001",
    cpf: "065.185.531-46",
    photo: "assets/profile.png",
  },
  ronaldo: {
    ...academicDetails,
    name: "Ronaldo Alves de Brito Pereira",
    firstName: "Ronaldo",
    enrollment: "20232011270071",
    birth: "13/12/1993",
    cpf: "038.543.811-74",
    photo: "assets/profile2.png",
  },
};

function applyStudentProfile(profileId) {
  const profile = studentProfiles[profileId];

  document.querySelector("#dashboard-student-name").textContent = profile.name;
  document.querySelector("#dashboard-student-enrollment").textContent =
    profile.enrollment;
  document.querySelector("#dashboard-student-status").textContent =
    profile.status;
  document.querySelector("#dashboard-student-entry").textContent =
    profile.entry;
  document.querySelector("#dashboard-greeting").textContent =
    `Boa noite, ${profile.firstName}!`;
  document.querySelector("#card-student-photo").src = profile.photo;
  document.querySelector("#card-student-photo").alt = `Foto de ${profile.name}`;
  document.querySelector("#card-student-name").textContent = profile.name;
  document.querySelector("#card-student-enrollment").textContent =
    profile.enrollment;
  document.querySelector("#card-student-birth").textContent = profile.birth;
  document.querySelector("#card-student-cpf").textContent = profile.cpf;

  userOptionButtons.forEach((button) => {
    const isSelected = button.dataset.user === profileId;
    button.setAttribute("aria-pressed", String(isSelected));
    button.querySelector(".user-option-selection").textContent = isSelected
      ? "Selecionado"
      : "";
  });
}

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

function showUserPicker() {
  userPicker.showModal();
}

openWalletButton.addEventListener("click", showWallet);
backHomeButton.addEventListener("click", showDashboard);
flipCardButton.addEventListener("click", flipCard);
studentCard.addEventListener("click", flipCard);
openUserPickerButton.addEventListener("click", showUserPicker);
closeUserPickerButton.addEventListener("click", () => userPicker.close());
userOptionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyStudentProfile(button.dataset.user);
    userPicker.close();
  });
});

applyStudentProfile("sarah");
