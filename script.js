const inputBox = document.getElementById("inputBox");
const inputName = document.getElementById("inputName");
const inputNumber = document.getElementById("inputNumber");
const inputMail = document.getElementById("inputMail");
const inputDetails = document.getElementById("inputDetails");

const details = []
inputBox.addEventListener("submit",renderDetails)
   


function renderDetails(event) {
    event.preventDefault()

    if (inputName.value.trim() === "" || inputNumber.value.trim() === "" ){
        alert("Name and Number both are mandotory")
        return ;
    };
    details.push({
        name: inputName.value,
        number: inputNumber.value,
        email: inputMail.value
    })  
    inputDetails.innerHTML = "";
    
    for(let i=0; i<details.length; i++){
    const divBox = document.createElement("div");
    const name = document.createElement("p");
    name.textContent = details[i].name
    const number = document.createElement("p");
    number.textContent = details[i].number
    const email = document.createElement("p");
    email.textContent = details[i].email
    const deletebtn = document.createElement("button");
    deletebtn.textContent = "Delete";
    deletebtn.addEventListener("click", deleteContact)
    const editbtn = document.createElement("button");
    editbtn.textContent = "Edit";
    editbtn.addEventListener("click", editContact)
    const favbtn = document.createElement("button");
    favbtn.textContent = "Add to favorite";
    favbtn.addEventListener("click", favoriteContact)

    divBox.appendChild(name)
    divBox.appendChild(number)
    divBox.appendChild(email)
    divBox.appendChild(deletebtn)
    divBox.appendChild(editbtn)
    divBox.appendChild(favbtn)

    inputDetails.appendChild(divBox)


    }
};


function deleteContact(event){
    event.target.parentElement.remove()
};


// function editContact(event){
//     event.target.parentElement.remove()
// };


// function favoriteContact(event){
//     event.target.parentElement.remove()
// };