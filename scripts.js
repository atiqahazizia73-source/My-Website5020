function showPage(pageId) {
    let pages = document.querySelectorAll('.page');

    pages.forEach(p => p.classList.remove('active'));

    document.getElementById(pageId).classList.add('active');

    window.scrollTo(0, 0);
}

// sample data destinasi
const dataDestinasi = [
    {
        nama: "Langkawi",
        desc: "Pulau lagenda",
    },
    {
        nama: "Cameron Highlands",
        desc: "Udara sejuk",
    },
    {
        nama: "Semporna",
        desc: "Air jernih",
    }
];

const container = document.getElementById("destinasi-container");

dataDestinasi.forEach(item => {
    container.innerHTML += `
        <div class="card">
            <h3>${item.nama}</h3>
            <p>${item.desc}</p>
        </div>
    `;
});