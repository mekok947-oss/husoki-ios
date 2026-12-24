const subjects = [
  { id: "all", name: "Hamısı", icon: "🎵" },
  { id: "theory", name: "Musiqi nəzəriyyəsi", icon: "🎼" },
  { id: "history", name: "Musiqi ədəbiyyatı", icon: "📚" },
  { id: "tar", name: "Tar", icon: "🎻" },
  { id: "kamancha", name: "Kamança", icon: "🎻" },
  { id: "singer", name: "Xanəndəlik", icon: "🎤" }
];

const questionBank = [
  { subject: "theory", category: "Musiqi nəzəriyyəsi", text: "Musiqidə tam ton neçə yarımtondan ibarətdir?", options: ["Bir", "İki", "Üç", "Dörd"], answer: 1 },
  { subject: "theory", category: "Musiqi nəzəriyyəsi", text: "Diatonik qammanın neçə pilləsi var?", options: ["5", "6", "7", "8"], answer: 2 },
  { subject: "theory", category: "Musiqi nəzəriyyəsi", text: "İki səsin bir səs uzunluğunda yuxarı və aşağı səslənməsinə nə deyilir?", options: ["Sekunda", "Oktava", "Kvarta", "Səkst"], answer: 1 },
  { subject: "theory", category: "Musiqi nəzəriyyəsi", text: "Açar dəyişmədən bir neçə düymənin əvvəl və ya sonra istifadə edilməsinə nə deyilir?", options: ["Modulyasiya", "Akkord", "Ritm", "Tembr"], answer: 0 },
  { subject: "theory", category: "Musiqi nəzəriyyəsi", text: "Metronom musiqidə hansı parametri göstərir?", options: ["Tempi", "Tonallığı", "Tembrı", "Dinamikanı"], answer: 0 },
  { subject: "theory", category: "Musiqi nəzəriyyəsi", text: "Dörd dördlük ölçü hansı kimi yazılır?", options: ["2/4", "3/4", "4/4", "6/8"], answer: 2 },
  { subject: "theory", category: "Musiqi nəzəriyyəsi", text: "Majordan ibarət olan əsas üçsəsli nədir?", options: ["Minorkord", "Mayorkord", "Sekstakkord", "Kvartakkord"], answer: 1 },
  { subject: "theory", category: "Musiqi nəzəriyyəsi", text: "Fortissimo dinamik işarəsi hansı səsi bildirir?", options: ["Çox səsli", "Çox yavaş", "Orta səsli", "Tədricən səsli"], answer: 0 },
  { subject: "theory", category: "Musiqi nəzəriyyəsi", text: "Sol fa açarı əsasən hansı notların yazılmasında istifadə olunur?", options: ["Nəfəsli", "Aşağı oktava", "Orta və yüksək notlar", "Ritmik dayanmalar"], answer: 2 },
  { subject: "theory", category: "Musiqi nəzəriyyəsi", text: "Pauza musiqidə nəyi bildirir?", options: ["Səssizlik", "Güclü səs", "Qısa ton", "Yeni tonallıq"], answer: 0 },
  { subject: "history", category: "Musiqi ədəbiyyatı", text: "Azərbaycan opera sənətinin banisi kimdir?", options: ["Üzeyir Hacıbəyli", "Niyazi", "Fikrət Əmirov", "Qara Qarayev"], answer: 0 },
  { subject: "history", category: "Musiqi ədəbiyyatı", text: "\"Leyli və Məcnun\" operasının müəllifi kimdir?", options: ["Üzeyir Hacıbəyli", "Əşrəf Abbasov", "Səid Rustamov", "Müslüm Maqomayev"], answer: 0 },
  { subject: "history", category: "Musiqi ədəbiyyatı", text: "\"Koroğlu\" operasının bəstəkarı kimdir?", options: ["Üzeyir Hacıbəyli", "Niyazi", "Müslüm Maqomayev", "Süleyman Ələsgərli"], answer: 1 },
  { subject: "history", category: "Musiqi ədəbiyyatı", text: "Azərbaycanın tanınmış simfonik muğamı \"Şur\"u kim bəstələmişdir?", options: ["Fikrət Əmirov", "Qara Qarayev", "Niyazi", "Tofiq Quliyev"], answer: 2 },
  { subject: "history", category: "Musiqi ədəbiyyatı", text: "\"Əlvida, yar\" muğamının ifaçısı olan məşhur xanəndə kimdir?", options: ["Cabbar Qaryağdıoğlu", "Seyid Şuşinski", "Xan Şuşinski", "Bülbül"], answer: 2 },
  { subject: "history", category: "Musiqi ədəbiyyatı", text: "Azərbaycanın xalq artisti, böyük xanəndə və müəllim kimdir?", options: ["Hacı Məlikov", "Bülbül", "Hüseynqulu Sarabski", "Səttar Bəhlulzadə"], answer: 1 },
  { subject: "history", category: "Musiqi ədəbiyyatı", text: "\"Qızılgül\" adlı əsəri kim bəstələyib?", options: ["Gülağa Məmmədov", "Polad Bülbüloğlu", "Tofiq Guliyev", "Rəşid Behbudov"], answer: 1 },
  { subject: "history", category: "Musiqi ədəbiyyatı", text: "Azərbaycan balet sənətinin məşhur əsərlərindən biri hansıdır?", options: ["Qobustan kölgələri", "Dörd səs", "Daşqın", "Min bir gecə"], answer: 0 },
  { subject: "history", category: "Musiqi ədəbiyyatı", text: "Qara Qarayevin dünya şöhrətli baleti hansıdır?", options: ["Leyli və Məcnun", "Yeddi gözəl", "Aygün", "Şah İsmayıl"], answer: 1 },
  { subject: "history", category: "Musiqi ədəbiyyatı", text: "Fikrət Əmirovun simfonik muğamlarından biri hansıdır?", options: ["Gülüstan bayatı-şiraz", "Rast", "Segah", "Çahargah"], answer: 0 },
  { subject: "tar", category: "Tar", text: "Tarı səsləndirmək üçün hansı vasitə istifadə olunur?", options: ["Yay", "Mizrab", "Qələmsə", "Kaman"], answer: 1 },
  { subject: "tar", category: "Tar", text: "Tarın əsas hissələrindən biri deyil:", options: ["Qol", "Kəllə", "Sim", "Korpus"], answer: 2 },
  { subject: "tar", category: "Tar", text: "Tar simlərinin səslənməsi əsasən hansı vasitənin köməyi ilə əldə edilir?", options: ["Mizrab", "Yay", "Kamança qövsü", "Məmbrana"], answer: 0 },
  { subject: "tar", category: "Tar", text: "Tarın klassik yerdəyişməsi sırasında hansı məqam var?", options: ["Segah", "Vals", "Sonata", "Etüd"], answer: 0 },
  { subject: "tar", category: "Tar", text: "Tar neçə əsas hissədən ibarətdir?", options: ["Üç", "Dörd", "Beş", "Altı"], answer: 0 },
  { subject: "tar", category: "Tar", text: "Tarın azərbayanmuğam sənətində yeri nədir?", options: ["Səsin müşayiəti", "Əsas solo aləti", "Rəqs aləti", "Məhz nasir aləti"], answer: 1 },
  { subject: "tar", category: "Tar", text: "Tarın qolu üzərində metal tellər necə adlanır?", options: ["Pərdə", "Qılınc", "Takt", "Perde"], answer: 0 },
  { subject: "tar", category: "Tar", text: "Tarın ən məşhur Azərbaycan ifaçılarından biri kimdir?", options: ["Bahram Mansurov", "Müslüm Maqomayev", "Niyazi", "Hacı Məlikov"], answer: 0 },
  { subject: "kamancha", category: "Kamança", text: "Kamança hansı üslubda çalınır?", options: ["Yayla", "Damlama", "Qövs", "Mizrab"], answer: 2 },
  { subject: "kamancha", category: "Kamança", text: "Kamançada əsas təsir göstərən hissə hansıdır?", options: ["Qövs", "Klaviatura", "Pedal", "Mizrab"], answer: 0 },
  { subject: "kamancha", category: "Kamança", text: "Kamançanın səthində hansı material istifadə olunur?", options: ["Qoz ağacı", "Balıq piyi", "Dəri", "Metal"], answer: 2 },
  { subject: "kamancha", category: "Kamança", text: "Kamança neçə simli olur?", options: ["İki", "Üç", "Dörd", "Beş"], answer: 2 },
  { subject: "kamancha", category: "Kamança", text: "Azərbaycan kamança sənətinin böyük ustalarından biri kimdir?", options: ["Habil Əliyev", "Səid Şuşinski", "Fikrət Əmirov", "Gülağa Məmmədov"], answer: 0 },
  { subject: "kamancha", category: "Kamança", text: "Kamança hansı ailəyə daxil olan alətdir?", options: ["Kamanlı", "Mizrablı", "Piano", "Zərbli"], answer: 0 },
  { subject: "kamancha", category: "Kamança", text: "Kamançada səslənən nota materialı hansı ilə sürtülür?", options: ["Qövs", "Yay", "Mizrab", "Barmaq"], answer: 0 },
  { subject: "kamancha", category: "Kamança", text: "Kamança əsasən hansı məkanda müşayiət edir?", options: ["Muğam dəstəsi", "Orkestr", "Zərb alətlər qrupu", "Xor"], answer: 0 },
  { subject: "singer", category: "Xanəndəlik", text: "Muğam ifasında əsas vokal melodiyanı kim ifa edir?", options: ["Tarçı", "Kamançaçı", "Xanəndə", "Zərbçi"], answer: 2 },
  { subject: "singer", category: "Xanəndəlik", text: "Xanəndəlikdə improvizasiya hansı adda ifadə olunur?", options: ["Təsnif", "Avaz", "Zərb", "Rəqs"], answer: 1 },
  { subject: "singer", category: "Xanəndəlik", text: "Muğamın tərkibi hansı hissələrdən ibarət ola bilər?", options: ["Dastgah və avaz", "Vokal və piano", "Marş və opera", "Rondo və sonata"], answer: 0 },
  { subject: "singer", category: "Xanəndəlik", text: "Klassik muğam dəstələrinin əsas məqamlarından biri hansıdır?", options: ["Rast", "Allegro", "Valcer", "Polka"], answer: 0 },
  { subject: "singer", category: "Xanəndəlik", text: "Xanəndənin çıxışı zamanı tar və kamança nə edər?", options: ["Ayrı melodiyalar oynayar", "Muşayiət edər", "Səssiz qalar", "Səhəri sürətlənər"], answer: 1 },
  { subject: "singer", category: "Xanəndəlik", text: "Təsnif janrının əsas məzmunu nədir?", options: ["Şeir və nəğmə", "Rəqs addımı", "Süit", "İdman"], answer: 0 },
  { subject: "singer", category: "Xanəndəlik", text: "Xanəndəlikdə geniş diapazon hansı amillə əlaqəlidir?", options: ["Nəfəs və vokal texnika", "Ancaq alət", "Yalnız zəng", "Yalnız ritm"], answer: 0 },
  { subject: "singer", category: "Xanəndəlik", text: "Muğam ifasında şərti olaraq nə başa düşülür?", options: ["Bir neçə səslə müəyyən melodik quruluş", "Yalnız notsuz rəqs", "Ancaq piano partiyası", "Elektron musiqi"], answer: 0 }
];

let selectedSubject = "all";
let selectedCount = 20;
let examQuestions = [];
let currentIndex = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let answered = false;

const $ = (selector) => document.querySelector(selector);

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((screen) => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderSubjects() {
  const grid = $("#subject-grid");
  grid.innerHTML = subjects.map((subject) =>
    `<button class="subject-button ${subject.id === selectedSubject ? "active" : ""}" data-subject="${subject.id}">
      <span class="subject-icon">${subject.icon}</span>
      <span>${subject.name}</span>
    </button>`
  ).join("");

  grid.querySelectorAll(".subject-button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedSubject = button.dataset.subject;
      grid.querySelectorAll(".subject-button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });
}

function startExam() {
  const pool = selectedSubject === "all"
    ? [...questionBank]
    : questionBank.filter((question) => question.subject === selectedSubject);

  examQuestions = shuffle(pool).slice(0, Math.min(selectedCount, pool.length));
  if (!examQuestions.length) {
    showToast("Bu fənn üzrə sual yoxdur.");
    return;
  }

  currentIndex = 0;
  correctAnswers = 0;
  wrongAnswers = 0;
  answered = false;
  showScreen("exam-screen");
  renderQuestion();
}

function renderQuestion() {
  const question = examQuestions[currentIndex];
  if (!question) {
    showResults();
    return;
  }

  answered = false;
  $("#progress-label").textContent = `Sual ${currentIndex + 1} / ${examQuestions.length}`;
  $("#progress-bar").style.width = `${((currentIndex + 1) / examQuestions.length) * 100}%`;
  $("#question-category").textContent = question.category;
  $("#question-text").textContent = question.text;
  $("#next-button").disabled = true;
  $("#next-button").textContent = currentIndex === examQuestions.length - 1 ? "Nəticəni göstər" : "Növbəti sual";

  const letters = ["A", "B", "C", "D"];
  $("#answers").innerHTML = question.options.map((option, index) =>
    `<button class="answer-button" data-index="${index}">
      <span class="answer-letter">${letters[index]}</span>
      <span>${option}</span>
    </button>`
  ).join("");

  document.queryAll = null;
  $("#answers").querySelectorAll(".answer-button").forEach((button) => {
    button.addEventListener("click", () => selectAnswer(Number(button.dataset.index)));
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const question = examQuestions[currentIndex];
  const buttons = $("#answers").querySelectorAll(".answer-button");
  buttons.forEach((button) => button.classList.add("locked"));

  if (selectedIndex === question.answer) {
    correctAnswers++;
    buttons[selectedIndex].classList.add("correct");
  } else {
    wrongAnswers++;
    buttons[selectedIndex].classList.add("wrong");
    buttons[question.answer].classList.add("correct");
  }
  $("#next-button").disabled = false;
}

function nextQuestion() {
  if (!answered) return;
  if (currentIndex >= examQuestions.length - 1) {
    showResults();
  } else {
    currentIndex++;
    renderQuestion();
  }
}

function showResults() {
  const total = examQuestions.length;
  const empty = total - correctAnswers - wrongAnswers;
  const percent = total ? Math.round((correctAnswers / total) * 100) : 0;

  $("#score-percent").textContent = `${percent}%`;
  $("#score-ring").style.setProperty("--score", `${percent}%`);
  $("#correct-count").textContent = correctAnswers;
  $("#wrong-count").textContent = wrongAnswers;
  $("#empty-count").textContent = empty;
  $("#score-title").textContent = percent >= 60 ? "Təbriklər!" : "Bir az daha təkrarla!";
  showScreen("result-screen");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function validateImportedQuestions(data) {
  if (!Array.isArray(data)) throw new Error("JSON massiv olmalıdır.");
  return data.filter((item) =>
    item &&
    typeof item.text === "string" &&
    Array.isArray(item.options) &&
    item.options.length === 4 &&
    Number.isInteger(item.answer) &&
    item.answer >= 0 &&
    item.answer <= 3
  ).map((item) => ({
    subject: item.subject || "imported",
    category: item.category || "İdxal edilmiş suallar",
    text: item.text,
    options: item.options,
    answer: item.answer
  }));
}

document.querySelectorAll(".count-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".count-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedCount = Number(button.dataset.count);
  });
});

$("#start-button").addEventListener("click", startExam);
$("#next-button").addEventListener("click", nextQuestion);
$("#back-button").addEventListener("click", () => showScreen("home-screen"));
$("#finish-button").addEventListener("click", showResults);
$("#retry-button").addEventListener("click", startExam);
$("#home-button").addEventListener("click", () => showScreen("home-screen"));

$("#question-import").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  try {
    const imported = validateImportedQuestions(JSON.parse(await file.text()));
    if (!imported.length) throw new Error("Uyğun sual tapılmadı.");
    questionBank.push(...imported);
    showToast(`${imported.length} sual uğurla əlavə olundu.`);
  } catch (error) {
    showToast(`Fayl yüklənmədi: ${error.message}`);
  } finally {
    event.target.value = "";
  }
});

renderSubjects();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
