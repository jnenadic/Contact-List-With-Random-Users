const apiUrl = 'https://randomuser.me/api/?results=33';
const sortNameBtn = document.querySelector('[data-sort="name"]');
const sortAgeAscBtn = document.querySelector('[data-sort="ageAsc"]');
const sortAgeDscBtn = document.querySelector('[data-sort="ageDsc"]');
const listEl = document.getElementById('grid');
const countEl = document.getElementById('count');
const searchInput = document.querySelector('#search');


function updateCount(n) {
    countEl.textContent = `(${n})`
}


const getUsers = () => {
    fetch(apiUrl)
    .then((res) => res.json())
    .then((data) => {
        data.results.forEach(user => {
            const div = document.createElement('div');
            div.className = 'card mb-2 contact-card  w-100';
            div.dataset.name = `${user.name.first} ${user.name.last}`;
            div.dataset.age = user.dob.age;
            div.innerHTML = `
                <div class="card-body d-flex gap-3 align-items-center">
                <img src="${user.picture.large}" alt="${user.name.first} ${user.name.last}" class="rounded-circle" width="100" height="100">
                <div>
                    <div class="fw-bold">${user.name.first} ${user.name.last} · ${user.dob.age}</div>
                    <div class="text-secondary small">${user.phone}</div>
                    <div class="text-secondary small">${user.email}</div>
                    <div class="text-secondary small">${user.location.city}, ${user.location.country}</div>
                </div>
                </div>
                `;

            
            listEl.appendChild(div);
    });
    updateCount(data.results.length);
});
}

function sortByName() {
        const cards = Array.from(listEl.querySelectorAll('.contact-card')); 
        cards.sort((a,b) => (a.dataset.name > b.dataset.name ? 1:-1));
        cards.forEach(card => listEl.appendChild(card));  
        
}

function sortByAgeAsc() {
        const cards = Array.from(listEl.querySelectorAll('.contact-card')); 
        cards.sort((a,b) => (a.dataset.age > b.dataset.age ? 1:-1));
        cards.forEach(card => listEl.appendChild(card));  
}

function sortByAgeDsc() {
        const cards = Array.from(listEl.querySelectorAll('.contact-card')); 
        cards.sort((a,b) => (a.dataset.age < b.dataset.age ? 1:-1));
        cards.forEach(card => listEl.appendChild(card));  
}

function searchByName(){
    const userInput = searchInput.value.trim().toLowerCase();
    const cards = listEl.querySelectorAll('.contact-card'); 
    
    cards.forEach((card) => {
        if (card.dataset.name.toLowerCase().includes(userInput)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    })
    const visible = Array.from(cards).filter(c => c.style.display !== 'none').length;
    updateCount(visible);
}

sortNameBtn.addEventListener('click', sortByName);
sortAgeAscBtn.addEventListener('click', sortByAgeAsc);
sortAgeDscBtn.addEventListener('click', sortByAgeDsc);
searchInput.addEventListener('input', searchByName);



getUsers()