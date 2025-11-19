// Fade loader out
window.onload = () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
        document.getElementById("appContent").classList.remove("hidden");
    }, 1800);
};

// Data with images
const transportHelpers = [
    { name:"Kevin Otieno", phone:"0745321884", village:"Wakianda", type:"boda", cost:"100-300", img:"https://media.gettyimages.com/id/481514962/photo/to-go-with-afp-story-by-tristan-mcconnell-evans-makori-boda-boda-taxi-motorbike-rider-road.jpg?s=612x612&w=gi&k=20&c=3S2JpeQM42YhsSgwIZ32t_3Q-ThByKjMvU3eNbPhWXE=" },
    { name:"Brian Ouma", phone:"0712884556", village:"Sena", type:"boda", cost:"150-350", img:"https://c8.alamy.com/comp/2RFPR91/boda-boda-driver-posing-proudly-on-his-mount-jinja-uganda-2RFPR91.jpg" },
    { name:"Dan Achieng", phone:"0790332776", village:"Kitembe", type:"boda", cost:"100-250", img:"https://blog.wakandi.com/hubfs/community-driven-approach-to-emp.webp" },
    { name:"Peter Odiwuor", phone:"0789110223", village:"Mawanga", type:"boda", cost:"150-400", img:"https://www.independent.co.ug/wp-content/uploads/2019/06/SAFEBODA.jpg" },
    { name:"Collins Amolo", phone:"0708665190", village:"Chula", type:"boda", cost:"200-500", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTraonB6W3zH3W-B8gbfDULK_Cn6IJQxPb1FiDdGrAuJ9xBxReG7qZH_I9E9i9kHLOvoDY&usqp=CAU" },

    // Boat Riders
    { name:"Mary Wanja", phone:"0722334455", village:"Mbita", type:"boat", cost:"200-500", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrmNqScVjuljEBNAgAAk1e9rxOCu7IQtw7TWSaA0GyyEFKS0l_ZP0zc2pIH0GcOs8qn6E&usqp=CAU" },
    { name:"Mbita Ferry", phone:"0733445566", village:"All", type:"Ferry", cost:"150-250", img:"https://twendesasa.com/wp-content/uploads/2024/10/Mbita-Ferry-Schedule-And-Prices.jpg" },
    { name:"Waterbus Globoly", phone:"0711223344", village:"All", type:"Waterbus", cost:"150-300", img:"https://images.squarespace-cdn.com/content/v1/5e57bedf2958055ddbd70c85/15c996d7-b34c-4647-adcb-2a031366bcbe/41.jpg" },

    // Vehicles
    { name:"Peter Anyango", phone:"0700551122", village:"Sena", type:"vehicle", cost:"300-800", img:"https://qz.com/cdn-cgi/image/width=1920,quality=85,format=auto/https://assets.qz.com/media/803d61279f4122653a44a3c189e37015.jpg" },
    { name:"Rachel Adhiambo", phone:"0711445566", village:"Wakianda", type:"vehicle", cost:"350-900", img:"https://khusoko.com/wp-content/uploads/2019/04/Uber-Chapchap-e1555500698844.jpg" },
    { name:"Samuel Otieno", phone:"0722113344", village:"Mawanga", type:"vehicle", cost:"400-1000", img:"https://angama.com/wp-content/uploads/2020/09/JohnBosco_Taxi1_j5ldl5.jpg" }
];

function loadCards(filter="all") {
    const container = document.getElementById("cardsContainer");
    container.innerHTML = "";

    transportHelpers
        .filter(h => filter === "all" || h.type === filter)
        .forEach(helper => {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <img src="${helper.img}">
                <div class="card-content">
                    <h3>${helper.name}</h3>
                    <p>${helper.village}</p>
                    <p>${helper.type.toUpperCase()}</p>
                    <a class="call-btn" href="tel:${helper.phone}">Call</a>
                </div>
            `;
            container.appendChild(card);
    });
}

// Filters
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        loadCards(btn.dataset.filter);
    });
});

// Search
document.getElementById("searchInput").addEventListener("input", function () {
    const term = this.value.toLowerCase();
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        card.style.display = card.innerText.toLowerCase().includes(term) ? "block" : "none";
    });
});

// Load
loadCards();





