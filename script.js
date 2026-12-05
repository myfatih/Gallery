console.log("Created by Alfatih");
const bhsaygDigunakan = ["html", "css", "JavaScript"];
bhsaygDigunakan.forEach(function (bahasa) {
    console.log(bahasa);
});

const logo = document.querySelector('.logo a');
if (logo) {
    const teksAsli = logo.textContent.trim();
    logo.innerHTML = '';
    teksAsli.split('').forEach(function (huruf) {
        const span = document.createElement('span');
        span.innerHTML = huruf === ' ' ? '&nbsp;' : huruf;
        logo.appendChild(span);
    });
}

const mengetik = document.getElementById('teks-ketik');
if (mengetik) {
    const kalimat = "Welcome to KABOOM GALLERY";
    let indekshuruf = 0;
    function mulaingetik() {
        if (indekshuruf < kalimat.length) {
            mengetik.textContent += kalimat.charAt(indekshuruf);
            indekshuruf++;
            setTimeout(mulaingetik, 85);
        }
    }
    mulaingetik();
}

const btnMenu = document.getElementById('btn-menu');
const btnClose = document.getElementById('btn-close');
const sidebarMenu = document.getElementById('sidebar-menu');

if (btnMenu && btnClose && sidebarMenu) {
    btnMenu.addEventListener('click', function () {
        sidebarMenu.classList.add('aktif');
    });

    btnClose.addEventListener('click', function () {
        sidebarMenu.classList.remove('aktif');
    });
}

const box = document.getElementById('page-lukisan');
const namaPelukis = [
    { nama: "Vincent van Gogh", query: "Vincent van Gogh" },
    { nama: "Claude Monet", query: "Claude Monet" },
    { nama: "Rembrandt van Rijn", query: "Rembrandt" },
    { nama: "Pablo Picasso", query: "Pablo Picasso" },
    { nama: "Katsushika Hokusai", query: "Hokusai" },
    { nama: "Pierre-Auguste Renoir", query: "Renoir" },
];

const sensorRak = new IntersectionObserver(function (entries) {
    entries.forEach(function (gerbang) {
        if (gerbang.isIntersecting) {
            gerbang.target.classList.add('arise');
        }
    });
}, { threshold: 0.15 });

async function forAllRakPelukis() {
    if (!box) return;

    const apiWiki = "https://commons." + "wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=400&format=json&origin=*&gsrsearch=";

    for (const pelukis of namaPelukis) {
        const rak = document.createElement('section');
        rak.className = 'rak-pelukis';
        rak.innerHTML = `
            <h2 class="nama-pelukis">${pelukis.nama}</h2>
            <div class="baris-lukisan"></div>
        `;
        box.appendChild(rak);
        sensorRak.observe(rak);

        const barisLukisan = rak.querySelector('.baris-lukisan');

        try {
            const respon = await fetch(apiWiki + encodeURIComponent(pelukis.query + " painting"));
            const hasil = await respon.json();

            if (hasil.query && hasil.query.pages) {
                Object.values(hasil.query.pages).forEach(function (item) {
                    if (item.imageinfo && item.imageinfo[0].thumburl) {
                        const judulBersih = item.title.replace("File:", "").replace(/\.[^/.]+$/, "");
                        const kartu = document.createElement('div');
                        kartu.className = 'bingkai-lukisan';
                        kartu.innerHTML = `
                            <img src="${item.imageinfo[0].thumburl}" alt="${judulBersih}" loading="lazy">
                            <div class="info-lukisan">
                                <h3 title="${judulBersih}">${judulBersih}</h3>
                                <p>${pelukis.nama}</p>
                            </div>
                        `;
                        barisLukisan.appendChild(kartu);
                    }
                });
            }
        } catch (error) {
            console.log("Error:", error);
        }
    }
}

forAllRakPelukis();
