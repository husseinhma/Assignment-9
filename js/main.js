var layer = document.getElementById("layer");
var addContactBtn = document.getElementById("addContactBtn");
var xmark = document.getElementById("xmark");
var cancelBtn = document.getElementById("cancelBtn");
var imgInput = document.getElementById("imgInput");
var nameInput = document.getElementById("nameInput");
var phoneInput = document.getElementById("phoneInput");
var emailInput = document.getElementById("emailInput");
var addressInput = document.getElementById("addressInput");
var groupInput = document.getElementById("groupInput");
var notesInput = document.getElementById("notesInput");
var checkboxInput1 = document.getElementById("checkboxInput1");
var checkboxInput2 = document.getElementById("checkboxInput2");
var btnAdd = document.getElementById("btnAdd")
var btnUpdate = document.getElementById("btnUpdate")
var emerLogo = document.getElementById("emerLogo")
var heartLogo = document.getElementById("heartLogo")
var Family = document.getElementById("Family")



function addContactFunc() {
    layer.classList.replace("d-none", "d-block");
};

function xmarxCancel() {
    layer.classList.replace("d-block", "d-none");
};


var allContact = [];

if (localStorage.getItem("all") != null) {
    allContact = JSON.parse(localStorage.getItem("all"));
    display();
    displayEmer()
    displayFav()
}

function addContact() {
    if (validName() == true && validphone() == true && validEmail() == true) {
        var contact = {
            // imgInput: imgInput.files[i]?.name,
            nameInput: nameInput.value.trim(),
            phoneInput: phoneInput.value.trim(),
            emailInput: emailInput.value.trim(),
            addressInput: addressInput.value.trim(),
            groupInput: groupInput.value,
            notesInput: notesInput.value.trim(),
            checkboxInput1: checkboxInput1.value,
            checkboxInput2: checkboxInput2.value,
            isFavourate: false,
            isEmergency: true,
        };

        allContact.push(contact);
        localStorage.setItem("all", JSON.stringify(allContact));
        xmarxCancel();
        display()
        Swal.fire("Contact has been added");
        displayEmer()
        displayFav()
        clear()
    }






    //     if (groupInput.value == "Family"){
    //     Family.classList.replace("d-none" , "d-block")
    // }

}


function validName() {
    var regex = /^[A-Za-z\s]{2,50}$/;
    if (regex.test(nameInput.value)) {
        document.getElementById("alertName").classList.replace("d-block", "d-none");
        return true;
    }
    document.getElementById("alertName").classList.replace("d-none", "d-block");
    return false;
}



function validphone() {
    var regex = /^01[0125][0-9]{8}$/;
    if (regex.test(phoneInput.value)) {
        document.getElementById("alertEmail").classList.replace("d-block", "d-none");
        return true;
    }
    document.getElementById("alertPhone").classList.replace("d-none", "d-block");
    return false;
}



function validEmail() {
    var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (regex.test(emailInput.value)) {
        document.getElementById("alertEmail").classList.replace("d-block", "d-none");
        return true;
    }
    document.getElementById("alertEmail").classList.replace("d-none", "d-block");
    return false;
}




function display() {
    var cartoona = "";
    for (var i = 0; i < allContact.length; i++) {
        cartoona += `                <div class="contact-card w-48"> 
                <div class="d-flex gap-3">
                            <div class="avatar"></div>

                            <div class="flex-grow-1">
                                <h5>${allContact[i].nameInput}</h5>

                                <div class="contact-info">
                                    <span><i class="fa-solid fa-phone"></i> ${allContact[i].phoneInput}</span>
                                    <span><i class="fa-solid fa-envelope"></i> ${allContact[i].emailInput}</span>
                                    <span><i class="fa-solid fa-location-dot"></i> ${allContact[i].addressInput}</span>
                                </div>

                                <span id="Family" class="d-none badge custom-badge">Family</span>
                                <span id="Friends" class="d-none badge custom-badge">Friends</span>
                                <span id="Work" class="d-none badge custom-badge">Work</span>
                                <span id="School" class="d-none badge custom-badge">School</span>
                                <span id="Other" class="d-none badge custom-badge">Other</span>
                                <span id= "emerLogo" class="badge custom-badge text-danger"></i> Emergency</span>
                            </div>
                        </div>

                        <div class="contact-actions">
                            <button><i class="fa-solid fa-phone"></i></button>
                            <button><i class="fa-solid fa-envelope"></i></button>
                            <button><i class="${allContact[i].isFavourate
                ? 'fa-solid fa-star text-warning'
                : 'fa-regular fa-star'}"
    onclick="toggleFavourite(${i})"></i>
</i></button>
                            <button><i class="${allContact[i].isEmergency
                ? 'fa-solid fa-heart text-danger'
                : 'fa-regular fa-heart'}"
    onclick="toggleEmergency(${i})"></i></button>


                            <button><i class="fa-solid fa-pen" onclick="preUpdateContact(${i})"></i></button>
                            <button><i class="fa-solid fa-trash" onclick="deleteContact(${i})" ></i></button>
                        </div>
                        </div>`
    }





    document.getElementById("card").innerHTML = cartoona
    totalCount()
}


function deleteContact(index) {

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            allContact.splice(index, 1)
            localStorage.setItem("all", JSON.stringify(allContact))
            display()
            displayEmer()
            displayFav()
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            });
        }
    });












}


var mainIndex;
function preUpdateContact(index) {
    layer.classList.replace("d-none", "d-block");
    btnAdd.classList.replace("d-block", "d-none");
    btnUpdate.classList.replace("d-none", "d-block");

    // imgInput  = imgInput.files[i]?.name;
    nameInput.value = allContact[index].nameInput;
    phoneInput.value = allContact[index].phoneInput;
    emailInput.value = allContact[index].emailInput;
    addressInput.value = allContact[index].addressInput;
    groupInput.value = allContact[index].groupInput;
    notesInput.value = allContact[index].notesInput;
    checkboxInput1.value = allContact[index].checkboxInput1;
    checkboxInput2.value = allContact[index].checkboxInput2;
    mainIndex = index
};



function updateContact() {
    var contact = {
        nameInput: nameInput.value.trim(),
        phoneInput: phoneInput.value.trim(),
        emailInput: emailInput.value.trim(),
        addressInput: addressInput.value.trim(),
        groupInput: groupInput.value,
        notesInput: notesInput.value.trim(),
        checkboxInput1: checkboxInput1.value,
        checkboxInput2: checkboxInput2.value,
        isFavourate: allContact[mainIndex].isFavourate,
        isEmergency: allContact[mainIndex].isEmergency
    };

    allContact.splice(mainIndex, 1, contact);
    localStorage.setItem("all", JSON.stringify(allContact));
    layer.classList.replace("d-block", "d-none");
    clear();
    display();
    displayEmer();
    displayFav();
}



function clear() {
    // imgInput  = imgInput.files?.name;
    nameInput.value = "";
    phoneInput.value = "";
    emailInput.value = "";
    addressInput.value = "";
    groupInput.value = "";
    notesInput.value = "";
    checkboxInput1.value = "";
    checkboxInput2.value = "";
}




function searchByName(term) {
    var cartoona = "";
    for (var i = 0; i < allContact.length; i++) {
        if (allContact[i].nameInput.toLowerCase().includes(term.toLowerCase()) || allContact[i].phoneInput.toLowerCase().includes(term.toLowerCase()) || allContact[i].emailInput.toLowerCase().includes(term.toLowerCase())) {
            cartoona += `                <div class="contact-card w-48"> 
                <div class="d-flex gap-3">
                            <div class="avatar"></div>

                            <div class="flex-grow-1">
                                <h5>${allContact[i].nameInput}</h5>

                                <div class="contact-info">
                                    <span><i class="fa-solid fa-phone"></i> ${allContact[i].phoneInput}</span>
                                    <span><i class="fa-solid fa-envelope"></i> ${allContact[i].emailInput}</span>
                                    <span><i class="fa-solid fa-location-dot"></i> ${allContact[i].addressInput}</span>
                                </div>

                                <span id="Family" class="d-none badge custom-badge">Family</span>
                                <span id="Friends" class="d-none badge custom-badge">Friends</span>
                                <span id="Work" class="d-none badge custom-badge">Work</span>
                                <span id="School" class="d-none badge custom-badge">School</span>
                                <span id="Other" class="d-none badge custom-badge">Other</span>
                                <span id= "emerLogo" class="badge custom-badge text-danger"></i> Emergency</span>
                            </div>
                        </div>

                        <div class="contact-actions">
                            <button><i class="fa-solid fa-phone"></i></button>
                            <button><i class="fa-solid fa-envelope"></i></button>
                            <button><i class="${allContact[i].isFavourate
                    ? 'fa-solid fa-star text-warning'
                    : 'fa-regular fa-star'}"
    onclick="toggleFavourite(${i})"></i>
</i></button>
                            <button><i class="${allContact[i].isEmergency
                    ? 'fa-solid fa-heart text-danger'
                    : 'fa-regular fa-heart'}"
    onclick="toggleEmergency(${i})"></i></button>


                            <button><i class="fa-solid fa-pen" onclick="preUpdateContact(${i})"></i></button>
                            <button><i class="fa-solid fa-trash" onclick="deleteContact(${i})" ></i></button>
                        </div>
                        </div>`
        }
    }
    document.getElementById("card").innerHTML = cartoona
}



function displayEmer() {
    var cartoona2 = "";
    var x = 0

    allContact
        .filter(contact => contact.isEmergency)     //if
        .forEach(contact => {            //for
            ++x
            cartoona2 += `
        <div class="contact-card d-flex justify-content-between align-items-center mb-2 contact-actions">
            <div class="avatar ap"></div>
            <div class="info">
                <p class="name text-black">${contact.nameInput}</p>
                <p>${contact.phoneInput}</p>
            </div>
            <a href="tel:${contact.phoneInput}">
            <button><i class="fa-solid fa-phone"></i></button>
            </a>
        </div>
        `;
        });

    document.getElementById("emer").innerHTML = cartoona2;
    document.getElementById("emerNum").innerHTML = x

}



function toggleEmergency(i) {
    if (allContact[i].isEmergency == true) {
        allContact[i].isEmergency = false
    }
    else if (allContact[i].isEmergency == false) {
        allContact[i].isEmergency = true
    }

    localStorage.setItem("all", JSON.stringify(allContact));

    display();
    displayEmer();
}







function isContactFavourate(i) {
    if (allContact[i].isFavourate == true) {
        allContact[i].isFavourate = false
    }
    else if (allContact[i].isFavourate == false) {
        allContact[i].isFavourate = true
    }
    localStorage.setItem("all", JSON.stringify(allContact));

    display();
    displayFav();
}





function displayFav() {
    var cartoona3 = "";
    var x = 0;

    allContact.filter(contact => contact.isFavourate == true)
        .forEach(function (contact) {
            {
                ++x
                cartoona3 += `                                       <div class="contact-card d-flex justify-content-between align-items-center  mb-2 contact-actions">
                                <div class="avatar ap"></div>
                                <div class="info d-flex flex-column justify-content-end">
                                    <p class="name text-black">${contact.nameInput}</p>
                                    <p>${contact.phoneInput}</p>
                                </div>
                                <a href="tel:${contact.phoneInput}"> <button><i class="fa-solid fa-phone"></i></button>
                                </a>
                            </div>`
            }
        })

    document.getElementById("favorites").innerHTML = cartoona3
    document.getElementById("favNUM").innerHTML = x

}

function toggleFavourite(i) {
    if (allContact[i].isFavourate == true) {
        allContact[i].isFavourate = false
    }
    else if (allContact[i].isFavourate == false) {
        allContact[i].isFavourate = true
    }
    localStorage.setItem("all", JSON.stringify(allContact));

    display();
    displayFav();
}






function totalCount() {
    var x = allContact.length
    document.getElementById("totalNum").innerHTML = x
    document.getElementById("contactNum").innerHTML = x
}


