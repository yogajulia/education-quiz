// ===== 1. 設定 Google Apps Script 網址（部署完試算表後貼在這裡） =====
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwNJZ4fDPJYMvUBcN70jqb9_fmv_UvjkedNZzokotgXg2VK6uJelymjtJPTtt-flfpyfg/exec"; // 例如 "https://script.google.com/macros/s/xxxxxx/exec"

// ===== 2. 八位學者資料 =====
const SCHOLARS = {
  rousseau: { name: "盧梭學者", label: "盧梭", img: "images/rousseau.jpg" },
  dewey: { name: "杜威學者", label: "杜威", img: "images/dewey.jpg" },
  montessori: { name: "蒙特梭利學者", label: "蒙特梭利", img: "images/montessori.jpg" },
  skinner: { name: "史金納學者", label: "史金納", img: "images/skinner.jpg" },
  vygotsky: { name: "維高斯基學者", label: "維高斯基", img: "images/vygotsky.jpg" },
  gardner: { name: "迦納學者", label: "迦納", img: "images/gardner.jpg" },
  dweck: { name: "德威克學者", label: "德威克", img: "images/dweck.jpg" },
  stenhouse: { name: "史登豪斯學者", label: "史登豪斯", img: "images/stenhouse.jpg" }
};

// ===== 3. 十道題目與專屬按鈕 =====
const QUESTIONS = [
  {
    title: "Q1. 班上有個學生上課總是坐不住、喜歡東張西望，你會怎麼處理？",
    img: "images/q1.jpg",
    revealText: "深吸一口氣，準備處理他",
    options: [
      { key: "A", text: "觀察他是不是對目前的教具沒興趣，引導他去角落拿符合他程度、能自己操作的工作教材。", scholar: "montessori" },
      { key: "B", text: "不急著制止他，小孩天生就愛動，帶大家到操場或戶外去，順應他的天性自由探索。", scholar: "rousseau" },
      { key: "C", text: "設定集點卡制度，只要他能專心坐滿 10 分鐘就給一點，集滿可以換小獎勵。", scholar: "skinner" },
      { key: "D", text: "發現他可能肢體動覺智能很強，讓他擔任小老師，負責發講義或上台示範動作。", scholar: "gardner" }
    ]
  },
  {
    title: "Q2. 學生遇到一題很難的數學應用題，卡關到快哭出來了，你會怎麼說？",
    img: "images/q2.jpg",
    revealText: "先遞衛生紙，我有想法了",
    options: [
      { key: "A", text: "「沒關係，你已經試了兩種方法了！我們來看看哪個步驟可以調整策略，再試一次一定可以。」", scholar: "dweck" },
      { key: "B", text: "「老師不直接給你答案，我先幫你把題目拆成兩小步，我們一起討論第一步該怎麼想？」", scholar: "vygotsky" },
      { key: "C", text: "「這題的文字敘述對你來說有點抽象對吧？試著把題目畫成圖表，或者用積木排排看！」", scholar: "gardner" },
      { key: "D", text: "「我們先不管這題的公式，你覺得這個問題在日常生活中的哪裡會出現？我們實際模擬一次看看。」", scholar: "dewey" }
    ]
  },
  {
    title: "Q3. 新學期開始，你正在規劃一門新課程的教學方式，你的首要考量是？",
    img: "images/q3.jpg",
    revealText: "教育魂已上線，開牌！",
    options: [
      { key: "A", text: "先不要把進度和標準答案寫死，保持開放性，依照學生在課堂上的反應與提問隨時調整方向。", scholar: "stenhouse" },
      { key: "B", text: "設計一個真實的社區問題（例如：如何減少班級垃圾），讓學生在解決問題的過程中學會知識。", scholar: "dewey" },
      { key: "C", text: "事先把教室環境佈置好，將教材依照難易度分類放在矮櫃上，讓學生一進教室就知道去哪裡拿。", scholar: "montessori" },
      { key: "D", text: "先確保孩子在沒有壓力的狀態下成長，減少太多繁雜的考試與人為規定，留給他們自由呼吸的空間。", scholar: "rousseau" }
    ]
  },
  {
    title: "Q4. 期末到了，學生考了滿分，你會在聯絡簿或口頭上怎麼稱讚他？",
    img: "images/q4.jpg",
    revealText: "嘴角壓不住了，看怎麼誇",
    options: [
      { key: "A", text: "「你真的很棒，這段時間每天都有按時複習，而且你找到了一個很適合自己的筆記方法！」", scholar: "dweck" },
      { key: "B", text: "「表現很好！照著老師給的重點步驟確實練習，就拿到這張榮譽貼紙和加分囉！」", scholar: "skinner" },
      { key: "C", text: "「你這次在小組討論裡，成功幫同學理清了觀念，大家一起合作才讓你進步這麼多！」", scholar: "vygotsky" },
      { key: "D", text: "比起分數，你更想在評語裡寫下他在這學期展現出的獨特觀點與對知識的思考歷程。", scholar: "stenhouse" }
    ]
  },
  {
    title: "Q5. 兩個小朋友在教室搶玩具吵架了，你走過去會怎麼處理？",
    img: "images/q5.jpg",
    revealText: "先當裁判？不，看我的招",
    options: [
      { key: "A", text: "帶他們去「和平角」或使用有規範的輪流計時器，引導他們冷靜下來並學習獨立解決衝突。", scholar: "montessori" },
      { key: "B", text: "先退後觀察，只要沒有受傷危險，相信他們在自然的社交互動中會自己學會界線與後果。", scholar: "rousseau" },
      { key: "C", text: "立即明確地指出誰違反了班規並給予處罰或暫停權利，同時稱讚旁邊乖乖排隊的小朋友。", scholar: "skinner" },
      { key: "D", text: "讓他們把這件事當作一次真實的民主討論，引導大家思考：「如果下次遇到一樣的事，我們可以訂什麼規則？」", scholar: "dewey" }
    ]
  },
  {
    title: "Q6. 如果要設計一次「認識植物」的自然課，你最想怎麼上？",
    img: "images/q6.jpg",
    revealText: "綠手指準備好，出發上課",
    options: [
      { key: "A", text: "讓學生自由選擇用寫詩、畫畫、編一首歌，或拍一段觀察影片來記錄植物的一生。", scholar: "gardner" },
      { key: "B", text: "帶著學生一起種菜，遇到葉子枯黃或長蟲時，引導他們提出假設並想辦法拯救植物。", scholar: "dewey" },
      { key: "C", text: "先由我示範一次怎麼觀察葉脈，再請比較擅長觀察的學生帶著其他同學分組合作完成任務。", scholar: "vygotsky" },
      { key: "D", text: "不預設大家最後一定要得出什麼結論，我們一起去校園觀察，針對學生當下覺得最困惑的現象進行探究。", scholar: "stenhouse" }
    ]
  },
  {
    title: "Q7. 班上有個學生非常沒自信，覺得自己「天生就不是讀書的料」，你會怎麼開導他？",
    img: "images/q7.jpg",
    revealText: "心靈雞湯熬好了，開喝！",
    options: [
      { key: "A", text: "告訴他大腦像肌肉一樣可以訓練，「你不是不會，只是『還沒』學會，我們一起把失敗當作線索！」", scholar: "dweck" },
      { key: "B", text: "幫他尋找一個比他現在能力「只高一點點」的任務，陪他一起完成，讓他先體驗到成功感，我再慢慢放手。", scholar: "vygotsky" },
      { key: "C", text: "告訴他讀書只是人生的一小部分，每個人都有不同的發光領域，帶他探索自己在音樂、人際或運動上的天賦。", scholar: "gardner" },
      { key: "D", text: "幫他把大目標拆解成非常微小的步驟，只要他完成一小步就立刻給予大大的鼓勵與實質獎勵。", scholar: "skinner" }
    ]
  },
  {
    title: "Q8. 你認為一間「理想的教室」應該長什麼樣子？",
    img: "images/q8.jpg",
    revealText: "夢幻教室藍圖，載入中",
    options: [
      { key: "A", text: "乾淨、整潔、所有物品都符合學生身高，學生在安靜且專注的氛圍中各自進行自己選擇的工作。", scholar: "montessori" },
      { key: "B", text: "充滿各種討論聲，牆上貼滿學生正在進行的專題海報，老師和學生像是平等的研究夥伴。", scholar: "stenhouse" },
      { key: "C", text: "沒有固定的座位排列，窗戶打開就是大自然，最好能把教室搬到草地上或社區裡。", scholar: "rousseau" },
      { key: "D", text: "充滿正向的班級公約與清楚的獎勵看板，學生清楚知道什麼行為會被鼓勵、什麼行為需要修正。", scholar: "skinner" }
    ]
  },
  {
    title: "Q9. 學生做完一份報告，但內容明顯錯誤百出，你會怎麼回饋？",
    img: "images/q9.jpg",
    revealText: "紅筆先放下，我有對策了",
    options: [
      { key: "A", text: "先肯定他在找資料過程中的投入與努力，再引導他把這次的錯誤當成升級策略的機會。", scholar: "dweck" },
      { key: "B", text: "不直接幫他改錯，而是設計幾個引導性的提問，和他對話討論，讓他自己發現邏輯上的漏洞。", scholar: "stenhouse" },
      { key: "C", text: "引導他去使用具備「自我檢核表」的工具，讓他自己對照標準，找出錯誤的地方並修正。", scholar: "montessori" },
      { key: "D", text: "安排他跟一位程度較好的同學坐在一起，讓兩人互相交流討論，藉由同儕的協助來改善報告。", scholar: "vygotsky" }
    ]
  },
  {
    title: "Q10. 如果學校規定你要舉辦一場「學習成果展」，你會怎麼呈現？",
    img: "images/q10.jpg",
    revealText: "最後一關，準備華麗登場",
    options: [
      { key: "A", text: "不只有靜態的考卷與海報，而是提供多元舞台，讓學生能用戲劇、手作、音樂或演講來展現自己的強項。", scholar: "gardner" },
      { key: "B", text: "讓學生展示他們「從失敗到成功」的草稿與修正歷程，重點在於讓大家看見他們是如何突破瓶頸的。", scholar: "dweck" },
      { key: "C", text: "帶著學生走出校門，在社區裡舉辦市集或環保宣導活動，讓學習成果真正服務於真實社會。", scholar: "dewey" },
      { key: "D", text: "減少過多的華麗包裝與評比，讓孩子自然地分享他們這學期最感興趣、最純粹的發現。", scholar: "rousseau" }
    ]
  }
];

// ===== 4. 測驗狀態 =====
let currentIndex = 0;
let answers = [];
let scores = {};
let radarChartInstance = null;

function resetQuiz() {
  currentIndex = 0;
  answers = [];
  scores = {};
  Object.keys(SCHOLARS).forEach(key => { scores[key] = 0; });
}

// ===== 5. 畫面切換 =====
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  const total = QUESTIONS.length;
  const percent = Math.round(((currentIndex + 1) / total) * 100);

  document.getElementById("progress-text").textContent = `第 ${currentIndex + 1} / ${total} 題`;
  document.getElementById("progress-percent").textContent = `${percent}%`;
  document.getElementById("progress-bar-fill").style.width = `${percent}%`;

  const imgWrap = document.getElementById("question-img-wrap");
  const imgEl = document.getElementById("question-img");
  imgWrap.style.display = "block";
  imgEl.src = q.img;

  document.getElementById("question-title").textContent = q.title;
  document.getElementById("reveal-btn").textContent = q.revealText;

  // 重置為「先思考」階段
  document.getElementById("think-stage").classList.remove("hidden");
  document.getElementById("options-stage").classList.add("hidden");

  const optionsList = document.getElementById("options-list");
  optionsList.innerHTML = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${opt.key}. ${opt.text}`;
    btn.addEventListener("click", () => handleAnswer(opt));
    optionsList.appendChild(btn);
  });
}

function handleAnswer(opt) {
  scores[opt.scholar] += 1;
  answers.push(opt.key);

  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  showScreen("result-screen");

  const maxScore = Math.max(...Object.values(scores));
  const winners = Object.keys(scores).filter(k => scores[k] === maxScore);
  const winnerNames = winners.map(k => SCHOLARS[k].name).join(" + ");

  const headingEl = document.getElementById("result-heading");
  const subtitleEl = document.getElementById("result-subtitle");

  if (winners.length === 1) {
    headingEl.textContent = SCHOLARS[winners[0]].name;
    subtitleEl.textContent = "你最貼近的教育流派";
  } else if (winners.length === 2) {
    headingEl.textContent = winnerNames;
    subtitleEl.textContent = "雙派融合型教師";
  } else {
    headingEl.textContent = "折衷派";
    subtitleEl.textContent = winnerNames;
  }

  // 顯示學者圖卡
  const imgContainer = document.getElementById("result-images");
  imgContainer.innerHTML = "";
  winners.forEach(k => {
    const img = document.createElement("img");
    img.src = SCHOLARS[k].img;
    img.alt = SCHOLARS[k].name;
    img.className = "scholar-card-img";
    imgContainer.appendChild(img);
  });

  // 畫 8 邊形雷達圖
  renderRadarChart();

  // 傳送結果到 Google 試算表
  sendToGoogleSheet(winners.length >= 3 ? `折衷派（${winnerNames}）` : winnerNames);
}

function renderRadarChart() {
  const ctx = document.getElementById("radarChart").getContext("2d");
  const keys = Object.keys(SCHOLARS);
  const labels = keys.map(k => SCHOLARS[k].label);
  const data = keys.map(k => scores[k]);

  if (radarChartInstance) radarChartInstance.destroy();

  radarChartInstance = new Chart(ctx, {
    type: "radar",
    data: {
      labels,
      datasets: [{
        label: "得分",
        data,
        fill: true,
        backgroundColor: "rgba(94, 122, 82, 0.25)",
        borderColor: "#5e7a52",
        pointBackgroundColor: "#d99b43",
        pointRadius: 4
      }]
    },
    options: {
      scales: {
        r: {
          beginAtZero: true,
          suggestedMax: 5,
          ticks: { stepSize: 1 }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function sendToGoogleSheet(resultText) {
  const statusEl = document.getElementById("save-status");
  if (!GOOGLE_SCRIPT_URL) {
    statusEl.textContent = "";
    return;
  }

  const payload = {
    timestamp: new Date().toLocaleString("zh-TW"),
    answers,
    result: resultText,
    scores
  };

  fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
    .then(() => {
      statusEl.textContent = "已記錄你的測驗結果！";
    })
    .catch(() => {
      statusEl.textContent = "";
    });
}

// ===== 6. 綁定事件 =====
document.getElementById("start-btn").addEventListener("click", () => {
  resetQuiz();
  renderQuestion();
  showScreen("quiz-screen");
});

document.getElementById("reveal-btn").addEventListener("click", () => {
  document.getElementById("think-stage").classList.add("hidden");
  document.getElementById("options-stage").classList.remove("hidden");
});

document.getElementById("retry-btn").addEventListener("click", () => {
  resetQuiz();
  showScreen("cover-screen");
});

// 隱私權彈窗開關
const privacyModal = document.getElementById("privacy-modal");
const openModal = () => privacyModal.classList.remove("hidden");
const closeModal = () => privacyModal.classList.add("hidden");

document.getElementById("open-privacy-btn").addEventListener("click", openModal);
document.getElementById("result-privacy-btn").addEventListener("click", openModal);
document.getElementById("close-privacy-btn").addEventListener("click", closeModal);
document.getElementById("modal-backdrop").addEventListener("click", closeModal);