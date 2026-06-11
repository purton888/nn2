const DAY = 24 * 60 * 60 * 1000;
const STORE_KEY = "n2-grammar-progress-v1";

const GRAMMAR = [
  {
    id: "wake-da",
    pattern: "わけだ",
    meaning: "表示根据事实自然得出的结论：怪不得、也就是说。",
    example: "彼は十年日本に住んでいる。日本語が上手なわけだ。",
    question: "彼は毎日三時間練習している。上達する（　）。",
    choices: ["わけだ", "ものか", "にすぎない", "どころではない"],
    answer: "わけだ",
    explanation: "前句说明原因，后句是自然结论，用「わけだ」。"
  },
  {
    id: "wake-dewa-nai",
    pattern: "わけではない",
    meaning: "部分否定：并不是说、并非一定。",
    example: "嫌いなわけではないが、今日は食べたくない。",
    question: "忙しいが、手伝えない（　）。少しなら大丈夫だ。",
    choices: ["わけではない", "わけだ", "ものだ", "ばかりだ"],
    answer: "わけではない",
    explanation: "后面说可以帮一点，前面应是否定“并非不能帮”。"
  },
  {
    id: "wake-niwa-ikanai",
    pattern: "わけにはいかない",
    meaning: "由于责任、常识或立场而不能那样做。",
    example: "約束した以上、行かないわけにはいかない。",
    question: "大事な会議なので、熱があっても休む（　）。",
    choices: ["わけにはいかない", "ことはない", "に限る", "にすぎない"],
    answer: "わけにはいかない",
    explanation: "因会议重要，不能休息，用「わけにはいかない」。"
  },
  {
    id: "kanenai",
    pattern: "かねない",
    meaning: "表示有可能导致不好的结果：很可能、恐怕会。",
    example: "このままでは事故が起こりかねない。",
    question: "そんな言い方をすると、相手を怒らせ（　）。",
    choices: ["かねない", "きれない", "がたい", "ずにはいられない"],
    answer: "かねない",
    explanation: "后果不佳且有发生可能，用「かねない」。"
  },
  {
    id: "kaneru",
    pattern: "かねる",
    meaning: "表示心理或立场上难以做到：难以、不能。",
    example: "そのご依頼にはお答えしかねます。",
    question: "個人情報なので、お教え（　）。",
    choices: ["しかねます", "かねません", "ぬきます", "あげます"],
    answer: "しかねます",
    explanation: "礼貌表达“难以告知”，用「しかねます」。"
  },
  {
    id: "gatai",
    pattern: "がたい",
    meaning: "表示主观上难以做到：难以、很难。",
    example: "彼の行動は理解しがたい。",
    question: "十年の友情は忘れ（　）。",
    choices: ["がたい", "かねない", "っぽい", "気味だ"],
    answer: "がたい",
    explanation: "表达“难以忘记”的主观感受，用「がたい」。"
  },
  {
    id: "nuku",
    pattern: "ぬく",
    meaning: "把某事坚持做到最后：彻底、一直做到完。",
    example: "最後まで走りぬいた。",
    question: "困難に負けず、計画をやり（　）。",
    choices: ["ぬいた", "かけた", "がちだ", "気味だ"],
    answer: "ぬいた",
    explanation: "强调坚持完成，用「動詞ます形＋ぬく」。"
  },
  {
    id: "kiri",
    pattern: "きり",
    meaning: "表示仅此、之后再也没有变化。",
    example: "彼とは去年会ったきり、連絡していない。",
    question: "一度メールが来た（　）、返事がない。",
    choices: ["きり", "ほど", "さえ", "ばかり"],
    answer: "きり",
    explanation: "一次之后没有后续，用「きり」。"
  },
  {
    id: "sae",
    pattern: "さえ",
    meaning: "举出极端例子：连、甚至；也可表示只要。",
    example: "名前さえ書けば提出できる。",
    question: "忙しくて昼ご飯（　）食べられなかった。",
    choices: ["さえ", "こそ", "ほど", "までに"],
    answer: "さえ",
    explanation: "连午饭都没吃，举极端例，用「さえ」。"
  },
  {
    id: "koso",
    pattern: "こそ",
    meaning: "强调正是某人、某事、某时。",
    example: "今度こそ合格したい。",
    question: "失敗した今（　）、本気で学ぶべきだ。",
    choices: ["こそ", "さえ", "まで", "ばかり"],
    answer: "こそ",
    explanation: "强调“正因为现在”，用「こそ」。"
  },
  {
    id: "ue-de",
    pattern: "上で",
    meaning: "在……之后；在……方面、范围内。",
    example: "内容を確認した上で、署名してください。",
    question: "資料を読んだ（　）、質問してください。",
    choices: ["上で", "一方で", "最中に", "たびに"],
    answer: "上で",
    explanation: "先读资料，再提问，用「た上で」。"
  },
  {
    id: "ue-ni",
    pattern: "上に",
    meaning: "不但……而且，追加同方向评价。",
    example: "この部屋は広い上に、駅にも近い。",
    question: "この店は安い（　）、味もいい。",
    choices: ["上に", "ものの", "かわりに", "反面"],
    answer: "上に",
    explanation: "便宜和好吃同为优点，用「上に」。"
  },
  {
    id: "mono-no",
    pattern: "ものの",
    meaning: "虽然……但是，承认前项后转折。",
    example: "買ったものの、まだ使っていない。",
    question: "説明は聞いた（　）、まだよく分からない。",
    choices: ["ものの", "上に", "につれ", "に従って"],
    answer: "ものの",
    explanation: "听了说明但仍不懂，前后转折用「ものの」。"
  },
  {
    id: "ichiou",
    pattern: "一方だ",
    meaning: "表示某趋势不断朝一个方向发展。",
    example: "物価は上がる一方だ。",
    question: "仕事は増える（　）で、休む時間がない。",
    choices: ["一方", "最中", "ついで", "次第"],
    answer: "一方",
    explanation: "工作持续增加，用「一方だ」。"
  },
  {
    id: "tabi-ni",
    pattern: "たびに",
    meaning: "每当……就……。",
    example: "この曲を聞くたびに、学生時代を思い出す。",
    question: "写真を見る（　）、旅行を思い出す。",
    choices: ["たびに", "上で", "末に", "ことに"],
    answer: "たびに",
    explanation: "每次看照片都会想起旅行，用「たびに」。"
  },
  {
    id: "tsuide-ni",
    pattern: "ついでに",
    meaning: "顺便做某事。",
    example: "買い物のついでに、郵便局へ行った。",
    question: "駅へ行く（　）、本屋にも寄った。",
    choices: ["ついでに", "かわりに", "最中に", "わりに"],
    answer: "ついでに",
    explanation: "去车站时顺便去书店，用「ついでに」。"
  },
  {
    id: "saichuu-ni",
    pattern: "最中に",
    meaning: "正在……的时候，常带被打断语感。",
    example: "会議の最中に電話が鳴った。",
    question: "食事の（　）、友達が訪ねてきた。",
    choices: ["最中に", "上で", "末に", "たびに"],
    answer: "最中に",
    explanation: "正在吃饭时有人来，用「最中に」。"
  },
  {
    id: "sue-ni",
    pattern: "末に",
    meaning: "经过一段过程后终于得到结果。",
    example: "何度も話し合った末に、結論を出した。",
    question: "長く考えた（　）、留学を決めた。",
    choices: ["末に", "最中に", "たびに", "ついでに"],
    answer: "末に",
    explanation: "长时间思考后的结果，用「末に」。"
  },
  {
    id: "shidai",
    pattern: "次第",
    meaning: "一……就立刻……；也可表示取决于。",
    example: "準備ができ次第、出発します。",
    question: "結果が分かり（　）、すぐ連絡します。",
    choices: ["次第", "一方", "最中", "きり"],
    answer: "次第",
    explanation: "结果一出来马上联系，用「ます形＋次第」。"
  },
  {
    id: "ni-tsurete",
    pattern: "につれて",
    meaning: "随着前项变化，后项也自然变化。",
    example: "年を取るにつれて、体力が落ちる。",
    question: "練習する（　）、少しずつ速く読めるようになった。",
    choices: ["につれて", "に限って", "に対して", "にすぎず"],
    answer: "につれて",
    explanation: "练习增加，阅读速度也变化，用「につれて」。"
  },
  {
    id: "ni-shitagatte",
    pattern: "に従って",
    meaning: "随着；按照规则、指示。",
    example: "説明書に従って組み立てる。",
    question: "気温が上がる（　）、花が咲き始めた。",
    choices: ["に従って", "に反して", "に限って", "を問わず"],
    answer: "に従って",
    explanation: "前后一起变化，用「に従って」。"
  },
  {
    id: "ni-tai-shite",
    pattern: "に対して",
    meaning: "对……；与……相对。",
    example: "質問に対して丁寧に答える。",
    question: "先生は学生（　）厳しいが、親切だ。",
    choices: ["に対して", "によって", "に沿って", "に限って"],
    answer: "に対して",
    explanation: "表示对象“对学生”，用「に対して」。"
  },
  {
    id: "ni-yotte",
    pattern: "によって",
    meaning: "根据、由于、通过、被动句动作主体。",
    example: "国によって習慣が違う。",
    question: "天気（　）、試合を中止することがある。",
    choices: ["によって", "に対して", "に沿って", "に反して"],
    answer: "によって",
    explanation: "是否中止取决于天气，用「によって」。"
  },
  {
    id: "ni-kagitte",
    pattern: "に限って",
    meaning: "偏偏在某种特别情况下；唯独。",
    example: "急いでいる日に限って、電車が遅れる。",
    question: "試験の日（　）、寝坊してしまった。",
    choices: ["に限って", "に対して", "につれて", "を問わず"],
    answer: "に限って",
    explanation: "偏偏考试当天睡过头，用「に限って」。"
  },
  {
    id: "wo-to-wazu",
    pattern: "を問わず",
    meaning: "不问、不论……都。",
    example: "年齢を問わず参加できる。",
    question: "経験の有無（　）、応募できます。",
    choices: ["を問わず", "に限って", "に反して", "に沿って"],
    answer: "を問わず",
    explanation: "不论有没有经验都可报名，用「を問わず」。"
  },
  {
    id: "ni-sug-inai",
    pattern: "にすぎない",
    meaning: "只不过、仅仅是。",
    example: "これは一つの例にすぎない。",
    question: "彼の話はうわさ（　）。まだ確認されていない。",
    choices: ["にすぎない", "に限らない", "に違いない", "にほかならない"],
    answer: "にすぎない",
    explanation: "只是传闻，强调程度低，用「にすぎない」。"
  },
  {
    id: "ni-chigai-nai",
    pattern: "に違いない",
    meaning: "说话人确信：一定、肯定。",
    example: "あの表情なら、彼は知っているに違いない。",
    question: "電気がついている。誰かが中にいる（　）。",
    choices: ["に違いない", "にすぎない", "とは限らない", "わけではない"],
    answer: "に違いない",
    explanation: "根据灯亮推断一定有人，用「に違いない」。"
  },
  {
    id: "to-wa-kagiranai",
    pattern: "とは限らない",
    meaning: "未必、不一定。",
    example: "高いものが必ず良いとは限らない。",
    question: "有名だからといって、おいしい（　）。",
    choices: ["とは限らない", "に違いない", "にほかならない", "きりだ"],
    answer: "とは限らない",
    explanation: "有名不一定好吃，用「とは限らない」。"
  },
  {
    id: "ni-hoka-naranai",
    pattern: "にほかならない",
    meaning: "正是、无非是，用于强调判断。",
    example: "成功は努力の結果にほかならない。",
    question: "今回の失敗は準備不足（　）。",
    choices: ["にほかならない", "にすぎない", "とは限らない", "かねない"],
    answer: "にほかならない",
    explanation: "强调失败正是准备不足造成，用「にほかならない」。"
  },
  {
    id: "dake-atte",
    pattern: "だけあって",
    meaning: "不愧是、正因为……所以。",
    example: "専門家だけあって、説明が分かりやすい。",
    question: "人気店（　）、開店前から行列ができている。",
    choices: ["だけあって", "だけに", "だけでなく", "だけしか"],
    answer: "だけあって",
    explanation: "因为是人气店所以排队，带“不愧是”语感。"
  },
  {
    id: "dake-ni",
    pattern: "だけに",
    meaning: "正因为……更加……，常用于好坏评价。",
    example: "期待していただけに、残念だった。",
    question: "苦労した（　）、合格した時はうれしかった。",
    choices: ["だけに", "だけあって", "にすぎず", "ものの"],
    answer: "だけに",
    explanation: "正因为辛苦，所以通过时更开心，用「だけに」。"
  },
  {
    id: "kara-to-itte",
    pattern: "からといって",
    meaning: "虽说……也不能因此就……。",
    example: "安いからといって、買いすぎてはいけない。",
    question: "初心者だから（　）、許されるわけではない。",
    choices: ["といって", "にしても", "としても", "ばかりに"],
    answer: "といって",
    explanation: "固定搭配「からといって」，表示不能仅凭前项下结论。"
  },
  {
    id: "ni-shite-mo",
    pattern: "にしても",
    meaning: "即使……也；就算……也。",
    example: "忙しいにしても、連絡ぐらいできるはずだ。",
    question: "冗談（　）、言いすぎだ。",
    choices: ["にしても", "に限って", "に反して", "につれて"],
    answer: "にしても",
    explanation: "即使是玩笑也过分，用「にしても」。"
  },
  {
    id: "bakarini",
    pattern: "ばかりに",
    meaning: "仅仅因为……导致坏结果。",
    example: "一言多かったばかりに、相手を怒らせた。",
    question: "確認しなかった（　）、大きなミスになった。",
    choices: ["ばかりに", "だけあって", "上に", "ことに"],
    answer: "ばかりに",
    explanation: "因为没确认导致坏结果，用「ばかりに」。"
  },
  {
    id: "zuniwa-irarenai",
    pattern: "ずにはいられない",
    meaning: "忍不住、不由得做某事。",
    example: "その話を聞いて笑わずにはいられなかった。",
    question: "感動的な映画で、泣か（　）。",
    choices: ["ずにはいられなかった", "ないではすまなかった", "ずにおいた", "ないことはなかった"],
    answer: "ずにはいられなかった",
    explanation: "忍不住哭，用「ずにはいられない」。"
  },
  {
    id: "nai-dewa-sumanai",
    pattern: "ないではすまない",
    meaning: "不做不行，因责任、情况必须做。",
    example: "迷惑をかけたのだから、謝らないではすまない。",
    question: "資料をなくしたなら、報告し（　）。",
    choices: ["ないではすまない", "ずにはいられない", "かねない", "がたい"],
    answer: "ないではすまない",
    explanation: "资料丢失必须报告，用「ないではすまない」。"
  },
  {
    id: "gachi",
    pattern: "がち",
    meaning: "容易、常常出现某种不好倾向。",
    example: "忙しいと食事が不規則になりがちだ。",
    question: "雨の日はバスが遅れ（　）だ。",
    choices: ["がち", "っぽい", "気味", "だらけ"],
    answer: "がち",
    explanation: "经常容易晚点，用「がち」。"
  },
  {
    id: "gimi",
    pattern: "気味",
    meaning: "稍微有某种倾向或状态。",
    example: "今日は少し風邪気味だ。",
    question: "最近、疲れ（　）で集中できない。",
    choices: ["気味", "だらけ", "がち", "っぽい"],
    answer: "気味",
    explanation: "稍微疲劳的状态，用「気味」。"
  },
  {
    id: "ppoi",
    pattern: "っぽい",
    meaning: "带有某种感觉或倾向，常用于口语。",
    example: "この服は子どもっぽい。",
    question: "彼は飽き（　）性格だ。",
    choices: ["っぽい", "気味", "だらけ", "がち"],
    answer: "っぽい",
    explanation: "容易厌倦的性格倾向，用「飽きっぽい」。"
  },
  {
    id: "darake",
    pattern: "だらけ",
    meaning: "满是，多用于不好的东西。",
    example: "答案は間違いだらけだった。",
    question: "子どもは泥（　）になって帰ってきた。",
    choices: ["だらけ", "ぎみ", "っぽい", "がち"],
    answer: "だらけ",
    explanation: "满身是泥，用「だらけ」。"
  }
];

const state = loadState();
let mode = "mix";
let current = null;
let answered = false;
let selectedChoice = "";
let selectedCorrect = false;

const els = {
  title: document.querySelector("#screenTitle"),
  card: document.querySelector("#card"),
  next: document.querySelector("#nextButton"),
  tabs: [...document.querySelectorAll(".tab")],
  reset: document.querySelector("#resetButton"),
  due: document.querySelector("#dueCount"),
  fresh: document.querySelector("#newCount"),
  mastered: document.querySelector("#masteredCount"),
  wrong: document.querySelector("#wrongCount"),
  progressCircle: document.querySelector("#progressCircle"),
  progressPercent: document.querySelector("#progressPercent"),
  progressText: document.querySelector("#progressText"),
  emptyTemplate: document.querySelector("#emptyTemplate")
};

function todayStart() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && saved.items) return saved;
  } catch {
    localStorage.removeItem(STORE_KEY);
  }
  return {
    createdAt: Date.now(),
    items: Object.fromEntries(
      GRAMMAR.map((item) => [
        item.id,
        {
          repetitions: 0,
          interval: 0,
          ease: 2.5,
          due: 0,
          history: [],
          wrongQueue: 0,
          seen: false
        }
      ])
    )
  };
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function progressFor(id) {
  if (!state.items[id]) {
    state.items[id] = {
      repetitions: 0,
      interval: 0,
      ease: 2.5,
      due: 0,
      history: [],
      wrongQueue: 0,
      seen: false
    };
  }
  return state.items[id];
}

function isMastered(progress) {
  const last = progress.history.slice(-3);
  return last.length === 3 && last.every(Boolean);
}

function isDue(progress) {
  return progress.seen && progress.due <= Date.now();
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function choicesForMeaning(item) {
  const wrong = shuffle(GRAMMAR.filter((entry) => entry.id !== item.id))
    .slice(0, 3)
    .map((entry) => entry.meaning);
  return shuffle([item.meaning, ...wrong]);
}

function quizFor(item) {
  const progress = progressFor(item.id);
  return {
    kind: !progress.seen || mode === "learn" ? "学习" : progress.wrongQueue > 0 ? "错题强化" : "复习",
    prompt: "请选择这个语法的意思",
    choices: choicesForMeaning(item),
    answer: item.meaning,
    example: item.example,
    explanation: item.explanation
  };
}

function weightedPick(pool) {
  const weighted = [];
  pool.forEach((item) => {
    const progress = progressFor(item.id);
    let weight = 1;
    if (!progress.seen) weight += 2;
    if (isDue(progress)) weight += 3;
    if (progress.wrongQueue > 0) weight += 5 + progress.wrongQueue;
    if (!isMastered(progress) && progress.seen) weight += 2;
    for (let i = 0; i < weight; i += 1) weighted.push(item);
  });
  return weighted[Math.floor(Math.random() * weighted.length)];
}

function getPool() {
  const now = Date.now();
  if (mode === "learn") return GRAMMAR.filter((item) => !progressFor(item.id).seen);
  if (mode === "review") return GRAMMAR.filter((item) => progressFor(item.id).seen && progressFor(item.id).due <= now);
  if (mode === "wrong") return GRAMMAR.filter((item) => progressFor(item.id).wrongQueue > 0);

  const due = GRAMMAR.filter((item) => isDue(progressFor(item.id)));
  const fresh = GRAMMAR.filter((item) => !progressFor(item.id).seen);
  const wrong = GRAMMAR.filter((item) => progressFor(item.id).wrongQueue > 0);
  return [...new Map(shuffle([...wrong, ...due, ...fresh]).map((item) => [item.id, item])).values()];
}

function nextCard() {
  const pool = getPool();
  current = pool.length ? weightedPick(pool) : null;
  answered = false;
  selectedChoice = "";
  selectedCorrect = false;
  render();
}

function renderStats() {
  const progress = GRAMMAR.map((item) => progressFor(item.id));
  const learned = progress.filter((item) => item.seen).length;
  const percent = Math.round((learned / GRAMMAR.length) * 100);
  els.due.textContent = progress.filter(isDue).length;
  els.fresh.textContent = progress.filter((item) => !item.seen).length;
  els.mastered.textContent = progress.filter(isMastered).length;
  els.wrong.textContent = progress.filter((item) => item.wrongQueue > 0).length;
  els.progressCircle.style.setProperty("--progress", `${percent}%`);
  els.progressPercent.innerHTML = `${learned}<small>条</small>`;
  els.progressText.textContent = `题库 ${GRAMMAR.length} 条，已掌握 ${progress.filter(isMastered).length} 条`;
}

function render() {
  renderStats();
  els.title.textContent = {
    mix: "今日突击",
    learn: "学习新语法",
    review: "到期复习",
    wrong: "错题强化"
  }[mode];

  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.mode === mode));
  els.next.classList.toggle("hidden", !current || !answered);

  if (!current) {
    els.card.replaceChildren(els.emptyTemplate.content.cloneNode(true));
    return;
  }

  els.card.className = `study-card ${answered ? "revealed" : ""}`;
  renderQuizCard();
}

function renderQuizCard() {
  const progress = progressFor(current.id);
  const quiz = quizFor(current);
  const choices = quiz.choices
    .map((choice) => {
      const classes = ["choice"];
      if (answered && choice === quiz.answer) classes.push("correct");
      if (answered && choice === selectedChoice && !selectedCorrect) classes.push("wrong");
      return `<button class="${classes.join(" ")}" type="button" data-choice="${escapeAttr(choice)}" ${answered ? "disabled" : ""}>${choice}</button>`;
    })
    .join("");
  const status = isMastered(progress) ? "已掌握" : progress.wrongQueue ? "强化中" : progress.seen ? "未掌握" : "新内容";

  els.card.innerHTML = `
    <div>
      <div class="card-kicker">
        <span>${quiz.kind}</span>
        <span class="pill">${current.pattern}</span>
      </div>
      <h2 class="grammar">${current.pattern}</h2>
      <p class="question">${quiz.prompt}</p>
      <div class="choices">${choices}</div>
    </div>
    <div class="answer-box">
      <p><strong>${selectedCorrect ? "正确" : "错误"}：</strong>${selectedCorrect ? "已归入正确记录" : "已归入错题强化"}</p>
      <p><strong>答案：</strong>${quiz.answer}</p>
      <p><strong>例句：</strong>${quiz.example}</p>
      <p><strong>讲解：</strong>${quiz.explanation}</p>
      <p><strong>状态：</strong>${status}</p>
    </div>
  `;
}

function escapeAttr(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function grade(correct) {
  if (!current) return;
  const progress = progressFor(current.id);
  progress.seen = true;
  progress.history.push(Boolean(correct));
  progress.history = progress.history.slice(-8);

  if (correct) {
    progress.wrongQueue = Math.max(0, progress.wrongQueue - 1);
    applySm2(progress, 5);
  } else {
    progress.wrongQueue = Math.min(6, progress.wrongQueue + 2);
    applySm2(progress, 2);
  }

  saveState();
  render();
}

function handleChoice(choice) {
  if (!current || answered) return;
  const quiz = quizFor(current);
  selectedChoice = choice;
  selectedCorrect = choice === quiz.answer;
  answered = true;
  grade(selectedCorrect);
}

function applySm2(progress, quality) {
  if (quality < 3) {
    progress.repetitions = 0;
    progress.interval = 1;
    progress.ease = Math.max(1.3, progress.ease - 0.2);
    progress.due = Date.now() + 20 * 60 * 1000;
    return;
  }

  progress.repetitions += 1;
  if (progress.repetitions === 1) progress.interval = 1;
  else if (progress.repetitions === 2) progress.interval = 3;
  else progress.interval = Math.round(progress.interval * progress.ease);

  const delta = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
  progress.ease = Math.max(1.3, progress.ease + delta);
  progress.due = todayStart() + progress.interval * DAY;
}

els.card.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-choice]");
  if (!button) return;
  handleChoice(button.dataset.choice);
});

els.next.addEventListener("click", () => {
  nextCard();
});

els.tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    mode = tab.dataset.mode;
    nextCard();
  });
});

els.reset.addEventListener("click", () => {
  const ok = confirm("确定清空本机学习记录吗？语法库不会删除。");
  if (!ok) return;
  localStorage.removeItem(STORE_KEY);
  Object.assign(state, loadState());
  nextCard();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

nextCard();
