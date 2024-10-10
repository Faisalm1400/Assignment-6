// create load categories
const loadCategories = () => {
    fetch(`https://openapi.programming-hero.com/api/peddy/categories`)
        .then(res => res.json())
        .then(data => displayCategories(data.categories))
        .catch(error => console.log(error))
}

// load all pets
const loadAllPets = () => {
    const petContainer = document.getElementById("pets");
    const petsContainer = document.getElementById("pets-container");
    petContainer.innerHTML = "";

    const loadingBar = document.getElementById("loading-bar");
    let num = 0;
    const clockId = setInterval(() => {
        num++;
        if (num > 1) {
            clearInterval(clockId);
        }
        loadingBar.classList.remove("hidden");

    }, 1000)
    setTimeout(() => {
        loadingBar.classList.add("hidden");
        fetch("https://openapi.programming-hero.com/api/peddy/pets")
        .then(res => res.json())
        .then(data => displayPets(data.pets))
        .catch(error => console.log(error))
    }, 4000)
}

// load pets and loading
const loadPets = (category, id) => {
    // console.log(id, category);
    const petContainer = document.getElementById("pets");
    const petsContainer = document.getElementById("pets-container");
    petContainer.innerHTML = "";
    
    const loadingBar = document.getElementById("loading-bar");
    let num = 0;
    const clockId = setInterval(() => {
        num++;
        if (num > 1) {
            clearInterval(clockId);
        }
        loadingBar.classList.remove("hidden");

    }, 1000)
    setTimeout(() => {
        loadingBar.classList.add("hidden");
        fetch(`https://openapi.programming-hero.com/api/peddy/category/${category}`)
            .then(res => res.json())
            .then(data => {
                // active class remove
                removeActiveClass();

                // add active class
                const activeBtn = document.getElementById(`btn-${id}`);
                activeBtn.classList.add("active");
                displayPets(data.data);
            })
            .catch(error => console.log(error));
    }, 2000)


}

// remove active class
const removeActiveClass = () => {
    const btns = document.getElementsByClassName("category-btn");
    console.log(btns);
    for(const btn of btns){
        btn.classList.remove("active");
    }
}

// load details
const loadDetails = async (cardId) => {
    const url = `https://openapi.programming-hero.com/api/peddy/pet/${cardId}`
    const res = await fetch(url);
    const data = await res.json();
    displayDetails(data.petData);
}

// load thumbnails
const loadThumbnails = (thumbnails) => {
    const petLikedContainer = document.getElementById("pet-liked");
    const likedContainer = document.createElement("div");
    likedContainer.innerHTML = `
    <div class="p-1 border rounded-md align-top">
        <img
      src= "${thumbnails}"
      alt="" class="rounded-md" />
    </div>
    `;
    petLikedContainer.append(likedContainer);
}

// load adopt modal
const loadModal = (id) => {
    const modal = document.getElementById("adoptModal");
    const countElement = document.getElementById("countDown");
    let count = 3;
    
    modal.showModal();
    // setTimeout(() =>{
    //     modal.close();
    // }, 3000)

    const interval = setInterval(() => {
        count--;
        countElement.innerText = count;
        if (count <= 0) {
            clearInterval(interval);
            modal.close();
            countElement.textContent = 3;
            const btnAdopt = document.getElementById(`btn-adopt-${id}`);
            // console.log(btnAdopt);
            btnAdopt.innerText = "Adopted";
            // btnAdopt.classList.add("disabled");
            btnAdopt.setAttribute('disabled', '');
        }
    }, 1000);
}

// load sort items
const loadSortItems = async () => {
    const url = `https://openapi.programming-hero.com/api/peddy/pets`
    const res = await fetch(url);
    const data = await res.json();
    const petsSorted = data.pets.sort(function(a, b) {return b.price - a.price})
    displayPets(petsSorted);
}

// display details
const displayDetails = (details) => {
    // console.log(details);
    const detailsContainer = document.getElementById("modal-content");

    detailsContainer.innerHTML = `
    <div class="md:px-20">
        <img
      src=${details.image}
      alt="" class="rounded-md md:w-80 lg:w-full" />
    </div>
    <div class="grid">
        <div>
            <h2 class="card-title font-bold text-[#8C3061]">${details.pet_name}</h2>
        </div>
        <div class="grid grid-cols-2 gap-1">
            <p class="flex items-center gap-1"><img src="assets/images/icons8-grid-2-24.png" alt="" class="h-4"> <span class="text-[#C40C0C] font-semibold">Breed:</span><span class="text-[#FF6500] font-semibold"> ${details.breed}</span></p>
            <p><i class="fa-regular fa-calendar"></i><span class="text-[#C40C0C] font-semibold"> Birth:</span><span class="text-[#FF6500] font-semibold"> ${details.birth}</span></p>
            <p><i class="fa-solid fa-mercury"></i><span class="text-[#C40C0C] font-semibold"> Gender:</span><span class="text-[#FF6500] font-semibold"> ${details.gender}</span></p>
            <p class="pb-3"><i class="fa-solid fa-dollar-sign"></i><span class="text-[#C40C0C] font-semibold"> Price:</span><span class="text-[#FF6500] font-semibold"> ${details.price}$</span></p>
        </div>
    </div>
    <hr class="border-emerald-600">
    <h5 class="text-base font-bold text-[#2C4E80]">
        Details Information
    </h5>
    <p class="md:pt-1 text-xs">
        ${details.pet_details}
    </p>
      `;

    document.getElementById("customModal").showModal();
}

// display pets card
const displayPets = (pets) => {
    const petContainer = document.getElementById("pets");
    petContainer.innerHTML = "";


    if (pets.length == 0) {
        petContainer.classList.remove("grid");
        petContainer.innerHTML = `
        <div class="min-h-[500px] flex flex-col gap-5 justify-center items-center bg-white rounded-3xl p-3">
            <img src="assets/images/error.webp" alt="">
            <h2 class="text-3xl font-bold text-center">No Information Available</h2>
        </div>
        `;
        return;
    }
    else {
        petContainer.classList.add("grid");
    }
    pets.forEach((pet) => {
        console.log(pet);
        const card = document.createElement("div");
        card.classList = "card border border-neutral-300 bg-gradient-to-b from-white to-[#B4E380]";
        card.innerHTML = `
    <figure class="pt-3 px-3">
        <img
      src=${pet.image}
      alt="Shoes" class="rounded-lg" />
    </figure>
    <div class="px-5 py-2">
        <h2 class="card-title font-bold text-[#2C4E80]">${pet.pet_name}</h2>
        <p class="flex items-center gap-1 text-[#C40C0C] font-semibold"><img src="assets/images/icons8-grid-2-24.png" alt="" class="h-4"> <span>Breed: <span class="text-[#FF6500]">${pet.breed}</span></span></p>
        <p><i class="fa-regular fa-calendar"></i><span class="items-center gap-1 text-[#C40C0C] font-semibold"> Birth:</span> <span class="text-[#FF6500] font-semibold">${pet.birth}</span></p>
        <p><i class="fa-solid fa-mercury"></i><span class="items-center gap-1 text-[#C40C0C] font-semibold"> Gender:</span> <span class="text-[#FF6500] font-semibold">${pet.gender}</span></p>
        <p class="pb-3"><i class="fa-solid fa-dollar-sign"></i><span class="items-center gap-1 text-[#C40C0C] font-semibold"> Price:</span> <span class="text-[#FF6500] font-semibold">${pet.price}$</span></p>
        <hr class="border-emerald-600">
        <div class="py-3 flex justify-evenly">
            <button onclick="loadThumbnails('${pet.image}')" class="btn bg-green-200 border-none text-black"><i class="fa-regular fa-thumbs-up"></i></button>
            <button onclick="loadModal('${pet.petId}')" id="btn-adopt-${pet.petId}" class="btn text-black bg-green-200 border-none">Adopt</button>
            <button onclick="loadDetails(${pet.petId})" class="btn text-black bg-green-200 border-none">Details</button>
        </div>
    </div>
    
    `;
        petContainer.append(card);
    })
}

// create display categories
const displayCategories = (buttons) => {
    const categoryContainer = document.getElementById("categories")
    buttons.forEach(item => {
        // create button
        const buttonContainer = document.createElement("div");
        // console.log(imageElement);
        buttonContainer.classList.add("mx-auto")
        buttonContainer.innerHTML = `
        <button id="btn-${item.id}" onclick="loadPets('${item.category}', '${item.id}')" class="btn w-40 category-btn bg-green-200 font-bold text-base">
            <img src=${item.category_icon} alt="" class="h-8">${item.category}
        </button>
        `;

        // add button to category container
        categoryContainer.append(buttonContainer);
    });
}

loadCategories();
loadAllPets();