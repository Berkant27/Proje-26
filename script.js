// 1. Gezegen Verileri (JSON Obje Yapısı)
const planets = {
    mars: {
        name: "MARS",
        desc: "Kızıl Gezegen. Güneş sistemindeki dördüncü gezegendir. Yüzeyi paslı tozla kaplıdır.",
        temp: "-63°C",
        gravity: 0.38,
        img: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg"
    },
    dunya: {
        name: "DÜNYA",
        desc: "Yaşam barındırdığı bilinen tek gezegen. Yüzeyinin %71'i sularla kaplıdır.",
        temp: "14°C",
        gravity: 1,
        img: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg"
    },
    jupiter: {
        name: "JÜPİTER",
        desc: "Güneş sisteminin en büyük gezegenidir. Dev bir gaz topudur.",
        temp: "-108°C",
        gravity: 2.4,
        img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg"
    },
    saturn: {
        name: "SATÜRN",
        desc: "Muazzam halka sistemiyle tanınır. Gaz devidir ve yoğunluğu sudan düşüktür.",
        temp: "-139°C",
        gravity: 1.06,
        img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg"
    }
};

// Varsayılan yerçekimi (Mars ile başladığı için)
let currentGravity = 0.38;

// 2. Gezegeni Değiştiren Fonksiyon
function changePlanet(planetKey) {
    const data = planets[planetKey];

    // Metinleri Güncelle
    document.getElementById("planet-name").innerText = data.name;
    document.getElementById("planet-desc").innerText = data.desc;
    document.getElementById("planet-temp").innerText = data.temp;
    document.getElementById("planet-gravity").innerText = data.gravity;

    // Resmi Animasyonlu Değiştir
    const img = document.getElementById("planet-img");
    img.style.transform = "scale(0)"; // Küçült
    
    setTimeout(() => {
        img.src = data.img;
        img.style.transform = "scale(1)"; // Büyüt
    }, 200);

    // Yerçekimi değerini global değişkene ata
    currentGravity = data.gravity;

    // Eğer inputta değer varsa, yeni gezegene göre tekrar hesapla
    calculateWeight();
    
    // Buton aktiflik (CSS) sınıfını güncelle
    updateActiveButton(planetKey);
}

// 3. Kilo Hesaplama Fonksiyonu
function calculateWeight() {
    const weight = document.getElementById("user-weight").value;
    const resultBox = document.getElementById("result");

    if (weight) {
        const finalWeight = (weight * currentGravity).toFixed(1);
        resultBox.innerText = `Bu gezegendeki kilonuz: ${finalWeight} kg`;
    } else {
        resultBox.innerText = "Bu gezegendeki kilonuz: -- kg";
    }
}

// Görsel efekt: Hangi butona basıldıysa onu parlak yap
function updateActiveButton(activeKey) {
    // Tüm butonlardan 'active' sınıfını kaldır
    const buttons = document.querySelectorAll('.planet-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Tıklanan butonu bulmak için basit bir döngü veya onclick event'i kullanılabilir
    // Ancak burada basitlik adına, tıklanan butonun stili CSS :focus ile de halledilebilir.
    // Yine de JS ile tam kontrol için bu fonksiyon eklenebilir.
}