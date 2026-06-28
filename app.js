const concepts = [
  {
    title: "Bağlanma",
    tag: "Psikoloji",
    text: "Çocuklukta kurulan güven, yakınlık ve ayrılık deneyimleri yetişkin ilişkilerinde beklenti ve tepki kalıpları oluşturabilir."
  },
  {
    title: "Aile Sistemleri",
    tag: "Sistem",
    text: "Aile tek tek bireylerden ibaret değildir; roller, ittifaklar, suskunluklar ve tekrar eden davranışlarla işleyen bir ilişkiler ağıdır."
  },
  {
    title: "Yüz Tehdidi",
    tag: "Pragmatik",
    text: "Eleştiri, küçümseme, alay, emir ve utandırma gibi söz edimleri kişinin sosyal benliğini ve özerklik duygusunu tehdit edebilir."
  },
  {
    title: "Bilişsel Şema",
    tag: "Zihin",
    text: "Sürekli tekrar eden aile cümleleri zamanla kişinin kendisi, başkaları ve dünya hakkındaki otomatik inançlarına dönüşebilir."
  },
  {
    title: "Kuşaklar Arası Aktarım",
    tag: "Aktarım",
    text: "Travma, korku, ilişki tarzı ve dil kalıpları biyolojik kader olarak değil; öğrenilmiş, anlatılmış veya suskunlukla aktarılmış örüntüler olarak ele alınabilir."
  },
  {
    title: "Mentalizasyon",
    tag: "Farkındalık",
    text: "Kişinin kendi zihnini ve karşısındakinin zihnini düşünebilme kapasitesidir. Gelişmediğinde kişi aynı hatalı kalıbı tekrar edebilir."
  }
];

const patterns = [
  {
    title: "Sürekli haklı çıkma",
    category: "davranis",
    desc: "Kişi bilmediği halde biliyor gibi davranabilir; çünkü yanlış görünmek benlik tehdidi gibi yaşanır.",
    signs: ["Bilmiyorum diyememe", "Kanıt karşısında konuyu değiştirme", "Öğrenmek yerine pozisyon koruma"],
    question: "Ailemde hata kabul etmek zayıflık mı sayılırdı?"
  },
  {
    title: "Yüz tehdit eden eleştiri",
    category: "dil",
    desc: "Eleştiri bilgi vermekten çok kişiliği hedef alırsa ilişkiyi savunma alanına çeker.",
    signs: ["Sen zaten...", "Yine beceremedin", "Bizi rezil ettin"],
    question: "Eleştiri bizde davranışa mı yönelirdi, kişiliğe mi?"
  },
  {
    title: "Sessizlik ve geri çekilme",
    category: "davranis",
    desc: "Konuşmak tehlikeli öğrenilmişse kişi çatışmada susarak kendini koruyabilir.",
    signs: ["Cevap vermeme", "Duyguları saklama", "Sorunları zamana bırakma"],
    question: "Ailemde hangi konular konuşulamazdı?"
  },
  {
    title: "Aşırı fedakârlık rolü",
    category: "rol",
    desc: "Kişi değerli olmak için sürekli vermesi gerektiğini öğrenmiş olabilir.",
    signs: ["Hayır diyememe", "Kendi ihtiyacını erteleme", "İçten içe kırgınlık biriktirme"],
    question: "Bizde sevgi, emek ve fedakârlıkla mı ölçülürdü?"
  },
  {
    title: "Partnerde aile dilini tekrar etme",
    category: "iliski",
    desc: "Kişi çocuklukta maruz kaldığı hitap biçimini fark etmeden romantik ilişkiye taşıyabilir.",
    signs: ["Küçük düşüren mizah", "Emir kipleri", "Sürekli düzeltme"],
    question: "Partnerime konuşurken ailemden duyduğum ses bende tekrar ediyor mu?"
  },
  {
    title: "Suçlanan çocuk kalıbı",
    category: "rol",
    desc: "Aile sisteminde gerilimi taşıyan kişi yetişkinlikte de suçu üstlenmeye veya suçlanmaya yatkın hale gelebilir.",
    signs: ["Özür dilemeye hızlı geçme", "Haksız suçlamaya sessiz kalma", "Kendi sınırını savunamama"],
    question: "Ailemde sorun çıktığında ilk kim suçlanırdı?"
  },
  {
    title: "El âlem dili",
    category: "dil",
    desc: "Aile içi kararların dış bakış korkusuyla düzenlenmesi bireyin seçim özgürlüğünü daraltabilir.",
    signs: ["Ne derler?", "Bizi utandırma", "Aile adını düşün"],
    question: "Kararlarımda kendi ihtiyacım mı, dışarıdan görünüş mü baskın?"
  },
  {
    title: "Kontrol ederek sevme",
    category: "iliski",
    desc: "Kaygı, sevgi dili gibi sunulabilir; fakat ilişkiyi kontrol ve denetim alanına çevirebilir.",
    signs: ["Sürekli sorgulama", "Karşı taraf adına karar verme", "Kaygıyı sevgi diye sunma"],
    question: "Ben koruyor muyum, yoksa kontrol mü ediyorum?"
  }
];

const questions = [
  { q: "Ailemde en sık tekrar edilen cümle neydi?", hint: "Bu cümle bana hangi duyguyu öğretti: korku, güven, utanç, sorumluluk, değersizlik?" },
  { q: "Kim hata yapamazdı?", hint: "Hata yapamayan kişi ailede otorite, kurban veya fedakâr figür olabilir." },
  { q: "Kim susmak zorundaydı?", hint: "Sessizlik bazen saygı, bazen korku, bazen de görünmez kalma stratejisidir." },
  { q: "Ailemde özür nasıl dilenirdi?", hint: "Hiç özür dilenmez miydi, dolaylı mı geçiştirilirdi, yoksa açıkça mı söylenirdi?" },
  { q: "Partnerime hangi aile dilini taşıyorum?", hint: "Ses tonu, emir kipleri, küçümseyici mizah, eleştiri biçimi veya suskunluk." },
  { q: "Benim tekrar ettiğim kalıp neyi koruyor?", hint: "Güvenlik, itibar, kontrol, aidiyet, haklılık veya incinmekten kaçınma." }
];

const conceptGrid = document.getElementById("conceptGrid");
const patternGrid = document.getElementById("patternGrid");
const questionList = document.getElementById("questionList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function renderConcepts() {
  conceptGrid.innerHTML = concepts.map(item => `
    <article class="card">
      <span class="tag">${item.tag}</span>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </article>
  `).join("");
}

function renderPatterns() {
  const term = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const filtered = patterns.filter(p => {
    const haystack = `${p.title} ${p.desc} ${p.signs.join(" ")} ${p.question}`.toLowerCase();
    const matchesTerm = !term || haystack.includes(term);
    const matchesCategory = category === "all" || p.category === category;
    return matchesTerm && matchesCategory;
  });

  patternGrid.innerHTML = filtered.map(p => `
    <article class="pattern-card">
      <span class="tag">${labelForCategory(p.category)}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <ul>${p.signs.map(s => `<li>${s}</li>`).join("")}</ul>
      <p><strong>Düşünme sorusu:</strong> ${p.question}</p>
    </article>
  `).join("") || `<p>Bu aramada sonuç bulunamadı.</p>`;
}

function renderQuestions() {
  questionList.innerHTML = questions.map((item, index) => `
    <div class="question-item">
      <strong>${index + 1}. ${item.q}</strong>
      <p>${item.hint}</p>
    </div>
  `).join("");
}

function labelForCategory(category) {
  return {
    dil: "Dil ve yüz tehdidi",
    davranis: "Davranış",
    rol: "Aile rolü",
    iliski: "Partner ilişkisi"
  }[category] || "Örüntü";
}

document.querySelectorAll("[data-scroll]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
  });
});

searchInput.addEventListener("input", renderPatterns);
categoryFilter.addEventListener("change", renderPatterns);

document.getElementById("downloadBtn").addEventListener("click", () => {
  const text = document.getElementById("reflection").value.trim();
  const content = `YAMA Family Patterns - Kişisel Notlar\n\n${text || "Henüz not yazılmadı."}\n`;
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "family-patterns-notlarim.txt";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("clearBtn").addEventListener("click", () => {
  document.getElementById("reflection").value = "";
});

renderConcepts();
renderPatterns();
renderQuestions();
