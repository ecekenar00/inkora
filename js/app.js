//ana sayfada çıkan eserlerin tanımlanması
const varsayilanEserler = [
    {
        id: 1,
        baslik: "Gece Mürekkebi",
        cizer: "@ornek1",
        kategori: "Dijital Çizim",
        gorsel: "images/eser1.png",
        begeni: 24,
        etiketler: ["#mürekkep", "#dijital"]
    },
    {
        id: 2,
        baslik: "Sessiz Eskiz",
        cizer: "@ornek2",
        kategori: "Karakalem",
        gorsel: "images/eser2.png",
        begeni: 18,
        etiketler: ["#karakalem", "#eskiz", "#gölge"]
    },
    {
        id: 3,
        baslik: "Gece Manzarası",
        cizer: "@ornek3",
        kategori: "Peyzaj",
        gorsel: "images/eser3.png",
        begeni: 33,
        etiketler: ["#yıldız", "#ışık"]
    },
    {
        id: 4,
        baslik: "Mavi Gölgeler",
        cizer: "@ornek4",
        kategori: "Yağlı Boya",
        gorsel: "images/eser4.png",
        begeni: 15,
        etiketler: ["#yağlıboya", "#doku", "#mavi"]
    },
    {
        id: 5,
        baslik: "Karanlık Çizgi",
        cizer: "@ornek5",
        kategori: "Manga",
        gorsel: "images/eser5.png",
        begeni: 42,
        etiketler: ["#manga", "#mürekkep", "#tarama"]
    },
    {
        id: 6,
        baslik: "Rüya Parçası",
        cizer: "@ornek6",
        kategori: "Sürrealist",
        gorsel: "images/eser6.png",
        begeni: 27,
        etiketler: ["#sürrealist", "#rüya", "#hayal"]
    },
    {
        id: 7,
        baslik: "Yağmur Sonrası",
        cizer: "@ornek7",
        kategori: "Sulu Boya",
        gorsel: "images/eser7.png",
        begeni: 19,
        etiketler: ["#suluboya", "#yağmur", "#pastel"]
    },
    {
        id: 8,
        baslik: "Piksel Sokak",
        cizer: "@ornek8",
        kategori: "Pixel",
        gorsel: "images/eser8.png",
        begeni: 35,
        etiketler: ["#pixel", "#neon", "#retro"]
    }
];
//tarayıcı localStorage'dan eserleri kaydedilenleri ve beğenileri yükler
let eserler = JSON.parse(localStorage.getItem("inkora_eserler")) || varsayilanEserler;
let begenilenler = JSON.parse(localStorage.getItem("inkora_begeniler")) || [];
let kaydedilenler = JSON.parse(localStorage.getItem("inkora_kayitlar")) || [];

let seciliKategori = "Tümü";
let aramaMetni = "";

const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.getElementById("filterButtons");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

//galeriyi ekrana yansıtma
function eserleriGoster() {
    if (!galleryGrid) return;

    galleryGrid.innerHTML = "";


    //seçili kategori ve arama metnine göre eserleri filtreleme
    const filtrelenmis = eserler.filter((eser) => {
        const kategoriUyumu = seciliKategori === "Tümü" || eser.kategori === seciliKategori;
        const metin = aramaMetni.toLowerCase();
        const etiketMetni = (eser.etiketler || []).join(" ").toLowerCase();
        const aramaUyumu =
            eser.baslik.toLowerCase().includes(metin) ||
            eser.cizer.toLowerCase().includes(metin) ||
            etiketMetni.includes(metin);

        return kategoriUyumu && aramaUyumu;
    });

    if (filtrelenmis.length === 0) {
        emptyMessage.style.display = "block";
        return;
    } else {
        emptyMessage.style.display = "none";
    }


    //filtrelenen her eser için HTML kartı oluşturup galeriye ekler
    filtrelenmis.forEach((eser) => {
        const begenildi = begenilenler.includes(eser.id);
        const kaydedildi = kaydedilenler.includes(eser.id);
        const toplamBegeni = (eser.begeni || 0) + (begenildi ? 1 : 0);
        const etiketHTML = (eser.etiketler || [])
            .map((tag) => `<span class="tag-pill">${tag}</span>`)
            .join("");

        const kart = document.createElement("article");
        kart.className = "art-card";
        kart.innerHTML = `
            <div class="art-thumb">
                <span class="cat-badge">${eser.kategori}</span>
                <img src="${eser.gorsel}" alt="${eser.baslik} - ${eser.cizer}">
            </div>
            <div class="art-body">
                <div class="art-head">
                    <h3>${eser.baslik}</h3>
                    <div class="art-actions">
                        <button class="icon-pill like-btn ${begenildi ? "liked" : ""}" data-id="${eser.id}" title="Beğen">
                            ${begenildi ? "♥" : "♡"} ${toplamBegeni}
                        </button>
                        <button class="icon-pill save-btn ${kaydedildi ? "saved" : ""}" data-id="${eser.id}" title="Kaydet">
                            ${kaydedildi ? "★" : "☆"}
                        </button>
                    </div>
                </div>
                <p class="art-author">${eser.cizer}</p>
                <div class="art-tags">${etiketHTML}</div>
            </div>
        `;
        galleryGrid.appendChild(kart);
    });
}


if (galleryGrid) {
    //kategori butonlarına tıklandığında aktif kategoriyi günceller
    filterButtons.addEventListener("click", (e) => {
        if (e.target.classList.contains("filter-btn")) {
            document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
            e.target.classList.add("active");
            seciliKategori = e.target.dataset.category;
            eserleriGoster();
        }
    });

    //sağ ve sol ok butonlarıyla kategori kaydırma
    const scrollLeftBtn = document.getElementById("scrollLeftBtn");
    const scrollRightBtn = document.getElementById("scrollRightBtn");

    if (scrollLeftBtn && scrollRightBtn) {
        scrollLeftBtn.addEventListener("click", () => {
            filterButtons.scrollBy({ left: -240, behavior: "smooth" });
        });
        scrollRightBtn.addEventListener("click", () => {
            filterButtons.scrollBy({ left: 240, behavior: "smooth" });
        });
    }


    //arama kutusuna yazı yazıldıkça galeriyi anlık filtreler
    searchInput.addEventListener("input", (e) => {
        aramaMetni = e.target.value.trim();
        eserleriGoster();
    });

    //kartlardaki beğen ve kaydet butonlarını yönetir
    galleryGrid.addEventListener("click", (e) => {
        const likeBtn = e.target.closest(".like-btn");
        const saveBtn = e.target.closest(".save-btn");

        if (likeBtn) {
            const id = Number(likeBtn.dataset.id);
            begenilenler = begenilenler.includes(id)
                ? begenilenler.filter((x) => x !== id)
                : [...begenilenler, id];
            localStorage.setItem("inkora_begeniler", JSON.stringify(begenilenler));
            eserleriGoster();
        }

        if (saveBtn) {
            const id = Number(saveBtn.dataset.id);
            //sanatçı kaydetmeye izin vermediyse kullanıcıyı uyarır
            const hedefEser = eserler.find((eser) => eser.id === id);
            if (hedefEser && hedefEser.kaydetmeyeIzin === false) {
                alert("Sanatçı bu eserin koleksiyona kaydedilmesine izin vermiyor.");
                return;
            }
            kaydedilenler = kaydedilenler.includes(id)
                ? kaydedilenler.filter((x) => x !== id)
                : [...kaydedilenler, id];
            localStorage.setItem("inkora_kayitlar", JSON.stringify(kaydedilenler));
            eserleriGoster();
        }
    });

    eserleriGoster();
}

//ilham verici sözler json dosyasından veri çeker
let tumSozler = [];
let sonSozIndex = -1;

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuoteBtn");


//aynı sözün üst üste gelmesini engelleyerek rastgele bir söz gösterir
function rastgeleSozGoster() {
    if (!quoteText || !quoteAuthor || tumSozler.length === 0) return;

    let rastgeleIndex;
    do {
        rastgeleIndex = Math.floor(Math.random() * tumSozler.length);
    } while (rastgeleIndex === sonSozIndex && tumSozler.length > 1);

    sonSozIndex = rastgeleIndex;
    const secilen = tumSozler[rastgeleIndex];

    quoteText.textContent = `“${secilen.soz}”`;
    quoteAuthor.textContent = `— ${secilen.sanatci}`;
}


//json dosyasını okur hata olursa varsayılan bir söz gösterir
async function sozleriYukle() {
    if (!quoteText || !quoteAuthor) return;

    try {
        const yanit = await fetch("js/sozler.json");
        if (!yanit.ok) throw new Error("JSON yüklenemedi");
        tumSozler = await yanit.json();
        rastgeleSozGoster();
    } catch (hata) {
        quoteText.textContent = "“Sanat, ruhumuzdaki günlük hayatın tozlarını siler.”";
        quoteAuthor.textContent = "— Pablo Picasso";
    }
}

if (newQuoteBtn) {
    newQuoteBtn.addEventListener("click", rastgeleSozGoster);
}

sozleriYukle();

//eser paylaş sayfası
const shareForm = document.getElementById("shareForm");

if (shareForm) {
    const dropzone = document.getElementById("dropzone");
    const imageFileInput = document.getElementById("imageFileInput");
    const fileSelectBtn = document.getElementById("fileSelectBtn");
    const imageUrlInput = document.getElementById("imageUrlInput");
    const applyUrlBtn = document.getElementById("applyUrlBtn");



    const artTitleInput = document.getElementById("artTitleInput");
    const shareCategoryList = document.getElementById("shareCategoryList");
    const artDescInput = document.getElementById("artDescInput");
    const descCounter = document.getElementById("descCounter");
    const tagInput = document.getElementById("tagInput");
    const selectedTagsBox = document.getElementById("selectedTags");
    const allowSaveInput = document.getElementById("allowSave");
    const shareFormMessage = document.getElementById("shareFormMessage");

    //canlı önizleme öğeleri
    const previewCategory = document.getElementById("previewCategory");
    const previewImage = document.getElementById("previewImage");
    const previewPlaceholder = document.getElementById("previewPlaceholder");
    const previewTitle = document.getElementById("previewTitle");
    const previewDesc = document.getElementById("previewDesc");
    const previewTags = document.getElementById("previewTags");

    let aktifKategori = "Dijital Çizim";
    let aktifGorsel = "";
    let aktifEtiketler = [];


    //seçilen görseli sağdaki önizleme kartına aktarır
    function gorseliGuncelle(src) {
        aktifGorsel = src;
        if (src) {
            previewImage.src = src;
            previewImage.style.display = "block";
            previewPlaceholder.style.display = "none";
        } else {
            previewImage.src = "";
            previewImage.style.display = "none";
            previewPlaceholder.style.display = "flex";
        }
    }


    //eklenen etiketleri hem formda hem önizleme kartında listeler
    function etiketleriGoster() {
        selectedTagsBox.innerHTML = aktifEtiketler
            .map(
                (tag, i) => `
                <span class="removable-tag">
                    ${tag}
                    <button type="button" data-index="${i}" aria-label="Etiketi kaldır">&times;</button>
                </span>`
            )
            .join("");

        previewTags.innerHTML = aktifEtiketler
            .map((tag) => `<span class="tag-pill">${tag}</span>`)
            .join("");
    }

    function etiketEkle(hamMetin) {
        const temiz = hamMetin.replace(/,/g, "").trim().replace(/^#+/, "");
        if (!temiz) return;
        const formatli = `#${temiz.toLowerCase()}`;
        if (!aktifEtiketler.includes(formatli) && aktifEtiketler.length < 6) {
            aktifEtiketler.push(formatli);
            etiketleriGoster();
        }
    }

    //dosya seçme ve sürükle bırak olayı
    fileSelectBtn.addEventListener("click", () => imageFileInput.click());
    dropzone.addEventListener("click", (e) => {
        if (e.target !== fileSelectBtn) imageFileInput.click();
    });

    function dosyayiOku(dosya) {
        if (!dosya || !dosya.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = (ev) => gorseliGuncelle(ev.target.result);
        reader.readAsDataURL(dosya);
    }

    imageFileInput.addEventListener("change", (e) => dosyayiOku(e.target.files[0]));

    dropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropzone.classList.add("dragover");
    });

    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));

    dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
        dosyayiOku(e.dataTransfer.files[0]);
    });

    //URL ile görsel ekkleme
    applyUrlBtn.addEventListener("click", () => {
        const url = imageUrlInput.value.trim();
        if (url) gorseliGuncelle(url);
    });

    //başlık canlı önizleme
    artTitleInput.addEventListener("input", (e) => {
        previewTitle.textContent = e.target.value.trim() || "Eser Başlığı";
    });

    //kategori seçimi
    shareCategoryList.addEventListener("click", (e) => {
        if (e.target.classList.contains("cat-chip")) {
            shareCategoryList.querySelectorAll(".cat-chip").forEach((c) => c.classList.remove("active"));
            e.target.classList.add("active");
            aktifKategori = e.target.dataset.cat;
            previewCategory.textContent = aktifKategori;
        }
    });

    //açıklama canlı önizleme ve sayaç
    artDescInput.addEventListener("input", (e) => {
        const metin = e.target.value;
        descCounter.textContent = `${metin.length} / 300`;
        previewDesc.textContent = metin.trim() || "Eserinin açıklaması burada görünecek...";
    });

    //enter veya virgül tuşuna basıldığında etiketi ekler ve giriş kutusunu temizler
    tagInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            etiketEkle(tagInput.value);
            tagInput.value = "";
        }
    });

    selectedTagsBox.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const idx = Number(e.target.dataset.index);
            aktifEtiketler.splice(idx, 1);
            etiketleriGoster();
        }
    });

    //eser paylaşım formunu doğrular ve yeni eseri localStorage'a kaydeder
    shareForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const baslik = artTitleInput.value.trim();
        const aciklama = artDescInput.value.trim();

        if (!aktifGorsel) {
            shareFormMessage.textContent = "Lütfen bir eser görseli yükle veya geçerli bir görsel URL'si uygula.";
            shareFormMessage.className = "form-feedback error";
            return;
        }

        if (baslik.length < 2) {
            shareFormMessage.textContent = "Lütfen en az 2 karakterlik bir eser başlığı gir.";
            shareFormMessage.className = "form-feedback error";
            return;
        }

        const yeniEser = {
            id: Date.now(),
            baslik: baslik,
            cizer: "@inkora_sanatci",
            kategori: aktifKategori,
            gorsel: aktifGorsel,
            aciklama: aciklama,
            begeni: 0,
            kaydetmeyeIzin: allowSaveInput ? allowSaveInput.checked : true,
            etiketler: aktifEtiketler.length > 0 ? aktifEtiketler : ["#inkora"]
        };

        try {
            eserler.unshift(yeniEser);
            localStorage.setItem("inkora_eserler", JSON.stringify(eserler));
            shareFormMessage.textContent = "Eserin başarıyla yayınlandı! Ana sayfaya yönlendiriliyorsun...";
            shareFormMessage.className = "form-feedback success";

            setTimeout(() => {
                window.location.href = "index.html";
            }, 900);
        } catch (err) {
            shareFormMessage.textContent = "Görsel boyutu tarayıcı hafızası için çok büyük. Daha küçük bir görsel veya URL dene.";
            shareFormMessage.className = "form-feedback error";
        }
    });
}
//hakkımızda sayfası formları
const categorySuggestForm = document.getElementById("categorySuggestForm");
if (categorySuggestForm) {
    const suggestCatName = document.getElementById("suggestCatName");
    const suggestFeedback = document.getElementById("suggestFeedback");

    categorySuggestForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const kategoriAdi = suggestCatName.value.trim();

        if (kategoriAdi.length < 2) {
            suggestFeedback.textContent = "Lütfen en az 2 karakterlik bir kategori adı yaz.";
            suggestFeedback.className = "form-feedback error";
            return;
        }

        suggestFeedback.textContent = `"${kategoriAdi}" kategori önerin alındı, teşekkürler!`;
        suggestFeedback.className = "form-feedback success";
        categorySuggestForm.reset();
    });
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    const contactName = document.getElementById("contactName");
    const contactEmail = document.getElementById("contactEmail");
    const contactMessage = document.getElementById("contactMessage");
    const contactFeedback = document.getElementById("contactFeedback");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const ad = contactName.value.trim();
        const eposta = contactEmail.value.trim();
        const mesaj = contactMessage.value.trim();

        if (!ad || !eposta.includes("@") || mesaj.length < 5) {
            contactFeedback.textContent = "Lütfen adını, geçerli bir e-posta adresini ve en az 5 karakterlik mesajını gir.";
            contactFeedback.className = "form-feedback error";
            return;
        }

        contactFeedback.textContent = "Mesajın başarıyla iletildi! En kısa sürede dönüş yapacağız.";
        contactFeedback.className = "form-feedback success";
        contactForm.reset();
    });
}

//kayıt ol sayfası
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    const regUser = document.getElementById("registerUsername");
    const regEmail = document.getElementById("registerEmail");
    const regPass = document.getElementById("registerPassword");
    const regFeedback = document.getElementById("registerFeedback");

    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const kullaniciAdi = regUser.value.trim();
        const eposta = regEmail.value.trim();
        const sifre = regPass.value;

        if (kullaniciAdi.length < 3) {
            regFeedback.textContent = "Kullanıcı adı en az 3 karakter olmalı.";
            regFeedback.className = "form-feedback error";
            return;
        }

        if (!eposta.includes("@") || !eposta.includes(".")) {
            regFeedback.textContent = "Lütfen geçerli bir e-posta adresi gir.";
            regFeedback.className = "form-feedback error";
            return;
        }

        if (sifre.length < 8) {
            regFeedback.textContent = "Şifren en az 8 karakter olmalı.";
            regFeedback.className = "form-feedback error";
            return;
        }

        const kullanicilar = JSON.parse(localStorage.getItem("inkora_kullanicilar") || "[]");
        const varMi = kullanicilar.some((k) => k.eposta.toLowerCase() === eposta.toLowerCase());

        if (varMi) {
            regFeedback.textContent = "Bu e-posta adresiyle zaten bir hesap var.";
            regFeedback.className = "form-feedback error";
            return;
        }

        const yeniKullanici = { kullaniciAdi, eposta, sifre };
        kullanicilar.push(yeniKullanici);
        localStorage.setItem("inkora_kullanicilar", JSON.stringify(kullanicilar));
        localStorage.setItem("inkora_aktif_kullanici", JSON.stringify(yeniKullanici));

        regFeedback.textContent = "Hesabın oluşturuldu! Ana sayfaya yönlendiriliyorsun...";
        regFeedback.className = "form-feedback success";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1200);
    });
}

//giriş yap sayfası
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    const loginIdentifier = document.getElementById("loginIdentifier");
    const loginPassword = document.getElementById("loginPassword");
    const loginFeedback = document.getElementById("loginFeedback");

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const girisBilgisi = loginIdentifier.value.trim().toLowerCase();
        const sifre = loginPassword.value;

        if (!girisBilgisi || !sifre) {
            loginFeedback.textContent = "Lütfen tüm alanları doldur.";
            loginFeedback.className = "form-feedback error";
            return;
        }

        const kullanicilar = JSON.parse(localStorage.getItem("inkora_kullanicilar") || "[]");
        const bulunan = kullanicilar.find(
            (k) =>
                (k.eposta.toLowerCase() === girisBilgisi || k.kullaniciAdi.toLowerCase() === girisBilgisi) &&
                k.sifre === sifre
        );

        if (!bulunan) {
            loginFeedback.textContent = "E-posta/kullanıcı adı veya şifre hatalı.";
            loginFeedback.className = "form-feedback error";
            return;
        }

        localStorage.setItem("inkora_aktif_kullanici", JSON.stringify(bulunan));
        loginFeedback.textContent = `Hoş geldin, ${bulunan.kullaniciAdi}! Ana sayfaya yönlendiriliyorsun...`;
        loginFeedback.className = "form-feedback success";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    });
}

//koleksiyon sayfası 
const collectionGrid = document.getElementById("collectionGrid");
if (collectionGrid) {
    const emptyCollection = document.getElementById("emptyCollection");
    const collectionCount = document.getElementById("collectionCount");
    const clearCollectionBtn = document.getElementById("clearCollectionBtn");
    const collectionSearchInput = document.getElementById("collectionSearchInput");


    //kaydedilen eserleri ekrana basar ve koleksiyon içi aramayı uygular
    function koleksiyonuGoster(aramaMetni = "") {
        const tumEserler = JSON.parse(localStorage.getItem("inkora_eserler")) || varsayilanEserler;
        const kaydedilenIdler = JSON.parse(localStorage.getItem("inkora_kayitlar") || "[]");

        const tumKaydedilenler = tumEserler.filter((eser) =>
            kaydedilenIdler.map(String).includes(String(eser.id))
        );

        collectionCount.textContent = `${tumKaydedilenler.length} Eser`;
        clearCollectionBtn.style.display = tumKaydedilenler.length > 0 ? "inline-flex" : "none";

        const aranan = aramaMetni.trim().toLowerCase();
        const gosterilecekEserler = aranan
            ? tumKaydedilenler.filter((eser) => eser.baslik.toLowerCase().includes(aranan))
            : tumKaydedilenler;

        const emptyTitle = emptyCollection.querySelector("h2");
        const emptyText = emptyCollection.querySelector("p");
        const emptyBtn = emptyCollection.querySelector("a");


        //koleksiyon tamamen boş ise
        if (tumKaydedilenler.length === 0) {
            collectionGrid.innerHTML = "";
            emptyTitle.textContent = "Koleksiyonun henüz boş";
            emptyText.textContent = "Ana sayfadaki eserlerin sağ üstündeki yıldız ikonuna tıklayarak kendi ilham panonu oluşturabilirsin.";
            if (emptyBtn) emptyBtn.style.display = "inline-flex";
            emptyCollection.style.display = "block";
            return;
        }


        //koleksiyonda eser var ise ama aramayla eşleşen yoksa 
        if (gosterilecekEserler.length === 0) {
            collectionGrid.innerHTML = "";
            emptyTitle.textContent = "Sonuç bulunamadı";
            emptyText.textContent = `"${aramaMetni.trim()}" ile eşleşen bir eser koleksiyonunda bulunamadı.`;
            if (emptyBtn) emptyBtn.style.display = "none";
            emptyCollection.style.display = "block";
            return;
        }

        emptyCollection.style.display = "none";
        collectionGrid.innerHTML = gosterilecekEserler
            .map(
                (eser) => `
                <article class="art-card">
                    <div class="art-thumb">
                        <img src="${eser.gorsel}" alt="${eser.baslik} - ${eser.cizer}">
                        <span class="cat-badge">${eser.kategori}</span>
                    </div>
                    <div class="art-body">
                        <div class="art-head">
                            <h3>${eser.baslik}</h3>
                            <div class="art-actions">
                                <button class="icon-pill saved remove-save-btn" data-id="${eser.id}" title="Koleksiyondan Çıkar">★</button>
                            </div>
                        </div>
                        <p class="art-author">${eser.cizer}</p>
                        <div class="art-tags">
                            ${(eser.etiketler || []).map((etiket) => `<span class="tag-pill">${etiket}</span>`).join("")}
                        </div>
                    </div>
                </article>
            `
            )
            .join("");

        document.querySelectorAll(".remove-save-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const silinecekId = Number(btn.dataset.id);
                const guncelListe = kaydedilenIdler.filter((id) => Number(id) !== silinecekId);
                localStorage.setItem("inkora_kayitlar", JSON.stringify(guncelListe));
                koleksiyonuGoster(collectionSearchInput ? collectionSearchInput.value : "");
            });
        });
    }

    if (clearCollectionBtn) {
        clearCollectionBtn.addEventListener("click", () => {
            localStorage.setItem("inkora_kayitlar", JSON.stringify([]));
            koleksiyonuGoster();
        });
    }

    if (collectionSearchInput) {
        collectionSearchInput.addEventListener("input", (e) => {
            koleksiyonuGoster(e.target.value);
        });
    }

    koleksiyonuGoster();
}

