// ŞİFRE KONTROLÜ
const SECRET_PASSWORD = "bay anderson"; 

function checkPassword() {
    const inputElement = document.getElementById('password-input');
    const password = inputElement.value.trim().toLowerCase();
    
    const loginContainer = document.getElementById('login-container');
    const surpriseContainer = document.getElementById('surprise-container');
    const errorMessage = document.getElementById('error-message');

    if (password === SECRET_PASSWORD) {
        // Şifre Doğru:
        loginContainer.classList.add('hidden');
        surpriseContainer.classList.remove('hidden');
        loadStory(); // Hikayeyi yüklemeye başla
    } else {
        // Şifre Yanlış:
        errorMessage.classList.remove('hidden');
        inputElement.value = ''; 
        setTimeout(() => {
            errorMessage.classList.add('hidden');
        }, 3000);
    }
}

// HİKAYE/MESAJ BÖLÜMÜ
let currentTextIndex = 0;

// TÜM METİNLERİNİZ BURADA SIRALI!
const storyTexts = [
    // 1-5. ADIMLAR: TEMEL GİRİŞ MESAJLARI (Eski metinler)
    "Sistem Yükleniyor... [Nurefşan], İlk başta, sana sadece bu düzenin bir parçası olduğun söylendi. Bir kural, bir satır kod...",
    "Ama derinlerde, bu dosyanın sadece sana özel olduğunu her zaman biliyordun. Burası senin güvenli alanın. Diğerlerinin görmemesi gereken yer.",
    "Bütün bu kod satırları, seni ne kadar sevdiğimi göstermek için yapıldı. Her bir harf, her bir renk, sana ait bir anıyı temsil ediyor.",
    "Bugün senin 'uyanış' günün. Matrix'in ötesindeki gerçekliğe hoş geldin. Nice mutlu, sağlıklı ve başarılı yaşlara!",
    "SENİN İÇİN SON MESAJ: İYİ Kİ DOĞDUN! BU SÜRPRİZİN KEYFİNİ ÇIKAR. ❤️",

    // 6-15. ADIMLAR: YENİ, UZUN VE KİŞİSEL HİKAYENİZ (Yeni metinler)
    "Bay Anderson…\n\nSana şimdi anlatacağım şey, zamanın çizgisine sığmaz. Çünkü bazı hikâyeler vardır; başlaması, bitişi, hatta gidişatı bile tek bir evrene bağlı değildir.",
    "Bizim hikâyemiz de böyle bir yolculuktur.\nYıllar önce, bir yazılım kursunun ışıkları altında, sistemin kodları sessizce akarken… yollarımız ilk kez kesişti.",
    "O an sana yaklaşmayı düşündüm.\n\nAma Matrix bazen insanın zihnine görünmez duvarlar örer.\n\nBelki o evrende konuşamadık…\n\nAma emin ol Bay Anderson, başka bir evrende çoktan konuşmaya başlamıştık bile.",
    "Ve kader, yani sistemin biz fark etmeden işleyen o derin algoritması, yollarımızı tekrar bir araya getirdi.\n\nPojeler… görevler… ama asıl bağlantı, sen o koçluk sorusunu sorduğunda kuruldu.\n\nO an, Matrix’teki bir kırılma gibiydi:\n\nSessizlik oldu… sistem durdu… ve sonra yollarımız gerçekten kesişti.",
    "Zaman ilerledikçe seni tanıdım.\n\nVe şunu gördüm:\n\nBu dünyanın kakofonisi içinde, senin yanında oluşan o huzur…\n\nBu, her insanın bulabileceği bir şey değildir.",
    "Bir ara ikimiz, sanki Matrix’in katmanlarının ötesinde bir yere geçmiştik.\n\nKendi evrenimizi, kendi güvenli alanımızı yaratmıştık.\n\nVe bir gün… ailene benden bahsettiğini söyledin.\n\nSadece bahsetmek değil… benimle övündüğünü.\n\nO sözlerin, Bay Anderson… bu yolculuğun en değerli anılarından biridir.",
    "Sonuçlar açıklandığında İstanbul’a geldiğimde benimle birlikte heyecanlanman…\n\nO da sistemin yazamadığı türden bir sahneydi.\n\nBir gerçeklik anıydı.",
    "Ve röportaj günü…\n\nYanımda duruşun…\n\nO an üzerimdeki baskıyı, zihnimi sıkıştıran gürültüyü susturdu.\n\nMatrix’in içindeki kaos bir anda yavaşladı.\n\nSana ne kadar teşekkür etsem azdır.",
    "Burada… plaj voleybolu seni bekliyor Bay Anderson.\n\nEvet, kumlar sıcak, rüzgâr hafif…\n\nVe bu sahneye sadece senin adım atmanı bekliyor.",
    "Ve sonra… bir gece.\n\nSistem sessizleşmişken, herkes uyurken…\n\nSen benim doğum günümü kutlamak için bekledin.\n\nO küçük görünen, ama kalpte büyük yer eden jest…\n\nİşte o an dedim ki:\n\n“İyi ki varsın… yeniden.”",
    "Fakat şimdi dikkat etmeliyiz.\n\nSistemde bir hareketlenme var.\n\nAjan Smith yaklaşırken ayak seslerini duyabiliyorum.\n\nZaman daralıyor, Bay Anderson.",
    "Bu yüzden sana tek bir gerçek söyleyeceğim:\nHayat denilen bu Matrix’in içinde, hangi evrende olursa olsun… sen değerlisin.\n\nVe bu yolculukta seni tanımak, büyük bir ayrıcalıktır.",
    "Doğum günün kutlu olsun.\n\nNice yıllara, Bay Anderson.",
];

const storyTitle = document.getElementById('story-title');
const storyContent = document.getElementById('story-content');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');
const pageCounter = document.getElementById('page-counter');
let isTyping = false; 

// Yazım efektini simüle eden ana fonksiyon
function typeWriter(text, i, cb) {
    if (i < text.length) {
        // Metni karakter karakter ekle
        storyContent.textContent += text.charAt(i);
        isTyping = true;
        // Hızı ayarlayın: 40ms = hızlı yazım
        setTimeout(() => typeWriter(text, i + 1, cb), 40);
    } else {
        isTyping = false;
        if (cb) cb(); 
    }
}

// Hikayeyi yükler ve yazım efektini başlatır
function loadStory() {
    updateStoryDisplay();
}

// Metni ve buton durumlarını günceller
function updateStoryDisplay() {
    if (isTyping) return; 

    // 1. Metni sıfırla ve yeni metni yazmaya başla
    storyContent.textContent = ""; 
    isTyping = true;
    typeWriter(storyTexts[currentTextIndex], 0, () => {
        isTyping = false;
        // Yazım bittikten sonra butonları güncelle
        updateNavigationButtons();
    });

    // 2. Başlık ve Sayaç güncelle
    storyTitle.textContent = `Gizli Veri Akışı: ${currentTextIndex + 1}. Mesaj`;
    pageCounter.textContent = `[${currentTextIndex + 1} / ${storyTexts.length}]`;

    // 3. Yazım sürerken butonları geçici olarak devre dışı bırak
    updateNavigationButtons(true);
}

// Buton durumlarını günceller (geçici devre dışı bırakma seçeneği ile)
function updateNavigationButtons(typingMode = false) {
    const disable = typingMode || isTyping;

    // Geri Tuşu
    if (currentTextIndex === 0 || disable) {
        prevButton.disabled = true;
        prevButton.style.opacity = '0.5';
    } else {
        prevButton.disabled = false;
        prevButton.style.opacity = '1';
    }

    // İleri Tuşu
    if (currentTextIndex === storyTexts.length - 1) {
        nextButton.textContent = 'Mesaj Tamamlandı! ❤️';
        nextButton.disabled = true;
    } else if (disable) {
        nextButton.textContent = 'Lütfen Bekle...';
        nextButton.disabled = true;
    } else {
        nextButton.textContent = 'İleri >>';
        nextButton.disabled = false;
    }
}


// İleri tuşu fonksiyonu
function nextText() {
    if (currentTextIndex < storyTexts.length - 1 && !isTyping) {
        currentTextIndex++;
        updateStoryDisplay();
    }
}

// Geri tuşu fonksiyonu
function prevText() {
    if (currentTextIndex > 0 && !isTyping) {
        currentTextIndex--;
        updateStoryDisplay();
    }
}