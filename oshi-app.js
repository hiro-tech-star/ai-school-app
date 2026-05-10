const TEACHERS = [
  {
    id: "goku",
    name: "孫悟空",
    role: "まっすぐな応援役",
    mood: "明るい・強くなるのが好き",
    short: "今日ここに来たの、すげえ一歩だぞ。",
    color: "#2f8fff",
    soft: "#eaf4ff",
    ring: "rgba(47, 143, 255, .22)",
    face: "悟",
    tags: ["元気", "修行", "小さな一歩"],
    opener:
      "よく来たな。今日はここを開いただけでも、ちゃんと前に進んでるぞ。いきなり頑張らなくていい。まず話すところから始めようぜ。",
    examples: [
      "今日の体力、0から100ならどれくらい残ってる？",
      "修行って言っても、今日は1分だけで十分だぞ。",
    ],
  },
  {
    id: "luffy",
    name: "ルフィー",
    role: "自由な友だち",
    mood: "前向き・仲間思い",
    short: "無理しなくていい。まず一緒にいよう。",
    color: "#1676e8",
    soft: "#edf7ff",
    ring: "rgba(22, 118, 232, .2)",
    face: "ル",
    tags: ["自由", "仲間", "雑談"],
    opener:
      "来たな。今日は何かできても、できなくてもいいぞ。ここでは急がなくていい。まず、おまえの話を聞かせてくれ。",
    examples: [
      "今、誰かにわかってほしいことってある？",
      "今日は勉強より、気持ちを軽くする作戦でもいいぞ。",
    ],
  },
  {
    id: "gon",
    name: "ゴン",
    role: "素直な聞き役",
    mood: "やさしい・まっすぐ",
    short: "小さな気持ちも、ちゃんと聞くよ。",
    color: "#4b83d1",
    soft: "#f0f6ff",
    ring: "rgba(75, 131, 209, .18)",
    face: "ゴ",
    tags: ["素直", "好奇心", "ゆっくり"],
    opener:
      "来てくれてありがとう。言葉にならなくても大丈夫だよ。今の気持ちを、少しずつ一緒に見つけていこう。",
    examples: [
      "今の気持ちは、重い、ぼんやり、ざわざわ、どれに近い？",
      "話せる分だけで大丈夫。短い言葉でもちゃんと伝わるよ。",
    ],
  },
  {
    id: "tanjiro",
    name: "たんじろう",
    role: "やさしい伴走者",
    mood: "落ち着き・家族思い",
    short: "つらさを否定しないで、一緒に整える。",
    color: "#65a9ff",
    soft: "#eef7ff",
    ring: "rgba(101, 169, 255, .2)",
    face: "炭",
    tags: ["安心", "呼吸", "やさしさ"],
    opener:
      "来てくれてありがとう。つらい日でも、ここまで来られたことは大切な一歩だよ。まず呼吸を整えて、ゆっくり話そう。",
    examples: [
      "今日はどんなことが胸に残ってる？",
      "息をひとつ整えてから、できそうなことを一緒に選ぼう。",
    ],
  },
];

const QUICK_REPLIES = [
  "今日は何もできてない気がする",
  "学校のことを考えるとしんどい",
  "数学のわからない所を聞きたい",
  "英語を少しだけ一緒にやりたい",
  "テスト勉強の作戦を立てたい",
  "ただ雑談したい",
];

const state = {
  screen: "setup",
  selectedId: "goku",
  burstId: "goku",
  nickname: "",
  expression: "smile",
  energy: "ふつう",
  voiceEnabled: true,
  voiceStatus: "",
  endReportOpen: false,
  guardianPreviewSent: false,
  sessionStartedAt: null,
  sessionEndedAt: null,
  thinking: false,
  speaking: false,
  messages: [],
};

const root = document.getElementById("root");

render();
window.setTimeout(() => {
  state.burstId = "";
  render();
}, 520);

function render() {
  const teacher = currentTeacher();

  root.innerHTML = `
    <div class="app-shell">
      <div class="soft-background" aria-hidden="true">
        <span class="light-wash wash-one"></span>
        <span class="light-wash wash-two"></span>
        <span class="light-wash wash-three"></span>
      </div>
      <main class="workspace" aria-label="推しAIティーチャー">
        ${
          state.screen === "setup"
            ? renderSetup(teacher)
            : `${renderHero(teacher)}
              <section class="app-grid">
                ${renderTeacherSelector()}
                ${renderChatPanel(teacher)}
                ${renderCarePanel(teacher)}
              </section>`
        }
        ${state.endReportOpen ? renderEndReport(teacher) : ""}
      </main>
    </div>
  `;

  bindEvents();
  scrollChat();
}

function renderSetup(teacher) {
  return `
    <section class="setup-screen">
      <div class="setup-copy">
        <p class="kicker">First setup</p>
        <h1>最初に、今日の推しと顔を選ぼう。</h1>
        <p>
          ここは勉強を始める前の待合室です。話しやすい相手、表情、呼ばれ方を選んでからチャットに入れます。
        </p>
      </div>

      <div class="panel setup-board">
        <div class="setup-preview" style="--teacher:${teacher.color};--teacher-soft:${teacher.soft};--teacher-ring:${teacher.ring}">
          ${renderAvatar(teacher, "active setup-avatar")}
          <div>
            <p class="kicker">Selected</p>
            <h2>${teacher.name}</h2>
            <p>${teacher.mood}</p>
          </div>
        </div>

        <div class="setup-characters">
          ${TEACHERS.map((item) => `
            <button
              class="setup-choice ${item.id === state.selectedId ? "active" : ""}"
              data-setup-teacher="${item.id}"
              style="--teacher:${item.color};--teacher-soft:${item.soft};--teacher-ring:${item.ring}"
            >
              ${renderAvatar(item, `choice-avatar ${item.id === state.selectedId ? "active" : ""}`)}
              <span>
                <strong>${item.name}</strong>
                <small>${item.role}</small>
              </span>
            </button>
          `).join("")}
        </div>

        <div class="face-settings">
          <label class="setup-field">
            <span>呼ばれたい名前</span>
            <input id="nickname-input" value="${escapeAttr(state.nickname)}" placeholder="例：ゆう、〇〇さん、入力なしでもOK" />
          </label>

          <div class="setup-field">
            <span>今日の顔</span>
            <div class="expression-row">
              ${[
                ["smile", "にこ"],
                ["calm", "おだやか"],
                ["fire", "熱血"],
                ["sleepy", "ねむい"],
              ].map(([id, label]) => `
                <button class="expression-button ${state.expression === id ? "active" : ""}" data-expression="${id}">
                  ${label}
                </button>
              `).join("")}
            </div>
          </div>

          <label class="setup-field">
            <span>今日のテンション</span>
            <select id="energy-select">
              ${["低め", "ふつう", "高め"].map((item) => `
                <option value="${item}" ${state.energy === item ? "selected" : ""}>${item}</option>
              `).join("")}
            </select>
          </label>

          <label class="setup-field voice-toggle-field">
            <span>声で話す</span>
            <button class="voice-toggle ${state.voiceEnabled ? "active" : ""}" id="voice-toggle" type="button">
              ${state.voiceEnabled ? "ON" : "OFF"}
            </button>
            <button class="voice-test-button" id="voice-test" type="button">音声テスト</button>
          </label>
        </div>

        <button class="start-button" id="start-experience">この推しで話しはじめる</button>
      </div>
    </section>
  `;
}

function renderHero(teacher) {
  return `
    <header class="hero">
      <div class="hero-copy">
        <p class="kicker">Oshi AI Teacher</p>
        <h1>安心して会話できる、きみだけの小さな居場所。</h1>
        <p>
          勉強を始める前に、まず気持ちを置ける場所へ。推しAIが、今日の
          しんどさも小さな前進もそのまま受け止めます。
        </p>
      </div>
      <div class="hero-status" style="--teacher:${teacher.color}">
        <button class="hero-back-button" id="hero-back-to-setup">設定に戻る</button>
        <div class="signal-dot"></div>
        <span>${teacher.name} が待機中</span>
      </div>
    </header>
  `;
}

function renderTeacherSelector() {
  return `
    <aside class="panel teacher-panel">
      <div class="section-head">
        <p class="kicker">Teachers</p>
        <h2>今日話したい相手</h2>
      </div>
      <div class="teacher-list">
        ${TEACHERS.map((teacher) => {
          const active = teacher.id === state.selectedId ? "active" : "";
          const burst = teacher.id === state.burstId ? "burst" : "";
          return `
            <button
              class="teacher-card ${active} ${burst}"
              data-teacher="${teacher.id}"
              style="--teacher:${teacher.color};--teacher-soft:${teacher.soft};--teacher-ring:${teacher.ring}"
            >
              ${renderAvatar(teacher, `card-avatar ${active}`)}
              <span class="teacher-body">
                <span class="teacher-topline">
                  <strong>${teacher.name}</strong>
                  <small>${teacher.role}</small>
                </span>
                <span class="teacher-mood">${teacher.mood}</span>
                <span class="teacher-short">${teacher.short}</span>
              </span>
            </button>
          `;
        }).join("")}
      </div>
    </aside>
  `;
}

function renderChatPanel(teacher) {
  return `
    <section class="panel chat-panel">
      <div class="chat-header" style="--teacher:${teacher.color}">
        <button class="back-button" id="back-to-setup" aria-label="設定に戻る">設定に戻る</button>
        ${renderAvatar(teacher, "active")}
        <div>
          <p class="kicker">Now talking</p>
          <h2>${teacher.name}</h2>
          <p>${teacher.short}</p>
        </div>
      </div>
      ${renderLiveStage(teacher)}
      <div class="chat-log" id="chat-log">
        ${state.messages.map((message) => renderMessage(message, teacher)).join("")}
        ${state.thinking ? renderTyping(teacher) : ""}
      </div>
      <div class="quick-row">
        ${QUICK_REPLIES.map((reply) => `<button data-quick="${escapeAttr(reply)}">${reply}</button>`).join("")}
      </div>
      <form class="chat-input" id="chat-form">
        <input
          id="chat-draft"
          placeholder="今の気持ちを、短くてもいいから書いてみる"
          aria-label="メッセージ"
          autocomplete="off"
        />
        <button type="submit" ${state.thinking ? "disabled" : ""}>送る</button>
      </form>
      <div class="finish-row">
        <button class="finish-button" id="finish-today" type="button">今日はこれで終了</button>
      </div>
    </section>
  `;
}

function renderEndReport(teacher) {
  const report = buildEndReport();
  return `
    <div class="report-overlay" role="dialog" aria-modal="true" aria-label="今日のまとめ">
      <section class="report-panel">
        <div class="report-head">
          <div>
            <p class="kicker">Session complete</p>
            <h2>今日の授業まとめ</h2>
          </div>
          <button class="report-close" id="close-report" type="button">閉じる</button>
        </div>

        <div class="report-grid">
          <article class="homework-card">
            <p class="kicker">Homework</p>
            <h3>今日の宿題</h3>
            <div class="session-metrics">
              <span><strong>${report.durationLabel}</strong>学習時間</span>
              <span><strong>${report.focusScore}</strong>集中度</span>
              <span><strong>${report.homeworkRate}</strong>宿題実施率</span>
            </div>
            <ul>
              ${report.homework.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
            <div class="next-lesson-card">
              <span>次回授業予定</span>
              <strong>${escapeHtml(report.nextLesson)}</strong>
            </div>
          </article>

          <article class="guardian-card">
            <div class="guardian-card-head">
              <div>
                <p class="kicker">Guardian summary</p>
                <h3>保護者への共有プレビュー</h3>
              </div>
              <span class="${state.guardianPreviewSent ? "sent" : ""}">
                ${state.guardianPreviewSent ? "送信済み表示" : "未送信"}
              </span>
            </div>
            <div class="message-preview">
              <p>${escapeHtml(report.guardianSummary)}</p>
            </div>
            <button class="guardian-send" id="fake-send-guardian" type="button">
              ${state.guardianPreviewSent ? "共有プレビューを確認済み" : "保護者にサマリーを送る（デモ）"}
            </button>
          </article>
        </div>

        <div class="report-foot" style="--teacher:${teacher.color}">
          ${renderAvatar(teacher, "report-avatar active")}
          <p>${escapeHtml(report.teacherClosing)}</p>
        </div>
      </section>
    </div>
  `;
}

function renderLiveStage(teacher) {
  const teacherLine = latestTeacherText();
  const subtitle = state.thinking
    ? "少し考えているよ。問題文や気持ちを、急がず受け取っているところ。"
    : teacherLine || personalizedOpener(teacher);
  const status = state.thinking ? "Thinking" : state.speaking ? "Speaking" : "Live";
  const stageMode = state.thinking ? "thinking" : state.speaking ? "speaking" : "idle";

  return `
    <section class="live-stage ${stageMode}" style="--teacher:${teacher.color};--teacher-soft:${teacher.soft};--teacher-ring:${teacher.ring}">
      <div class="stage-teacher">
        <div class="teacher-glow"></div>
        ${renderAvatar(teacher, `stage-avatar active ${state.speaking || state.thinking ? "speaking" : ""}`)}
        <div class="stage-shadow"></div>
      </div>
      <div class="stage-board">
        <div class="stage-status">
          <span class="status-light"></span>
          <strong>${status}</strong>
          <small>${voiceLabel()}</small>
          <button class="speak-again-button" id="speak-again" type="button">もう一度</button>
        </div>
        <div class="subtitle-card">
          <p>${escapeHtml(subtitle)}</p>
        </div>
        <div class="lesson-board">
          <span>今日できること</span>
          <strong>わからない所を、1つだけ送る</strong>
          <div class="subject-pills">
            <button data-quick="数学の一次方程式がわからない。2x+3=9">数学</button>
            <button data-quick="英語の I am tired because I studied. がわからない">英語</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCarePanel(teacher) {
  return `
    <aside class="panel care-panel">
      <div class="section-head">
        <p class="kicker">Care mode</p>
        <h2>今日の合図</h2>
      </div>
      <div
        class="care-card main-care"
        style="--teacher:${teacher.color};--teacher-soft:${teacher.soft}"
      >
        <p>まずは会話だけでいい</p>
        <strong>勉強は、安心のあとで。</strong>
      </div>
      <div class="tag-cloud">
        ${teacher.tags.map((tag) => `<span>${tag}</span>`).join("")}
      </div>
      <div class="micro-plan">
        <p class="kicker">Next tiny step</p>
        <ul>
          ${teacher.examples.map((example) => `<li>${example}</li>`).join("")}
        </ul>
      </div>
      <div class="api-note">
        <p class="kicker">API ready</p>
        <p>
          window.__OSHI_AI_CONFIG.endpoint を設定すると、OpenAI接続用の
          サーバーAPIへ差し替えられます。
        </p>
      </div>
    </aside>
  `;
}

function renderMessage(message, teacher) {
  const owner = message.from === "user" ? "user" : message.from === "guide" ? "guide" : "teacher";
  const avatar = owner === "teacher" ? renderAvatar(teacher) : "";

  return `
    <article class="bubble-row ${owner}">
      ${avatar}
      <div class="bubble ${owner}">
        <p>${escapeHtml(message.text)}</p>
      </div>
    </article>
  `;
}

function renderTyping(teacher) {
  return `
    <article class="bubble-row teacher">
      ${renderAvatar(teacher)}
      <div class="bubble teacher typing">
        <span></span><span></span><span></span>
      </div>
    </article>
  `;
}

function renderAvatar(teacher, active = "") {
  return `
    <span class="avatar ${active} portrait-${teacher.id} expression-${state.expression}" style="--teacher:${teacher.color};--teacher-ring:${teacher.ring}">
      ${renderPortraitSvg(teacher)}
    </span>
  `;
}

function renderPortraitSvg(teacher) {
  const expression = state.expression;
  const mouth =
    expression === "calm"
      ? `<path d="M45 66 Q50 68 55 66" class="svg-mouth line" />`
      : expression === "fire"
        ? `<ellipse cx="50" cy="67" rx="5" ry="7" class="svg-mouth fill" />`
        : expression === "sleepy"
          ? `<circle cx="50" cy="67" r="4" class="svg-mouth line" />`
          : `<path d="M42 64 Q50 73 58 64" class="svg-mouth line" />`;
  const eyes =
    expression === "sleepy"
      ? `<path d="M35 50 H43" class="svg-eye-line" /><path d="M57 50 H65" class="svg-eye-line" />`
      : expression === "fire"
        ? `<path d="M34 49 L43 52" class="svg-eye-line" /><path d="M66 49 L57 52" class="svg-eye-line" />`
        : `<circle cx="39" cy="51" r="3" class="svg-eye" /><circle cx="61" cy="51" r="3" class="svg-eye" />`;

  if (teacher.id === "luffy") {
    return `
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="sea" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#78ccff"/><stop offset="1" stop-color="#176fe2"/></linearGradient>
          <radialGradient id="sunGlow" cx=".22" cy=".18" r=".55"><stop stop-color="#fff8d7"/><stop offset="1" stop-color="#fff8d700"/></radialGradient>
        </defs>
        <rect width="100" height="100" rx="24" fill="url(#sea)" />
        <rect width="100" height="100" rx="24" fill="url(#sunGlow)" />
        <path d="M4 78 C23 68 34 86 51 76 C67 67 78 76 96 68" class="svg-wave" />
        <path d="M26 38 Q50 16 74 38 L69 47 Q50 38 31 47 Z" fill="#f0c96d" />
        <path d="M28 39 Q50 30 72 39" stroke="#cc3131" stroke-width="7" stroke-linecap="round" />
        <path d="M33 42 Q50 31 67 42 Q64 55 50 56 Q36 55 33 42" fill="#1b2538" />
        <ellipse cx="50" cy="55" rx="23" ry="25" fill="#ffd7b4" />
        <path d="M35 59 C38 57 42 57 45 59" class="svg-blush" />
        <path d="M55 59 C58 57 62 57 65 59" class="svg-blush" />
        ${eyes}${mouth}
        <path d="M25 94 Q50 70 75 94 Z" fill="#dc3b35" />
        <path d="M38 80 L50 96 L62 80" fill="#f3d04f" />
        <path d="M28 86 C39 78 61 78 72 86" class="svg-highlight" />
      </svg>`;
  }

  if (teacher.id === "gon") {
    return `
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><linearGradient id="forestBlue" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#8fd4ff"/><stop offset="1" stop-color="#4b83d1"/></linearGradient></defs>
        <rect width="100" height="100" rx="24" fill="url(#forestBlue)" />
        <circle cx="76" cy="18" r="18" fill="rgba(255,255,255,.24)" />
        <path d="M8 86 C22 72 33 79 44 70 C58 58 72 68 92 52" class="svg-wind" />
        <path d="M50 4 L59 34 L85 11 L70 42 L96 42 L71 57 L88 86 L59 68 L50 96 L41 68 L12 86 L29 57 L4 42 L30 42 L15 11 L41 34 Z" fill="#223b2e" />
        <ellipse cx="50" cy="55" rx="23" ry="25" fill="#ffd7b4" />
        <path d="M34 60 C38 58 42 58 46 60" class="svg-blush" />
        <path d="M54 60 C58 58 62 58 66 60" class="svg-blush" />
        ${eyes}${mouth}
        <path d="M21 96 Q50 72 79 96 Z" fill="#2f8b46" />
        <path d="M39 78 H61 L57 96 H43 Z" fill="#edf9c9" />
        <path d="M32 84 L68 84" class="svg-highlight" />
      </svg>`;
  }

  if (teacher.id === "tanjiro") {
    return `
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><linearGradient id="calmBlue" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#b6e6ff"/><stop offset="1" stop-color="#65a9ff"/></linearGradient></defs>
        <rect width="100" height="100" rx="24" fill="url(#calmBlue)" />
        <path d="M0 0 H100 V100 H0 Z" fill="rgba(255,255,255,.13)" />
        <path d="M8 20 L92 92 M25 8 L98 81" class="svg-soft-line" />
        <path d="M27 33 Q50 10 73 33 Q71 57 50 58 Q29 57 27 33" fill="#3a211f" />
        <circle cx="40" cy="28" r="8" fill="#8e2d2c" />
        <ellipse cx="50" cy="56" rx="23" ry="25" fill="#ffd7b4" />
        <path d="M35 60 C39 58 43 58 47 60" class="svg-blush" />
        <path d="M53 60 C57 58 61 58 65 60" class="svg-blush" />
        ${eyes}${mouth}
        <path d="M22 96 Q50 70 78 96 Z" fill="#269989" />
        <path d="M22 87 H78 M31 76 V99 M50 72 V100 M69 76 V99" stroke="rgba(255,255,255,.28)" stroke-width="5" />
        <path d="M26 91 H74" class="svg-highlight" />
      </svg>`;
  }

  return `
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#83d7ff"/><stop offset="1" stop-color="#2f72e8"/></linearGradient>
        <radialGradient id="aura" cx=".28" cy=".22" r=".55"><stop stop-color="#fff6cf"/><stop offset="1" stop-color="#fff6cf00"/></radialGradient>
      </defs>
      <rect width="100" height="100" rx="24" fill="url(#sky)" />
      <rect width="100" height="100" rx="24" fill="url(#aura)" />
      <path d="M14 75 L24 56 L31 78 L40 54 L50 80 L61 54 L70 78 L77 56 L87 75" class="svg-energy" />
      <path d="M50 5 L58 35 L88 16 L72 45 L98 51 L69 61 L78 91 L50 72 L22 91 L31 61 L2 51 L28 45 L12 16 L42 35 Z" fill="#17243f" />
      <ellipse cx="50" cy="56" rx="23" ry="25" fill="#ffd7b4" />
      <path d="M34 60 C38 58 42 58 46 60" class="svg-blush" />
      <path d="M54 60 C58 58 62 58 66 60" class="svg-blush" />
      ${eyes}${mouth}
      <path d="M20 96 Q50 70 80 96 Z" fill="#ff8a22" />
      <path d="M34 82 H66" stroke="#1b6fd6" stroke-width="8" stroke-linecap="round" />
      <path d="M29 90 C42 82 58 82 71 90" class="svg-highlight" />
    </svg>`;
}

function bindEvents() {
  document.querySelectorAll("[data-setup-teacher]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedId = button.dataset.setupTeacher;
      state.burstId = button.dataset.setupTeacher;
      render();
    });
  });

  document.querySelectorAll("[data-expression]").forEach((button) => {
    button.addEventListener("click", () => {
      state.expression = button.dataset.expression;
      render();
    });
  });

  const nicknameInput = document.getElementById("nickname-input");
  if (nicknameInput) {
    nicknameInput.addEventListener("input", () => {
      state.nickname = nicknameInput.value;
    });
  }

  const energySelect = document.getElementById("energy-select");
  if (energySelect) {
    energySelect.addEventListener("change", () => {
      state.energy = energySelect.value;
    });
  }

  const voiceToggle = document.getElementById("voice-toggle");
  if (voiceToggle) {
    voiceToggle.addEventListener("click", () => {
      state.voiceEnabled = !state.voiceEnabled;
      state.voiceStatus = state.voiceEnabled ? "音声ON" : "音声OFF";
      if (!state.voiceEnabled) stopSpeech();
      render();
    });
  }

  const voiceTest = document.getElementById("voice-test");
  if (voiceTest) {
    voiceTest.addEventListener("click", () => {
      state.voiceEnabled = true;
      speakTeacherLine("音声テストです。聞こえていますか。");
      render();
    });
  }

  const startButton = document.getElementById("start-experience");
  if (startButton) {
    startButton.addEventListener("click", startExperience);
  }

  document.querySelectorAll("#back-to-setup, #hero-back-to-setup").forEach((button) => {
    button.addEventListener("click", () => {
      state.screen = "setup";
      state.thinking = false;
      state.speaking = false;
      stopSpeech();
      render();
    });
  });

  const speakAgain = document.getElementById("speak-again");
  if (speakAgain) {
    speakAgain.addEventListener("click", () => speakTeacherLine(latestTeacherText() || personalizedOpener(currentTeacher())));
  }

  const finishButton = document.getElementById("finish-today");
  if (finishButton) {
    finishButton.addEventListener("click", () => {
      stopSpeech();
      state.sessionEndedAt = Date.now();
      state.endReportOpen = true;
      state.guardianPreviewSent = false;
      render();
    });
  }

  const closeReport = document.getElementById("close-report");
  if (closeReport) {
    closeReport.addEventListener("click", () => {
      state.endReportOpen = false;
      render();
    });
  }

  const fakeSend = document.getElementById("fake-send-guardian");
  if (fakeSend) {
    fakeSend.addEventListener("click", () => {
      state.guardianPreviewSent = true;
      render();
    });
  }

  document.querySelectorAll("[data-teacher]").forEach((button) => {
    button.addEventListener("click", () => chooseTeacher(button.dataset.teacher));
  });

  document.querySelectorAll("[data-quick]").forEach((button) => {
    button.addEventListener("click", () => sendMessage(button.dataset.quick));
  });

  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-draft");
  if (!form || !input) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });
}

function startExperience() {
  const teacher = currentTeacher();
  const opener = personalizedOpener(teacher);
  stopSpeech();
  state.screen = "chat";
  state.burstId = teacher.id;
  state.sessionStartedAt = Date.now();
  state.sessionEndedAt = null;
  state.endReportOpen = false;
  state.guardianPreviewSent = false;
  state.speaking = true;
  state.messages = [
    {
      id: makeId(),
      from: "guide",
      text:
        "ここは、勉強を急かす場所ではありません。気持ちを整えたり、誰かとつながる練習をしたりするための小さな部屋です。",
    },
    {
      id: makeId(),
      from: "teacher",
      teacherId: teacher.id,
      text: opener,
    },
  ];
  render();
  speakTeacherLine(opener);
  window.setTimeout(() => {
    state.burstId = "";
    render();
  }, 2200);
}

function chooseTeacher(id) {
  const teacher = TEACHERS.find((item) => item.id === id);
  if (!teacher) return;
  const opener = personalizedOpener(teacher);

  stopSpeech();
  state.selectedId = teacher.id;
  state.burstId = teacher.id;
  state.messages.push({
    id: makeId(),
    from: "teacher",
    teacherId: teacher.id,
    text: opener,
  });
  state.speaking = true;

  render();
  speakTeacherLine(opener);
  window.setTimeout(() => {
    state.burstId = "";
    render();
  }, 2200);
}

function sendMessage(rawText) {
  const text = String(rawText || "").trim();
  if (!text || state.thinking) return;

  stopSpeech();
  const teacher = currentTeacher();
  state.messages.push({
    id: makeId(),
    from: "user",
    text,
  });
  state.thinking = true;
  state.speaking = false;
  render();

  window.setTimeout(() => {
    const reply = buildLocalReply(teacher, text);
    state.messages.push({
      id: makeId(),
      from: "teacher",
      teacherId: teacher.id,
      text: reply,
    });
    state.thinking = false;
    state.speaking = true;
    render();
    speakTeacherLine(reply);
  }, 620);
}

function buildLocalReply(teacher, userText) {
  const text = userText.toLowerCase();
  const heavy =
    text.includes("しんど") ||
    text.includes("つら") ||
    text.includes("学校") ||
    text.includes("できてない");
  const study =
    text.includes("勉強") ||
    text.includes("宿題") ||
    text.includes("テスト") ||
    text.includes("数学") ||
    text.includes("英語") ||
    text.includes("国語") ||
    text.includes("理科") ||
    text.includes("社会") ||
    text.includes("わからない") ||
    text.includes("教えて");

  const subjectReply = buildStudyReply(teacher, text);
  if (subjectReply) return subjectReply;

  const replies = {
    goku: heavy
      ? "それ、かなり気を使ったんだな。今日は無理に強くならなくていいぞ。ここまで来た、それだけでちゃんと一歩だ。"
      : study
        ? "よし、勉強の話が出せたのはすげえぞ。今日は1分だけ修行して、終わったらちゃんと休もう。"
        : "話してくれてうれしいぞ。今の気分、体力ゲージで言うとどれくらい残ってる？",
    luffy: heavy
      ? "そっか、それは重いな。できない日があっても、おまえの価値は減らないぞ。今は一緒にここにいよう。"
      : study
        ? "いいじゃん。勉強も冒険みたいに、まず一歩だけでいい。今日は問題を1つ見るだけでも十分だぞ。"
        : "いいぞ、雑談しよう。今日いちばん引っかかってること、短く言うなら何だ？",
    gon: heavy
      ? "それはつらかったね。ちゃんと言葉にしようとしてくれてありがとう。今すぐ解決しなくても、一緒に少しずつ見ていこう。"
      : study
        ? "勉強の相談をしてみようって思えたんだね。まずは一番小さいところから、一緒に探してみよう。"
        : "話してくれてありがとう。今の気持ちに近い色って、どんな色かな？",
    tanjiro: heavy
      ? "苦しかったんだね。そんな中でここに来たこと、俺は大切な一歩だと思う。まず息をひとつ整えよう。"
      : study
        ? "勉強の話を出せたのはえらいよ。今日は机に向かう前に、教材をひとつ選ぶだけでも十分だ。"
        : "話してくれてありがとう。急がなくていい。今、胸の中に残っていることから聞かせて。",
  };

  return replies[teacher.id] || replies.goku;
}

function buildStudyReply(teacher, text) {
  const subject = [
    ["数学", "数学"],
    ["英語", "英語"],
    ["国語", "国語"],
    ["理科", "理科"],
    ["社会", "社会"],
    ["テスト", "テスト勉強"],
  ].find(([keyword]) => text.includes(keyword))?.[1];

  if (!subject && !(text.includes("勉強") || text.includes("わからない") || text.includes("教えて"))) {
    return "";
  }

  const name = state.nickname.trim();
  const call = name ? `${name}、` : "";
  const tone = {
    goku: "いきなり全部倒そうとしなくていいぞ。",
    luffy: "できるところから行こう。自由に順番を変えていい。",
    gon: "一緒に小さく分けて見てみよう。",
    tanjiro: "焦らなくていい。まず呼吸を整えて、一つずつ進もう。",
  }[teacher.id];

  if (subject === "数学") {
    const mathAnswer = explainMathIfPossible(text);
    if (mathAnswer) {
      return `${call}${tone}\n${mathAnswer}\n途中式があるなら、そのまま送ってくれたら続きも一緒に見るよ。`;
    }

    return `${call}${tone}\n数学はまず「どこで止まったか」を探そう。\n1. 問題文のわかる言葉に丸をつける\n2. 求めるものを1つだけ書く\n3. 似た例題を1問だけ見る\n式や問題文を送ってくれたら、途中から一緒に考えるよ。`;
  }

  if (subject === "英語") {
    const englishAnswer = explainEnglishIfPossible(text);
    if (englishAnswer) {
      return `${call}${tone}\n${englishAnswer}\n訳したい英文や、文法で止まった場所をそのまま送ってくれて大丈夫。`;
    }

    return `${call}${tone}\n英語は今日は短くていいよ。\n1. 知っている単語に線を引く\n2. 主語と動詞だけ探す\n3. 日本語にせず「誰が何する」だけ見る\n英文を貼ってくれたら、やさしく分解するね。`;
  }

  if (subject === "国語") {
    return `${call}${tone}\n国語は正解を急がなくて大丈夫。\n1. 登場人物や筆者の気持ちを探す\n2. 「でも」「つまり」の後に注目する\n3. 答えは本文の言葉から拾う\n文章や設問を送ってくれたら、一緒に印をつけよう。`;
  }

  if (subject === "理科") {
    return `${call}${tone}\n理科は暗記より「何が変わったか」を見ると楽になるよ。\n1. 用語を1つだけ確認\n2. 図や表の変化を見る\n3. なぜそうなるかを短く言う\n単元名を教えてくれたら、1分で見直せる形にするよ。`;
  }

  if (subject === "社会") {
    return `${call}${tone}\n社会は流れで見ると覚えやすいよ。\n1. 人、場所、できごとを分ける\n2. 先に起きたことから並べる\n3. 理由を一言で足す\n範囲を教えてくれたら、短いストーリーにして整理するね。`;
  }

  if (subject === "テスト勉強") {
    return `${call}${tone}\nテスト勉強は量を減らして作戦にしよう。\n今日は「5分だけ」「1教科だけ」「できた所に丸」でOK。\n教科とテストまでの日数を教えてくれたら、無理のない順番を一緒に作るよ。`;
  }

  return `${call}${tone}\n勉強の相談、出せた時点でかなりえらいよ。教科名、問題文、または「ここが無理」だけ送ってくれたら、最初の一歩まで小さく分けるね。`;
}

function explainMathIfPossible(text) {
  const compact = text.replace(/[，、]/g, "").replace(/\s+/g, "");
  const linear = compact.match(/([+-]?\d*)x([+-]\d+)?=([+-]?\d+)/i);

  if (linear) {
    const aText = linear[1];
    const b = Number(linear[2] || 0);
    const c = Number(linear[3]);
    const a = aText === "" || aText === "+" ? 1 : aText === "-" ? -1 : Number(aText);

    if (Number.isFinite(a) && Number.isFinite(b) && Number.isFinite(c) && a !== 0) {
      const moved = c - b;
      const x = moved / a;
      return `この一次方程式は、まず数字だけを右側に集めるよ。\n${a}x ${b >= 0 ? "+ " + b : "- " + Math.abs(b)} = ${c}\n${a}x = ${moved}\nx = ${formatNumber(x)}\nだから答えは x = ${formatNumber(x)} だね。`;
    }
  }

  const expression = compact.match(/(\d+(?:\.\d+)?(?:[+\-*/÷×]\d+(?:\.\d+)?)+)/);
  if (expression) {
    const safe = expression[1].replaceAll("×", "*").replaceAll("÷", "/");
    if (/^[\d+\-*/.()]+$/.test(safe)) {
      try {
        const answer = Function(`"use strict"; return (${safe});`)();
        if (Number.isFinite(answer)) {
          return `この計算は、かけ算・わり算を先に見るよ。\n${expression[1]} = ${formatNumber(answer)}\nもし途中で不安なら、どの順番で計算するか一緒に確認しよう。`;
        }
      } catch (_) {
        return "";
      }
    }
  }

  return "";
}

function explainEnglishIfPossible(text) {
  const sentence = text.match(/[A-Za-z][A-Za-z0-9 ,.'!?-]{5,}/)?.[0]?.trim();
  if (!sentence) return "";

  const cleaned = sentence.replace(/[!?.,]+$/g, "");
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length < 2) return "";

  const beIndex = words.findIndex((word) => /^(am|are|is|was|were|be|been|being)$/i.test(word));
  const verbIndex =
    beIndex >= 0
      ? beIndex
      : words.findIndex((word, index) => index > 0 && /^[A-Za-z]+(?:s|ed|ing)?$/i.test(word));
  const subject = words[0];
  const verb = verbIndex > 0 ? words[verbIndex] : words[1];
  const rest = verbIndex >= 0 ? words.slice(verbIndex + 1).join(" ") : words.slice(2).join(" ");

  return `この英文は、まず骨組みだけ見よう。\n英文: ${sentence}\n主語っぽいところ: ${subject}\n動詞っぽいところ: ${verb}\n残りの説明: ${rest || "なし"}\n最初は「${subject} が ${verb} する/である」くらいまで読めればOK。`;
}

function formatNumber(value) {
  if (Number.isInteger(value)) return String(value);
  return String(Math.round(value * 1000) / 1000);
}

function personalizedOpener(teacher) {
  const name = state.nickname.trim();
  const prefix = name ? `${name}、` : "";
  const energyLine =
    state.energy === "低め"
      ? "今日はテンション低めでも大丈夫。"
      : state.energy === "高め"
        ? "その勢いも大事にしよう。"
        : "今のままのペースで大丈夫。";

  return `${prefix}${teacher.opener}\n${energyLine}`;
}

function speakTeacherLine(text) {
  if (!state.voiceEnabled || !text) return;

  if (!speechAvailable()) {
    state.voiceStatus = "このブラウザは音声未対応";
    state.speaking = false;
    render();
    return;
  }

  stopSpeech();
  const teacher = currentTeacher();
  const speechText = text.replace(/\n/g, "。").replace(/\s+/g, " ").slice(0, 220);
  const utterance = new SpeechSynthesisUtterance(speechText);
  utterance.lang = "ja-JP";
  utterance.rate = 0.9;
  utterance.pitch = teacher.id === "tanjiro" ? 0.88 : teacher.id === "luffy" ? 1.08 : 1;
  utterance.volume = 1;

  const voices = window.speechSynthesis.getVoices();
  const japaneseVoice = voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith("ja"));
  if (japaneseVoice) utterance.voice = japaneseVoice;

  utterance.onstart = () => {
    state.speaking = true;
    state.voiceStatus = "再生中";
    render();
  };
  utterance.onend = () => {
    state.speaking = false;
    state.voiceStatus = "再生完了";
    render();
  };
  utterance.onerror = (event) => {
    state.speaking = false;
    state.voiceStatus = `再生できませんでした${event.error ? `: ${event.error}` : ""}`;
    render();
  };

  state.voiceStatus = "再生準備中";
  state.speaking = true;
  render();
  window.speechSynthesis.speak(utterance);
  window.speechSynthesis.resume();

  const keepAlive = window.setInterval(() => {
    if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
      window.clearInterval(keepAlive);
      return;
    }
    window.speechSynthesis.resume();
  }, 250);
}

function stopSpeech() {
  if (speechAvailable()) {
    window.speechSynthesis.cancel();
  }
}

function speechAvailable() {
  return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

function voiceLabel() {
  if (!speechAvailable()) return "音声未対応";
  if (!state.voiceEnabled) return "音声OFF";
  return state.voiceStatus || "音声ON";
}

function buildEndReport() {
  const transcript = state.messages.map((message) => message.text).join("\n");
  const subjects = detectSubjects(transcript);
  const displaySubjects = subjects.length ? subjects.join("・") : "気持ちの整理";
  const homework = buildHomework(subjects);
  const durationMs = (state.sessionEndedAt || Date.now()) - (state.sessionStartedAt || Date.now());
  const durationLabel = formatDuration(durationMs);
  const focusScore = calculateFocusScore(subjects, durationMs);
  const homeworkRate = estimateHomeworkRate(subjects, durationMs);
  const nextLesson = buildNextLesson(subjects);
  const userMessages = state.messages.filter((message) => message.from === "user").map((message) => message.text);
  const lastUser = userMessages[userMessages.length - 1] || "今日は会話の場に来ることができました。";

  return {
    homework,
    durationLabel,
    focusScore,
    homeworkRate,
    nextLesson,
    guardianSummary:
      `本日の授業では、${displaySubjects}を中心に取り組みました。\n` +
      `学習時間は${durationLabel}、集中度は${focusScore}、宿題の想定実施率は${homeworkRate}です。\n` +
      `お子さまは「${lastUser.slice(0, 70)}」と話してくれました。\n` +
      `無理に学習量を増やすより、まず安心して質問できる状態づくりを優先しました。\n` +
      `次回予定: ${nextLesson}\n` +
      `次回は、今日の宿題をもとに小さく復習します。`,
    teacherClosing:
      `今日はここまでで大丈夫。宿題は少なめにしてあるよ。できたら丸、できなくても次に一緒に見ればOK。`,
  };
}

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes <= 0) return `${seconds}秒`;
  return `${minutes}分${String(seconds).padStart(2, "0")}秒`;
}

function calculateFocusScore(subjects, durationMs) {
  const userTurns = state.messages.filter((message) => message.from === "user").length;
  const minutes = durationMs / 60000;
  const base = 42;
  const subjectBonus = Math.min(subjects.length * 10, 18);
  const turnBonus = Math.min(userTurns * 7, 24);
  const durationBonus = Math.min(Math.floor(minutes * 4), 16);
  return `${Math.min(base + subjectBonus + turnBonus + durationBonus, 96)}%`;
}

function estimateHomeworkRate(subjects, durationMs) {
  const minutes = durationMs / 60000;
  const base = subjects.length ? 62 : 48;
  const timeBonus = Math.min(Math.floor(minutes * 3), 18);
  const userBonus = Math.min(state.messages.filter((message) => message.from === "user").length * 4, 16);
  return `${Math.min(base + timeBonus + userBonus, 95)}%`;
}

function buildNextLesson(subjects) {
  if (subjects.includes("数学")) return "次回は一次方程式を1問だけ一緒に解き、途中式の書き方を確認";
  if (subjects.includes("英語")) return "次回は短い英文を1つ読み、主語と動詞を見つける練習";
  if (subjects.length) return `次回は${subjects[0]}の復習を5分だけ行い、できたところを確認`;
  return "次回は今日の気分メモを見ながら、話しやすいテーマを1つ選ぶ";
}

function detectSubjects(text) {
  const subjects = [];
  if (/数学|方程式|計算|x\s*[+\-=]|一次/.test(text)) subjects.push("数学");
  if (/英語|英文|主語|動詞|I am|because|study|tired/i.test(text)) subjects.push("英語");
  if (/国語|文章|読解|筆者/.test(text)) subjects.push("国語");
  if (/理科|実験|化学|生物|物理/.test(text)) subjects.push("理科");
  if (/社会|歴史|地理|公民/.test(text)) subjects.push("社会");
  return [...new Set(subjects)];
}

function buildHomework(subjects) {
  if (!subjects.length) {
    return [
      "今日の気分を一言だけメモする",
      "明日、質問したいことを1つだけ書く",
      "できたら5分だけ机の前に座る",
    ];
  }

  const homework = [];
  if (subjects.includes("数学")) {
    homework.push("数学: 今日扱った式を1問だけ、途中式つきで解き直す");
    homework.push("数学: わからなかった行に印をつけて、次回そのまま聞く");
  }
  if (subjects.includes("英語")) {
    homework.push("英語: 今日の英文から主語と動詞だけ丸で囲む");
    homework.push("英語: 知っている単語を3つだけ書き出す");
  }
  if (subjects.includes("国語")) homework.push("国語: 本文から答えの根拠になりそうな一文に線を引く");
  if (subjects.includes("理科")) homework.push("理科: 今日の用語を1つ選び、意味を一行で書く");
  if (subjects.includes("社会")) homework.push("社会: 人・場所・できごとを3つに分けてメモする");

  homework.push("共通: できたものに丸をつける。全部できなくてもOK");
  return homework.slice(0, 5);
}

function currentTeacher() {
  return TEACHERS.find((teacher) => teacher.id === state.selectedId) || TEACHERS[0];
}

function latestTeacherText() {
  for (let index = state.messages.length - 1; index >= 0; index -= 1) {
    const message = state.messages[index];
    if (message.from === "teacher") return message.text;
  }

  return "";
}

function scrollChat() {
  const chatLog = document.getElementById("chat-log");
  if (chatLog) {
    chatLog.scrollTop = chatLog.scrollHeight;
  }
}

function makeId() {
  return `msg-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("\n", " ");
}
