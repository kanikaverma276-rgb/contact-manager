const inputBox = document.getElementById("inputBox");
const inputName = document.getElementById("inputName");
const inputNumber = document.getElementById("inputNumber");
const inputMail = document.getElementById("inputMail");
const inputDetails = document.getElementById("inputDetails");
const viewFav = document.getElementById("viewFav");
const favDetails = document.getElementById("favDetails");
const backBtn = document.getElementById("backBtn");



const details = [];
const AllFavorites = [];

inputBox.addEventListener("submit", renderDetails);

function renderDetails(event) {
  event.preventDefault();

  if (inputName.value.trim() === "" || inputNumber.value.trim() === "") {
    alert("Name and Number both are mandotory");
    return;
  }
  details.push({
    name: inputName.value,
    number: inputNumber.value,
    email: inputMail.value,
  });
  inputName.value = "";
  inputNumber.value = "";
  inputMail.value = "";
  render();
}

function render() {
  inputDetails.innerHTML = "";

  const favDisplay = document.createElement("button");
  favDisplay.classList.add("fav-Button")
  favDisplay.innerText = "View Favourite Contacts";
  favDisplay.type = "button";

  favDisplay.addEventListener("click", function () {
    viewFavorites(AllFavorites);
  });

  inputDetails.appendChild(favDisplay);

  for (let i = 0; i < details.length; i++) {
    const divBox = document.createElement("div");

    const name = document.createElement("p");
    name.textContent = details[i].name;

    const number = document.createElement("p");
    number.textContent = details[i].number;

    const email = document.createElement("p");
    email.textContent = details[i].email;

    const deletebtn = document.createElement("button");
    deletebtn.classList.add("delete-Button")
    deletebtn.textContent = "Delete";
    deletebtn.type = "button";
    deletebtn.addEventListener("click", function (event) {
      deleteContact(event, details[i]);
    });

    const editbtn = document.createElement("button");

    editbtn.textContent = "Edit";
    editbtn.type = "button";
    editbtn.classList.add("edit-Button")

    editbtn.addEventListener("click", function (event) {
      editContact(event, details[i]);
    });

    const favbtn = document.createElement("button");
    favbtn.textContent = "Add to favorite";
    favbtn.classList.add("fav-Button")

    favbtn.addEventListener("click", function (event) {
      favoriteContact(event, details[i]);
    });

    divBox.appendChild(name);
    divBox.appendChild(number);
    divBox.appendChild(email);
    divBox.appendChild(deletebtn);
    divBox.appendChild(editbtn);
    divBox.appendChild(favbtn);
    inputDetails.appendChild(divBox);

    const line = document.createElement("hr");
    inputDetails.appendChild(line);
  }
}

function deleteContact(event, index) {
  const deleteIndex = details.indexOf(index);

  if (deleteIndex !== -1) {
    details.splice(deleteIndex, 1);
  }
  render();
}

function editContact(event, contact) {
  const currentButton = event.currentTarget;

  const divBox = currentButton.parentElement;

  if (currentButton.textContent === "Edit") {
    const editName = document.createElement("input");
    editName.value = contact.name;

    const editNumber = document.createElement("input");
    editNumber.value = contact.number;

    const editEmail = document.createElement("input");
    editEmail.value = contact.email;

    const paragraphs = divBox.querySelectorAll("p");

    paragraphs[0].replaceWith(editName);
    paragraphs[1].replaceWith(editNumber);
    paragraphs[2].replaceWith(editEmail);

    currentButton.textContent = "Save";
  } else {
    const inputs = divBox.querySelectorAll("input");

    contact.name = inputs[0].value;
    contact.number = inputs[1].value;
    contact.email = inputs[2].value;

    render();
  }
}

function favoriteContact(event, contact) {
  const currentButton = event.currentTarget;
  if (currentButton.innerText === "Add to favorite") {
    AllFavorites.push(contact);
    currentButton.innerText = "Remove from favorite";
  } else {
    const index = AllFavorites.indexOf(contact);
    if (index !== -1) {
      AllFavorites.splice(index, 1);
    }
    currentButton.innerText = "Add to favorite";
  }
}

function viewFavorites(AllFavorites) {
  inputDetails.style.display = "none";
  favDetails.style.display = "block";
  favDetails.innerHTML = "";
  const backbtn = document.createElement("button");
  backbtn.classList.add("back-button")
  backbtn.innerText = "Back to contacts";
  backbtn.type = "button";

  favDetails.appendChild(backbtn);

  backbtn.addEventListener("click", function () {
    favDetails.style.display = "none";
    inputDetails.style.display = "block";
  });
  for (let i = 0; i < AllFavorites.length; i++) {
    const favDivBox = document.createElement("div");
    const name = document.createElement("p");
    name.textContent = AllFavorites[i].name;
    const number = document.createElement("p");
    number.textContent = AllFavorites[i].number;
    const email = document.createElement("p");
    email.textContent = AllFavorites[i].email;
    favDivBox.appendChild(name);
    favDivBox.appendChild(number);
    favDivBox.appendChild(email);
    favDetails.appendChild(favDivBox);

    const lines = document.createElement("hr");
    favDetails.appendChild(lines);
  }
}


