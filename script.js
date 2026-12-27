// ★ 保留你的 Google Apps Script 網頁應用程式網址（結尾 /exec）
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwNJZ4fDPJYMvUBcN70jqb9_fmv_UvjkedNZzokotgXg2VK6uJelymjtJPTtt-flfpyfg/exec";
const SHARE_URL = "https://yogajulia.github.io/education-quiz/";

const SCHOLARS = {
  rousseau: { name: "盧梭", title: "自然放養派", img: "images/rousseau.jpg" },
  dewey: { name: "杜威", title: "做中學實踐派", img: "images/dewey.jpg" },
  montessori: { name: "蒙特梭利", title: "環境自律派", img: "images/montessori.jpg" },
  skinner: { name: "史金納", title: "行為塑形派", img: "images/skinner.jpg" },
  vygotsky: { name: "維高斯基", title: "鷹架共學派", img: "images/vygotsky.jpg" },
  gardner: { name: "迦納", title: "多元天賦派", img: "images/gardner.jpg" },
  dweck: { name: "德威克", title: "成長心態派", img: "images/dweck.jpg" },
  stenhouse: { name: "史登豪斯", title: "開放探究派", img: "images/stenhouse.jpg" }
};

const QUESTIONS = [
  {
    q: "Q1：班上有個學生上課總是坐不住、喜歡東張西望，你會怎麼處理？",
    btn: "理智線還沒斷，看選項 >>",
    img: "images/q1.jpg",
    options: [
      { text: "觀察他是不是對目前的教具沒興趣，引導他去角落拿符合他程度、能自己操作的工作教材。", scholar: "montessori" },
      { text: "不急著制止他，小孩天生就愛動，帶大家到操場或戶外去，順應他的天性自由探索。", scholar: "rousseau" },
      { text: "設定集點卡制度，只要他能專心坐滿 10 分鐘就給一點，集滿可以換小獎勵。", scholar: "skinner" },
      { text: "發現他可能肢體動覺智能很強，讓他擔任小老師，負責發講義或上台示範動作。", scholar: "gardner" }
    ]
  },
  {
    q: "Q2：學生遇到一題很難的數學應用題，卡關到快哭出來了，你會怎麼說？",
    btn: "先遞衛生紙，我有想法了 >>",
    img: "images/q2.jpg",
    options: [
      { text: "「沒關係，你已經試了兩種方法了！我們來看看哪個步驟可以調整策略，再試一次一定可以。」", scholar: "dweck" },
      { text: "「老師不直接給你答案，我先幫你把題目拆成兩小步，我們一起討論第一步該怎麼想？」", scholar: "vygotsky" },
      { text: "「這題的文字敘述對你來說有點抽象對吧？試著把題目畫成圖表，或者用積木排排看！」", scholar: "gardner" },
      { text: "「我們先不管這題的公式，你覺得這個問題在日常生活中的哪裡會出現？我們實際模擬一次看看。」", scholar: "dewey" }
    ]
  },
  {
    q: "Q3：新學期開始，你正在規劃一門新課程的教學方式，你的首要考量是？",
    btn: "理想很豐滿，看我怎麼排 >>",
    img: "images/q3.jpg",
    options: [
      { text: "先不要把進度和標準答案寫死，保持開放性，依照學生在課堂上的反應與提問隨時調整方向。", scholar: "stenhouse" },
      { text: "設計一個真實的社區問題（例如：如何減少班級垃圾），讓學生在解決問題的過程中學會知識。", scholar: "dewey" },
      { text: "事先把教室環境佈置好，將教材依照難易度分類放在矮櫃上，讓學生一進教室就知道去哪裡拿。", scholar: "montessori" },
      { text: "先確保孩子在沒有壓力的狀態下成長，減少太多繁雜的考試與人為規定，留給他們自由呼吸的空間。", scholar: "rousseau" }
    ]
  },
  {
    q: "Q4：期末到了，學生考了滿分，你會在聯絡簿或口頭上怎麼稱讚他？",
    btn: "嘴角壓不住了，想好怎麼誇 >>",
    img: "images/q4.jpg",
    options: [
      { text: "「你真的很棒，這段時間每天都有按時複習，而且你找到了一個很適合自己的筆記方法！」", scholar: "dweck" },
      { text: "「表現得很好！這張榮譽貼紙和加分是給你的肯定，希望你繼續保持！」", scholar: "skinner" },
      { text: "「看到你考前願意跟同學互相抽考、請教不懂的地方，透過彼此合作交流，把原本卡住的觀念都弄懂了，很棒！」", scholar: "vygotsky" },
      { text: "「這次考了100分，但老師更欣賞你在準備考試時，不滿足於死背標準答案，還會主動追問『為什麼』並思考不同的觀點！」", scholar: "stenhouse" }
    ]
  },
  {
    q: "Q5：兩個小朋友在教室搶玩具吵架了，你走過去會怎麼處理？",
    btn: "看我的招 >>",
    img: "images/q5.jpg",
    options: [
      { text: "帶他們去「和平角」或使用有規範的輪流計時器，引導他們冷靜下來並學習獨立解決衝突。", scholar: "montessori" },
      { text: "先退後觀察，只要沒有受傷危險，相信他們在自然的社交互動中會自己學會界線與後果。", scholar: "rousseau" },
      { text: "立即明確地指出誰違反了班規並給予處罰或暫停權利，同時稱讚旁邊乖乖排隊的小朋友。", scholar: "skinner" },
      { text: "讓他們把這件事當作一次真實的民主討論，引導大家思考：「如果下次遇到一樣的事，我們可以訂什麼規則？", scholar: "dewey" }
    ]
  },
  {
    q: "Q6：如果要設計一次「認識植物」的自然課，你最想怎麼上？",
    btn: "綠手指準備好，出發上課 >>",
    img: "images/q6.jpg",
    options: [
      { text: "讓學生自由選擇用寫詩、畫畫、編一首歌，或拍一段觀察影片來記錄植物的一生。", scholar: "gardner" },
      { text: "帶著學生一起種菜，遇到葉子枯黃或長蟲時，引導他們提出假設並想辦法拯救植物。", scholar: "dewey" },
      { text: "先由我示範一次怎麼觀察葉脈，再請比較擅長觀察的學生帶著其他同學分組合作完成任務。", scholar: "vygotsky" },
      { text: "不預設大家最後一定要得出什麼結論，我們一起去校園觀察，針對學生當下覺得最困惑的現象進行探究。", scholar: "stenhouse" }
    ]
  },
  {
    q: "Q7：班上有個學生非常沒自信，覺得自己「天生就不是讀書的料」，你會怎麼開導他？",
    btn: "心靈雞湯熬好了，開喝！ >>",
    img: "images/q7.jpg",
    options: [
      { text: "告訴他大腦像肌肉一樣可以訓練，「你不是不會，只是『還沒』學會，我們一起把失敗當作線索！」", scholar: "dweck" },
      { text: "幫他尋找一個比他現在能力「只高一點點」的任務，陪他一起完成，讓他先體驗到成功感，我再慢慢放手。", scholar: "vygotsky" },
      { text: "告訴他讀書只是人生的一小部分，每個人都有不同的發光領域，帶他探索自己在音樂、人際或運動上的天賦。", scholar: "gardner" },
      { text: "幫他把大目標拆解成非常微小的步驟，只要他完成一小步就立刻給予大大的鼓勵與實質獎勵。", scholar: "skinner" }
    ]
  },
  {
    q: "Q8：你認為一間「理想的教室」應該長什麼樣子？",
    btn: "我已經裝潢好了，看看吧 >>",
    img: "images/q8.jpg",
    options: [
      { text: "乾淨、整潔、所有物品都符合學生身高，學生在安靜且專注的氛圍中各自進行自己選擇的工作。", scholar: "montessori" },
      { text: "充滿各種討論聲，牆上貼滿學生正在進行的專題海報，老師和學生像是平等的研究夥伴。", scholar: "stenhouse" },
      { text: "沒有固定的座位排列，窗戶打開就是大自然，最好能把教室搬到草地上或社區裡。 ", scholar: "rousseau" },
      { text: "充滿正向的班級公約與清楚的獎勵看板，學生清楚知道什麼行為會被鼓勵、什麼行為需要修正。", scholar: "skinner" }
    ]
  },
  {
    q: "Q9：學生做完一份學習單，但內容明顯錯誤百出，你會怎麼回饋？",
    btn: "深呼吸，我有對策了 >>",
    img: "images/q9.jpg",
    options: [
      { text: "先肯定他在找資料過程中的投入與努力，再引導他把這次的錯誤當成提升能力的機會。 ", scholar: "dweck" },
      { text: "不直接幫他改錯，而是設計幾個引導性的提問，和他對話討論，讓他自己發現邏輯上的漏洞。", scholar: "stenhouse" },
      { text: "引導他去使用具備「自我檢核表」的工具，讓他自己對照標準，找出錯誤的地方並修正。", scholar: "montessori" },
      { text: "安排他跟一位程度較好的同學坐在一起，讓兩人互相交流討論，藉由同儕的協助來改善。", scholar: "vygotsky" }
    ]
  },
  {
    q: "Q10：如果學校規定你要舉辦一場「學習成果展」，你會怎麼呈現？",
    btn: "最後一關，準備好華麗登場了 >>",
    img: "images/q10.jpg",
    options: [
      { text: "不只有靜態的考卷與海報，而是提供多元舞台，讓學生能用戲劇、手作、音樂或演講來展現自己的強項。", scholar: "gardner" },
      { text: "讓學生展示他們「從失敗到成功」的草稿與修正歷程，重點在於讓大家看見他們是如何突破瓶頸的。", scholar: "dweck" },
      { text: "帶著學生走出校門，在社區裡舉辦市集或環保宣導活動，讓學習成果真正服務於真實社會。", scholar: "dewey" },
      { text: "減少過多的華麗包裝與評比，讓孩子自然地分享他們這學期最感興趣、最純粹的發現。", scholar: "rousseau" }
    ]
  }
];

let currentIdx = 0;
let answers = [];
let scores = {};
let radarChartInstance = null;
let currentResultText = "";
let currentShareText = "";
let isSubmitted = false;
let currentSessionId = "";

function generateSessionId() {
  return "quiz-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
}

function resetScores() {
  scores = {
    rousseau: 0, dewey: 0, montessori: 0, skinner: 0,
    vygotsky: 0, gardner: 0, dweck: 0, stenhouse: 0
  };
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const item = QUESTIONS[currentIdx];
  const total = QUESTIONS.length;
  const pct = Math.round(((currentIdx + 1) / total) * 100);

  document.getElementById("progress-text").textContent = `第 ${currentIdx + 1} / ${total} 題`;
  document.getElementById("progress-percent").textContent = `${pct}%`;
  document.getElementById("progress-bar-fill").style.width = `${pct}%`;

  const imgWrap = document.getElementById("question-img-wrap");
  const imgEl = document.getElementById("question-img");
  imgWrap.style.display = "block";
  imgEl.src = item.img;

  document.getElementById("question-title").textContent = item.q;
  document.getElementById("reveal-btn").textContent = item.btn;

  document.getElementById("think-stage").classList.remove("hidden");
  document.getElementById("options-stage").classList.add("hidden");

  const listEl = document.getElementById("options-list");
  listEl.innerHTML = "";
  const labels = ["A", "B", "C", "D"];

  item.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${labels[i]}. ${opt.text}`;
    btn.addEventListener("click", () => selectOption(labels[i], opt.scholar));
    listEl.appendChild(btn);
  });
}

function selectOption(label, scholarKey) {
  answers.push(label);
  scores[scholarKey] = (scores[scholarKey] || 0) + 1;

  if (currentIdx < QUESTIONS.length - 1) {
    currentIdx++;
    renderQuestion();
  } else {
    showResult();
  }
}

function createScholarCard(key) {
  const s = SCHOLARS[key];
  const card = document.createElement("div");
  card.className = "scholar-card";

  const img = document.createElement("img");
  img.src = s.img;
  img.alt = `${s.name}－${s.title}`;
  img.onerror = () => {
    img.alt = `${s.name} 圖卡載入失敗（請確認 ${s.img} 是否存在）`;
  };

  const dl = document.createElement("a");
  dl.className = "download-btn";
  dl.href = s.img;
  dl.download = `教育魂測驗-${s.name}.jpg`;
  dl.textContent = `下載 ${s.name} 圖卡`;

  card.appendChild(img);
  card.appendChild(dl);
  return card;
}

function drawRadarChart() {
  const canvas = document.getElementById("radarChart");
  if (!canvas) return;

  if (typeof Chart === "undefined") {
    console.warn("Chart.js 尚未載入，略過雷達圖繪製");
    return;
  }

  const keys = Object.keys(SCHOLARS);
  const labels = keys.map((k) => SCHOLARS[k].name);
  const values = keys.map((k) => scores[k] || 0);
  const maxVal = Math.max(3, ...values);

  const ctx = canvas.getContext("2d");
  if (radarChartInstance) radarChartInstance.destroy();

  radarChartInstance = new Chart(ctx, {
    type: "radar",
    data: {
      labels,
      datasets: [{
        label: "教育流派分數",
        data: values,
        fill: true,
        backgroundColor: "rgba(45, 90, 67, 0.22)",
        borderColor: "#2d5a43",
        pointBackgroundColor: "#e07a5f",
        pointBorderColor: "#fff",
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          beginAtZero: true,
          max: maxVal,
          ticks: { stepSize: 1 }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function showResult() {
  showScreen("result-screen");

  const maxScore = Math.max(...Object.values(scores));
  const winners = Object.keys(scores).filter((k) => scores[k] === maxScore);
  const winnerNames = winners.map((k) => SCHOLARS[k].name).join("、");

  const headingEl = document.getElementById("result-heading");
  const subtitleEl = document.getElementById("result-subtitle");
  const imagesEl = document.getElementById("result-images");
  const tagsEl = document.getElementById("compromise-tags");
  const expandWrap = document.getElementById("compromise-expand-wrap");
  const panelEl = document.getElementById("compromise-scholars-panel");
  const toggleBtn = document.getElementById("toggle-scholars-btn");

  if (imagesEl) {
    imagesEl.innerHTML = "";
    imagesEl.className = "result-images";
  }
  if (tagsEl) {
    tagsEl.innerHTML = "";
    tagsEl.classList.add("hidden");
  }
  if (panelEl) {
    panelEl.innerHTML = "";
    panelEl.classList.add("hidden");
  }
  if (expandWrap) expandWrap.classList.add("hidden");
  if (toggleBtn) toggleBtn.textContent = "了解更多（查看你的同分學者圖卡）";

  if (winners.length === 1) {
    const s = SCHOLARS[winners[0]];
    if (headingEl) headingEl.textContent = `${s.name}｜${s.title}`;
    if (subtitleEl) subtitleEl.textContent = "你擁有非常鮮明的教育魂！往下滑可以看到 8 大流派雷達圖。";
    if (imagesEl) {
      imagesEl.classList.add("single");
      imagesEl.appendChild(createScholarCard(winners[0]));
    }
    currentResultText = s.name;
    currentShareText = `我的教育魂測驗結果是「${s.name}（${s.title}）」！快來測測你最像哪位教育學者！`;
  } else if (winners.length === 2) {
    if (headingEl) headingEl.textContent = `${winnerNames}（雙派融合）`;
    if (subtitleEl) subtitleEl.textContent = "你在兩位學者的分數並列最高，能同時兼具兩種教育視角！";
    if (imagesEl) {
      imagesEl.classList.add("double");
      winners.forEach((k) => imagesEl.appendChild(createScholarCard(k)));
    }
    currentResultText = winnerNames;
    currentShareText = `我的教育魂測驗結果是「${winnerNames}」雙派融合！快來測測你最像哪位教育學者！`;
  } else {
    if (headingEl) headingEl.textContent = "折衷派｜多才多藝的教育魔法師";
    if (subtitleEl) subtitleEl.textContent = `你有 ${winners.length} 位學者並列最高分！先看看你的雷達圖分布，再點下方按鈕展開他們的完整圖卡。`;
    if (tagsEl) {
      tagsEl.classList.remove("hidden");
      winners.forEach((k) => {
        const tag = document.createElement("span");
        tag.className = "scholar-tag";
        tag.textContent = `#${SCHOLARS[k].name}`;
        tagsEl.appendChild(tag);
      });
    }
    if (panelEl) {
      winners.forEach((k) => panelEl.appendChild(createScholarCard(k)));
    }
    if (expandWrap) expandWrap.classList.remove("hidden");
    currentResultText = `折衷派（${winnerNames}）`;
    currentShareText = `我的教育魂測驗結果是超稀有的「折衷派（${winnerNames}）」！快來測測你的雷達圖！`;
  }

  drawRadarChart();

  isSubmitted = false;
  const form = document.getElementById("feedback-form");
  if (form) form.reset();
  const submitBtn = document.getElementById("submit-feedback-btn");
  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = "送出紀錄與回饋";
  }
  const statusEl = document.getElementById("save-status");
  if (statusEl) statusEl.textContent = "";

  // 進到結果頁就先自動背景儲存一筆作答與分數
  sendToGoogleSheet(currentResultText, { name: "", email: "", feedback: "" }, true);
}

function sendToGoogleSheet(resultText, extra = {}, isAutoSave = false) {
  const statusEl = document.getElementById("save-status");
  if (!GOOGLE_SCRIPT_URL) {
    if (!isAutoSave && statusEl) statusEl.textContent = "尚未設定 Google Apps Script 網址，僅顯示本機結果。";
    return;
  }

  const payload = {
    sessionId: currentSessionId,
    timestamp: new Date().toLocaleString("zh-TW"),
    name: extra.name || "",
    email: extra.email || "",
    feedback: extra.feedback || "",
    answers,
    result: resultText,
    scores
  };

  console.log("【教育魂測驗】準備送出 payload：", payload, isAutoSave ? "(自動先存)" : "(補送回饋)");

  fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
    .then(() => {
      if (!isAutoSave) {
        isSubmitted = true;
        if (statusEl) statusEl.textContent = "已更新你的回饋與紀錄！";
        const btn = document.getElementById("submit-feedback-btn");
        if (btn) {
          btn.disabled = true;
          btn.textContent = "已送出";
        }
      }
    })
    .catch((err) => {
      console.error("【教育魂測驗】傳送失敗：", err);
      if (!isAutoSave && statusEl) statusEl.textContent = "傳送失敗，請稍後再試。";
    });
}

// 事件綁定
const bgmAudio = document.getElementById("bgm-audio");
const bgmBtn = document.getElementById("bgm-toggle-btn");
let bgmEnabled = false;

function updateBgmButton() {
  if (!bgmBtn) return;
  bgmBtn.textContent = bgmEnabled ? "🔊 音樂開" : "🔇 音樂關";
}

function startBgmIfNeeded() {
  if (!bgmAudio || bgmEnabled) return;
  bgmAudio.volume = 0.25; // 填答背景音樂建議壓低音量，不搶戲
  bgmAudio.play().then(() => {
    bgmEnabled = true;
    updateBgmButton();
  }).catch(() => {
    // 若裝置或瀏覽器阻擋，維持靜音狀態不報錯
  });
}

bgmBtn?.addEventListener("click", () => {
  if (!bgmAudio) return;
  if (bgmEnabled) {
    bgmAudio.pause();
    bgmEnabled = false;
    updateBgmButton();
  } else {
    bgmAudio.volume = 0.25;
    bgmAudio.play().then(() => {
      bgmEnabled = true;
      updateBgmButton();
    }).catch(() => {});
  }
});
document.getElementById("start-btn")?.addEventListener("click", () => {
  startBgmIfNeeded();
  currentIdx = 0;
  answers = [];
  currentSessionId = generateSessionId(); // 每一輪測驗產生唯一 ID
  resetScores();
  showScreen("quiz-screen");
  renderQuestion();
});

document.getElementById("reveal-btn")?.addEventListener("click", () => {
  const imgWrap = document.getElementById("question-img-wrap");
  if (imgWrap) imgWrap.style.display = "none";
  document.getElementById("think-stage")?.classList.add("hidden");
  document.getElementById("options-stage")?.classList.remove("hidden");
});

document.getElementById("toggle-scholars-btn")?.addEventListener("click", () => {
  const panel = document.getElementById("compromise-scholars-panel");
  const btn = document.getElementById("toggle-scholars-btn");
  if (!panel || !btn) return;
  const isHidden = panel.classList.toggle("hidden");
  btn.textContent = isHidden ? "了解更多（查看你的同分學者圖卡）" : "收合學者圖卡";
});

document.getElementById("retry-btn")?.addEventListener("click", () => {
  showScreen("cover-screen");
});

document.getElementById("feedback-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (isSubmitted) return;

  const name = document.getElementById("user-name")?.value.trim() || "";
  const email = document.getElementById("user-email")?.value.trim() || "";
  const feedback = document.getElementById("user-feedback")?.value.trim() || "";

  sendToGoogleSheet(currentResultText, { name, email, feedback });
});

// 分享彈窗
const shareModal = document.getElementById("share-modal");
let qrGenerated = false;

document.getElementById("open-share-btn")?.addEventListener("click", () => {
  if (!shareModal) return;
  const previewEl = document.getElementById("share-preview-text");
  if (previewEl) previewEl.textContent = currentShareText;
  const copyStatusEl = document.getElementById("copy-status");
  if (copyStatusEl) copyStatusEl.textContent = "";

  const encodedUrl = encodeURIComponent(SHARE_URL);
  const encodedText = encodeURIComponent(`${currentShareText}\n${SHARE_URL}`);

  const fbLink = document.getElementById("share-fb-link");
  const lineLink = document.getElementById("share-line-link");
  const threadsLink = document.getElementById("share-threads-link");
  if (fbLink) fbLink.href = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  if (lineLink) lineLink.href = `https://social-plugins.line.me/lineit/share?url=${encodedUrl}`;
  if (threadsLink) threadsLink.href = `https://www.threads.net/intent/post?text=${encodedText}`;

  const nativeBtn = document.getElementById("native-share-btn");
  if (nativeBtn) {
    nativeBtn.classList.toggle("hidden", !navigator.share);
  }

  const qrContainer = document.getElementById("share-qrcode");
  if (!qrGenerated && qrContainer && typeof QRCode !== "undefined") {
    new QRCode(qrContainer, {
      text: SHARE_URL,
      width: 150,
      height: 150
    });
    qrGenerated = true;
  }

  shareModal.classList.remove("hidden");
});

document.getElementById("copy-link-btn")?.addEventListener("click", () => {
  const statusEl = document.getElementById("copy-status");
  navigator.clipboard.writeText(`${currentShareText}\n${SHARE_URL}`)
    .then(() => {
      if (statusEl) statusEl.textContent = "已複製結果與測驗連結！";
    })
    .catch(() => {
      if (statusEl) statusEl.textContent = "複製失敗，請手動複製網址。";
    });
});

document.getElementById("native-share-btn")?.addEventListener("click", () => {
  if (navigator.share) {
    navigator.share({
      title: "教育魂測驗",
      text: currentShareText,
      url: SHARE_URL
    }).catch(() => {});
  }
});

document.getElementById("close-share-btn")?.addEventListener("click", () => shareModal?.classList.add("hidden"));
document.getElementById("share-backdrop")?.addEventListener("click", () => shareModal?.classList.add("hidden"));

// 隱私權彈窗
const privacyModal = document.getElementById("privacy-modal");
document.getElementById("open-privacy-btn")?.addEventListener("click", () => privacyModal?.classList.remove("hidden"));
document.getElementById("result-privacy-btn")?.addEventListener("click", () => privacyModal?.classList.remove("hidden"));
document.getElementById("close-privacy-btn")?.addEventListener("click", () => privacyModal?.classList.add("hidden"));
document.getElementById("modal-backdrop")?.addEventListener("click", () => privacyModal?.classList.add("hidden"));
