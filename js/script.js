
document.addEventListener("DOMContentLoaded", function () {

    // MOBİL MENÜ
    const menuToggle = document.querySelector(".menu-toggle");
    const menuKapat = document.querySelector(".menu-kapat");
    const navMenu = document.querySelector(".nav-menu");

    function menuAc() {
        navMenu.classList.add("active");
        menuToggle.setAttribute("aria-expanded", "true");
    }

    function menuKapatFonksiyonu() {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", menuAc);
    menuKapat.addEventListener("click", menuKapatFonksiyonu);

    // Menü bağlantısına tıklanınca menüyü kapat
    document.querySelectorAll(".nav-menu a").forEach(function (link) {
        link.addEventListener("click", menuKapatFonksiyonu);
    });

    // TÜM HİZMETLER
    const hizmetlerButon = document.getElementById("hizmetlerbuton");
    const gizliHizmetler = document.getElementById("uzmanlik-cardgizli");

    hizmetlerButon.addEventListener("click", function () {

        gizliHizmetler.classList.toggle("gizli");

        if (gizliHizmetler.classList.contains("gizli")) {
            hizmetlerButon.textContent = "Tüm Hizmetler";
        } else {
            hizmetlerButon.textContent = "Daha Az Göster";
        }
    });

    // YUKARI ÇIK BUTONU
    const pageUp = document.getElementById("pageup");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            pageUp.style.display = "block";
        } else {
            pageUp.style.display = "none";
        }
    });

    pageUp.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // WHATSAPP İLETİŞİM FORMU
    const form = document.getElementById("iletisimFormu");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const adsoyad = document.getElementById("adsoyad").value.trim();
        const telefon = document.getElementById("telefon").value.trim();
        const mesaj = document.getElementById("mesaj").value.trim();

        if (!adsoyad || !telefon || !mesaj) {
            alert("Lütfen tüm alanları doldurun.");
            return;
        }

        const whatsappNumarasi = "902120010101";

        const metin =
            "Merhaba, Dental İstanbul.\n\n" +
            "Ad Soyad: " + adsoyad + "\n" +
            "Telefon: " + telefon + "\n" +
            "Mesaj: " + mesaj;

        const whatsappLink =
            "https://wa.me/" + whatsappNumarasi +
            "?text=" + encodeURIComponent(metin);

        window.open(whatsappLink, "_blank", "noopener,noreferrer");
    });

});
