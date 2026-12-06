const inputBox = document.getElementById("inputBox");
const inputName = document.getElementById("inputName");
const inputNumber = document.getElementById("inputNumber");
const inputMail = document.getElementById("inputMail");
const inputDetails = document.getElementById("inputDetails");
const viewFav = document.getElementById("viewFav");
const favDetails = document.getElementById("favDetails");
const backBtn = document.getElementById("backBtn");



const details = []
const AllFavorites = [];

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
    inputName.value = "";
    inputNumber.value = "";
    inputMail.value = "";
    render ()
};

function render (){
    inputDetails.innerHTML = "";

    const favDisplay = document.createElement("button");
    favDisplay.innerText = "View Favourite Contacts";
    favDisplay.type = "button";

    favDisplay.addEventListener("click",function(){
        viewFavorites(AllFavorites)
    });
    // const br = document.createElement("br");
    inputDetails.appendChild(favDisplay)

    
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
    deletebtn.type = "button" ;
    deletebtn.addEventListener("click", function(event){
        deleteContact(event, details[i])
    })
    // const editbtn = document.createElement("button");
    // editbtn.textContent = "Edit";
    // editbtn.addEventListener("click", editContact)
    const favbtn = document.createElement("button");
    favbtn.textContent = "Add to favorite";
    favbtn.addEventListener("click",function(event){
        favoriteContact(event, details[i])
    })
    divBox.appendChild(name)
    divBox.appendChild(number)
    divBox.appendChild(email)
    divBox.appendChild(deletebtn)
    // divBox.appendChild(editbtn)
    divBox.appendChild(favbtn)
    inputDetails.appendChild(divBox)
    }

};

function deleteContact(event, index){
        console.log(index)

    const deleteIndex = details.indexOf(index)
        console.log(index)
        console.log(details)

        console.log(deleteIndex)

    if(deleteIndex !== -1){
        details.splice(deleteIndex,1)
    }
    render()  
};


// function editContact(event){
//     event.target.parentElement.remove()
// };

function favoriteContact(event, contact){
    const currentButton = event.currentTarget;
    if (currentButton.innerText === "Add to favorite"){
    AllFavorites.push(contact)
    currentButton.innerText = "Remove from favorite";
    } else{
        const index = AllFavorites.indexOf(contact)
        console.log(index)
        if (index !== -1){
           AllFavorites.splice(index,1) 
        }
        currentButton.innerText = "Add to favorite";
    }   

};

function viewFavorites(AllFavorites){
    inputDetails.style.display = "none"
    favDetails.style.display = "block";
    favDetails.innerHTML = "";
    const backbtn = document.createElement("button");
    backbtn.innerText = "Back to contacts"
    backbtn.type = "button"

    favDetails.appendChild(backbtn)

    backbtn.addEventListener("click", function(){
        favDetails.style.display = "none";
        inputDetails.style.display = "block"
    })
    for(let i=0; i<AllFavorites.length; i++){
    const favDivBox = document.createElement("div");
    const name = document.createElement("p");
    name.textContent = AllFavorites[i].name
    const number = document.createElement("p");
    number.textContent = AllFavorites[i].number
    const email = document.createElement("p");
    email.textContent = AllFavorites[i].email
    favDivBox.appendChild(name)
    favDivBox.appendChild(number)
    favDivBox.appendChild(email)
    favDetails.appendChild(favDivBox)
    }
}