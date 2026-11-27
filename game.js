(function () {
  "use strict";

  var levels = [
    {
      id: "level-1",
      name: "اختر الإجابة الصحيحة",
      icon: "🛡️",
      items: [
        {
          type: "choice",
          prompt: "إذا أرسل لك شخص رسائل مسيئة بشكل متكرر عبر الإنترنت، ماذا تفعل؟",
          choices: ["أرد عليه بالإساءة", "أحظر الشخص", "أرسل له معلوماتي الشخصية"],
          answer: 1
        },
        {
          type: "choice",
          prompt: "إذا تعرضت للتنمر الإلكتروني ولم تستطع حل المشكلة، فمن تطلب المساعدة؟",
          choices: ["شخص غريب على الإنترنت", "الشخص الذي يتنمر عليّ", "أحد أفراد أسرتي أو معلمي"],
          answer: 2
        }
      ],
      reward: { points: 4, badge: "حامي الإنترنت" }
    },
    {
      id: "level-2",
      name: "اكتشف الخدعة",
      icon: "🔎",
      items: [
        {
          type: "choice",
          prompt: "أيّ الرسالتين تحاول سرقة البيانات؟",
          choices: [
            {
              label: "الرسالة الأولى",
              detail: "مرحبًا، أراك غدًا في المدرسة. لا حاجة إلى الضغط على أي رابط."
            },
            {
              label: "الرسالة الثانية",
              detail: "تهانينا! أدخل كلمة المرور وبياناتك الآن لتحصل على جائزة. رابط تجريبي: example.invalid"
            }
          ],
          answer: 1
        }
      ],
      reward: { points: 3, badge: "كاشف الاحتيال" }
    },
    {
      id: "level-3",
      name: "مين الحقيقي؟",
      icon: "🕵️",
      items: [
        {
          type: "choice",
          prompt: "ما سبب اعتبار هذه الرسالة انتحالًا للهوية؟",
          illustration: "level-3-impersonation.svg",
          illustrationAlt: "رسالة تدّعي أنها من بنك وتطلب تحديث البيانات عبر رابط مع علامة تحذير.",
          choices: [
            "لأن الرسالة تحتوي على أخطاء إملائية.",
            "لأنها تطلب الضغط على رابط مشبوه للحصول على بياناتك.",
            "لأنها من البنك الأهلي المصري.",
            "لأنها وصلت في الصباح."
          ],
          answer: 1
        }
      ],
      reward: { points: 3, badge: "خبير الهوية الرقمية" }
    },
    {
      id: "level-4",
      name: "جرّب بنفسك",
      icon: "🚫",
      items: [
        {
          type: "simulation",
          prompt: "نفّذ خطوات حظر حساب افتراضي مسيء داخل المحاكاة:",
          steps: [
            "افتح المحادثة مع الحساب المسيء.",
            "اضغط على خيارات الحساب بجانب اسم الحساب.",
            "اختر حظر (Block).",
            "اضغط على تأكيد الحظر."
          ]
        }
      ],
      reward: { points: 5 }
    },
    {
      id: "level-5",
      name: "أكمل ما يأتي",
      icon: "✏️",
      items: [
        {
          type: "fill",
          prompt: "يجب الحفاظ على .................. وعدم مشاركتها مع أشخاص مجهولين عبر الإنترنت.",
          answer: ["المعلومات الشخصية"]
        },
        {
          type: "fill",
          prompt: "بعد الانتهاء من استخدام البريد الإلكتروني يجب .................. من الحساب.",
          answer: ["تسجيل الخروج"]
        }
      ],
      reward: { points: 6, certificate: "شهادة تقدير" }
    },
    {
      id: "level-6",
      name: "صح أم خطأ؟",
      icon: "✅",
      items: [
        {
          type: "choice",
          prompt: "التنمر الإلكتروني هو إرسال رسائل مسيئة للآخرين بشكل متكرر عبر الإنترنت.",
          choices: ["صح", "خطأ"],
          answer: 0
        },
        {
          type: "choice",
          prompt: "إرسال كلام يسبب المضايقة للآخرين عبر الإنترنت يعتبر سلوكًا صحيحًا.",
          choices: ["صح", "خطأ"],
          answer: 1
        },
        {
          type: "choice",
          prompt: "نشر كلام مسيء عن شخص آخر بشكل متكرر على الإنترنت يعتبر تنمرًا إلكترونيًا.",
          choices: ["صح", "خطأ"],
          answer: 0
        }
      ],
      reward: { points: 3, bonus: 1 }
    }
  ];

  var characters = {
    boy: { name: "البطل" },
    girl: { name: "البطلة" }
  };

  function readStored(key, fallback) {
    try {
      var value = window.localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function readAwards() {
    try {
      var value = JSON.parse(readStored("hero-cyber-awards", "[]"));
      return Array.isArray(value) ? value : [];
    } catch (error) {
      return [];
    }
  }

  function store(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      // The game remains playable when browser storage is unavailable.
    }
  }

  var storedCharacter = readStored("hero-character", "");
  var storedCompleted = parseInt(readStored("hero-cyber-completed", "0"), 10);
  var state = {
    character: characters[storedCharacter] ? storedCharacter : "boy",
    characterChosen: Boolean(characters[storedCharacter]),
    name: readStored("hero-name", ""),
    theme: readStored("hero-theme", "light"),
    muted: readStored("hero-muted", "false") === "true",
    completed: Number.isFinite(storedCompleted) ? Math.min(levels.length, Math.max(0, storedCompleted)) : 0,
    points: parseInt(readStored("hero-cyber-points", "0"), 10) || 0,
    awards: readAwards(),
    level: 0,
    item: 0,
    simulationOrder: null,
    correctAnswers: 0,
    levelHadMistake: false,
    answered: false,
    audioReady: false
  };

  var welcomeScreen = document.getElementById("welcome-screen");
  var mapScreen = document.getElementById("map-screen");
  var quizScreen = document.getElementById("quiz-screen");
  var activityView = document.getElementById("activity-view");
  var resultView = document.getElementById("result-view");

  function showScreen(screen) {
    welcomeScreen.classList.toggle("hidden", screen !== "welcome");
    mapScreen.classList.toggle("hidden", screen !== "map");
    quizScreen.classList.toggle("hidden", screen !== "quiz");
  }

  function selectedCharacter() {
    return characters[state.character] || characters.boy;
  }

  function createAvatarArt(characterId) {
    var namespace = "http://www.w3.org/2000/svg";
    var girl = characterId === "girl";
    var hair = girl ? "#49334b" : "#49372c";
    var shirt = girl ? "#8c70d6" : "#3189a7";
    var shirtDark = girl ? "#6550a9" : "#246b83";
    var skin = "#f6c69f";
    var svg = document.createElementNS(namespace, "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("class", "avatar-art");
    svg.setAttribute("aria-hidden", "true");

    function shape(tag, attributes) {
      var element = document.createElementNS(namespace, tag);
      Object.keys(attributes).forEach(function (key) {
        element.setAttribute(key, attributes[key]);
      });
      svg.appendChild(element);
      return element;
    }

    shape("circle", { cx: "50", cy: "50", r: "49", fill: girl ? "#ffeaf2" : "#e3f3ff" });

    // School-age shoulders and collared shirt.
    shape("path", {
      d: "M14 100c2-21 15-33 36-33s34 12 36 33z",
      fill: shirt
    });
    shape("path", {
      d: "m39 68 11 8 11-8 7 7-11 13H44L33 75z",
      fill: "#ffffff"
    });
    shape("path", { d: "m50 77 5 8-5 8-5-8z", fill: shirtDark });
    shape("path", { d: "M43 63h14v12H43z", fill: skin });
    shape("path", {
      d: "M29 73q-7 12-5 27h10l6-24M71 73q7 12 5 27H66l-6-24",
      fill: girl ? "#f2b84b" : "#f2a94b",
      stroke: girl ? "#d99b2f" : "#d8872c",
      "stroke-width": "2"
    });

    if (girl) {
      // A simple ponytail and side-swept fringe.
      shape("ellipse", { cx: "78", cy: "43", rx: "9", ry: "17", fill: hair });
      shape("circle", { cx: "82", cy: "56", r: "5", fill: "#e9a845" });
      shape("path", {
        d: "M21 45C18 22 31 9 50 9s31 13 29 35c-7-2-12-7-15-14-10 8-23 12-43 12z",
        fill: hair
      });
    } else {
      // Short, side-swept hair.
      shape("path", {
        d: "M20 43C18 20 31 8 50 8c19 0 31 13 29 35-7-3-12-8-15-15-10 9-24 13-43 12z",
        fill: hair
      });
    }

    // Slightly oval face and smaller features for an older child look.
    shape("ellipse", { cx: "50", cy: "46", rx: "25", ry: "29", fill: skin });
    shape("ellipse", { cx: "25", cy: "48", rx: "3.5", ry: "5", fill: skin });
    shape("ellipse", { cx: "75", cy: "48", rx: "3.5", ry: "5", fill: skin });

    if (girl) {
      shape("path", {
        d: "M24 37C26 19 36 10 50 10c14 0 24 8 27 25-8-2-15-7-19-13-8 8-19 12-34 15z",
        fill: hair
      });
    } else {
      shape("path", {
        d: "M24 38C25 19 36 10 50 10c14 0 23 8 27 24-7-2-13-7-17-13-8 8-20 12-36 14z",
        fill: hair
      });
    }

    // Friendly expression with restrained, readable facial details.
    shape("path", { d: "M35 40q6-3 12 0M53 40q6-3 12 0", fill: "none", stroke: hair, "stroke-width": "1.8", "stroke-linecap": "round" });
    shape("ellipse", { cx: "41", cy: "48", rx: "2.2", ry: "3", fill: "#342a31" });
    shape("ellipse", { cx: "59", cy: "48", rx: "2.2", ry: "3", fill: "#342a31" });
    shape("circle", { cx: "41.7", cy: "47", r: ".7", fill: "#ffffff" });
    shape("circle", { cx: "59.7", cy: "47", r: ".7", fill: "#ffffff" });
    shape("path", { d: "M50 50v5", fill: "none", stroke: "#d29a7d", "stroke-width": "1.5", "stroke-linecap": "round" });
    shape("path", {
      d: "M43 61q7 6 14 0",
      fill: "none",
      stroke: "#9a514d",
      "stroke-width": "2",
      "stroke-linecap": "round"
    });
    return svg;
  }

  function updateStudentName() {
    var displayName = state.name.trim() || selectedCharacter().name;
    document.getElementById("student-name").textContent = displayName;
    document.getElementById("quiz-student-name").textContent = displayName;
  }

  function resetGameProgress() {
    state.name = "";
    state.completed = 0;
    state.points = 0;
    state.awards = [];
    state.level = 0;
    state.item = 0;
    state.simulationOrder = null;
    state.correctAnswers = 0;
    state.levelHadMistake = false;
    state.answered = false;
    store("hero-name", "");
    store("hero-cyber-completed", "0");
    store("hero-cyber-points", "0");
    store("hero-cyber-awards", "[]");
  }

  function updateCharacter() {
    document.documentElement.dataset.character = state.character;
    var avatarTargets = ["welcome-avatar", "map-avatar", "quiz-avatar", "boy-preview", "girl-preview"];
    avatarTargets.forEach(function (target) {
      var element = document.getElementById(target);
      var characterId = target === "boy-preview" ? "boy" :
        target === "girl-preview" ? "girl" : state.character;
      element.textContent = "";
      element.appendChild(createAvatarArt(characterId));
    });
    document.getElementById("name-field").classList.toggle("hidden", !state.characterChosen);
    var nameInput = document.getElementById("player-name");
    if (nameInput.value !== state.name) nameInput.value = state.name;
    document.getElementById("start-button").disabled =
      !state.characterChosen || !state.name.trim();
    updateStudentName();
    document.querySelectorAll(".character-option").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.character === state.character));
    });
  }

  function updateTheme() {
    document.documentElement.dataset.theme = state.theme === "dark" ? "dark" : "light";
    var dark = state.theme === "dark";
    var button = document.getElementById("theme-toggle");
    button.textContent = dark ? "☀️" : "🌙";
    button.title = dark ? "الوضع الفاتح" : "الوضع الداكن";
    button.setAttribute("aria-label", dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن");
    var pageColor = window.getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    document.querySelector('meta[name="theme-color"]').setAttribute("content", pageColor);
  }

  function updateSoundButton() {
    var button = document.getElementById("sound-toggle");
    button.textContent = state.muted ? "🔇" : "🔊";
    button.title = state.muted ? "إعادة الصوت" : "كتم الصوت";
    button.setAttribute("aria-label", state.muted ? "إعادة الصوت" : "كتم الصوت");
  }

  function playFeedbackSound(correct) {
    if (!state.audioReady || state.muted) return;
    var AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    var context = new AudioContextClass();
    var oscillator = context.createOscillator();
    var gain = context.createGain();
    var now = context.currentTime;
    oscillator.type = correct ? "sine" : "triangle";
    oscillator.frequency.setValueAtTime(correct ? 660 : 240, now);
    if (correct) oscillator.frequency.setValueAtTime(880, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (correct ? 0.28 : 0.22));
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + (correct ? 0.3 : 0.24));
    oscillator.addEventListener("ended", function () { context.close(); }, { once: true });
  }

  function rewardDescription(level) {
    var parts = [level.reward.points + " نقاط"];
    if (level.reward.badge) parts.push("شارة «" + level.reward.badge + "»");
    if (level.reward.certificate) parts.push(level.reward.certificate);
    if (level.reward.bonus) parts.push("نقطة إضافية عند الإجابة الصحيحة عن كل الأسئلة");
    return "الجائزة: " + parts.join(" + ");
  }

  function awardLabels(award) {
    var labels = [];
    if (award.badge) labels.push("شارة «" + award.badge + "»");
    if (award.certificate) labels.push(award.certificate);
    if (award.bonus) labels.push("نقطة إضافية");
    return labels;
  }

  function createBadgeIcon(levelId) {
    var namespace = "http://www.w3.org/2000/svg";
    var colors = {
      "level-1": "#2676c9",
      "level-2": "#7650bd",
      "level-3": "#c98724"
    };
    var color = colors[levelId] || "#6558e8";
    var svg = document.createElementNS(namespace, "svg");
    svg.setAttribute("viewBox", "0 0 64 76");
    svg.setAttribute("class", "badge-art");
    svg.setAttribute("aria-hidden", "true");

    var shield = document.createElementNS(namespace, "path");
    shield.setAttribute("d", "M32 3 59 13v22c0 18-11 30-27 38C16 65 5 53 5 35V13z");
    shield.setAttribute("fill", color);
    svg.appendChild(shield);

    if (levelId === "level-1") {
      var seal = document.createElementNS(namespace, "circle");
      seal.setAttribute("cx", "32");
      seal.setAttribute("cy", "34");
      seal.setAttribute("r", "16");
      seal.setAttribute("fill", "#fff");
      svg.appendChild(seal);

      var check = document.createElementNS(namespace, "path");
      check.setAttribute("d", "m23 34 6 6 13-14");
      check.setAttribute("fill", "none");
      check.setAttribute("stroke", color);
      check.setAttribute("stroke-width", "4");
      check.setAttribute("stroke-linecap", "round");
      check.setAttribute("stroke-linejoin", "round");
      svg.appendChild(check);
    } else if (levelId === "level-2") {
      var glass = document.createElementNS(namespace, "circle");
      glass.setAttribute("cx", "28");
      glass.setAttribute("cy", "30");
      glass.setAttribute("r", "12");
      glass.setAttribute("fill", "none");
      glass.setAttribute("stroke", "#fff");
      glass.setAttribute("stroke-width", "4");
      svg.appendChild(glass);

      var handle = document.createElementNS(namespace, "path");
      handle.setAttribute("d", "m37 39 11 11");
      handle.setAttribute("stroke", "#fff");
      handle.setAttribute("stroke-width", "5");
      handle.setAttribute("stroke-linecap", "round");
      svg.appendChild(handle);
    } else {
      var head = document.createElementNS(namespace, "circle");
      head.setAttribute("cx", "32");
      head.setAttribute("cy", "26");
      head.setAttribute("r", "9");
      head.setAttribute("fill", "#fff");
      svg.appendChild(head);

      var person = document.createElementNS(namespace, "path");
      person.setAttribute("d", "M16 52c1-10 7-16 16-16s15 6 16 16");
      person.setAttribute("fill", "none");
      person.setAttribute("stroke", "#fff");
      person.setAttribute("stroke-width", "7");
      person.setAttribute("stroke-linecap", "round");
      svg.appendChild(person);
    }

    var star = document.createElementNS(namespace, "path");
    star.setAttribute("d", "m32 60 2 3 4 1-3 3v4l-3-2-4 2 1-4-2-3 4-1z");
    star.setAttribute("fill", "#ffd166");
    svg.appendChild(star);
    return svg;
  }

  function createAwardCard(award) {
    if (!award.badge && !award.certificate && !award.bonus) return null;
    var card = document.createElement("div");
    card.className = "badge-card";

    if (award.badge) {
      card.appendChild(createBadgeIcon(award.id));
    } else {
      var token = document.createElement("span");
      token.className = "award-token";
      token.setAttribute("aria-hidden", "true");
      token.textContent = award.certificate ? "📜" : "⭐";
      card.appendChild(token);
    }

    var copy = document.createElement("span");
    copy.className = "badge-card-copy";
    var title = document.createElement("strong");
    title.textContent = award.badge || award.certificate || "نقطة إضافية";
    var level = levels.find(function (item) { return item.id === award.id; });
    var description = document.createElement("small");
    description.textContent = level ? "جائزة المستوى: " + level.name : "جائزة مكتسبة";
    copy.appendChild(title);
    copy.appendChild(description);
    card.appendChild(copy);
    return card;
  }

  function renderMap() {
    var list = document.getElementById("stage-list");
    list.textContent = "";
    list.className = "stage-list journey-route";
    list.setAttribute("aria-label", "مسار المستويات");
    document.getElementById("progress-copy").textContent =
      "أنهيت " + state.completed + " من " + levels.length + " مستويات";
    document.getElementById("score-card").textContent = "مجموع نقاطك: " + state.points + " ⭐";

    var gallery = document.getElementById("earned-awards");
    gallery.textContent = "";
    var hasVisibleAward = false;
    state.awards.forEach(function (award) {
      var card = createAwardCard(award);
      if (card) {
        gallery.appendChild(card);
        hasVisibleAward = true;
      }
    });
    if (!hasVisibleAward) gallery.textContent = "أكمل مستوى لتحصل على أول جائزة!";

    levels.forEach(function (level, index) {
      var unlocked = index <= state.completed;
      var done = index < state.completed;
      var button = document.createElement("button");
      button.type = "button";
      button.className = "stage-button";
      button.disabled = !unlocked;
      button.setAttribute("aria-label", "المستوى " + (index + 1) + ": " + level.name +
        (done ? "، مكتمل" : unlocked ? "، ابدأ" : "، مقفل"));

      var icon = document.createElement("span");
      icon.className = "stage-icon";
      icon.setAttribute("aria-hidden", "true");
      if (done) {
        icon.textContent = "✅";
      } else if (index === state.completed && unlocked) {
        icon.appendChild(createAvatarArt(state.character));
      } else {
        icon.textContent = unlocked ? level.icon : "🔒";
      }

      var copy = document.createElement("span");
      copy.className = "stage-copy";
      var title = document.createElement("strong");
      title.textContent = "المستوى " + (index + 1) + ": " + level.name;
      var subtitle = document.createElement("small");
      subtitle.textContent = done ? "أحسنت! أنهيت هذا المستوى" :
        unlocked ? "ابدأ المستوى للحصول على جائزته" : "أنهِ المستوى السابق لفتحه";
      var reward = document.createElement("small");
      reward.className = "stage-reward";
      reward.textContent = rewardDescription(level);
      copy.appendChild(title);
      copy.appendChild(subtitle);
      copy.appendChild(reward);

      var status = document.createElement("span");
      status.className = "stage-status";
      status.textContent = done ? "مكتمل" : unlocked ? "ابدأ ←" : "";
      button.appendChild(icon);
      button.appendChild(copy);
      button.appendChild(status);
      button.addEventListener("click", function () {
        if (unlocked) startLevel(index);
      });
      list.appendChild(button);
    });
  }

  function updateProgress(value) {
    var percentage = Math.max(0, Math.min(100, value));
    document.getElementById("progress-bar").style.width = percentage + "%";
    document.querySelector(".progress-track").setAttribute("aria-valuenow", String(Math.round(percentage)));
  }

  function startLevel(index) {
    state.level = index;
    state.item = 0;
    state.simulationOrder = null;
    state.correctAnswers = 0;
    state.levelHadMistake = false;
    state.answered = false;
    activityView.classList.remove("hidden");
    resultView.classList.add("hidden");
    document.getElementById("back-to-map").classList.remove("hidden");
    renderItem();
    showScreen("quiz");
  }

  function currentItem() {
    return levels[state.level].items[state.item];
  }

  function choiceText(choice) {
    return typeof choice === "string" ? choice : choice.label + ". " + choice.detail;
  }

  function showWelcome(name) {
    var welcomeMessage = document.getElementById("welcome-message");
    welcomeMessage.textContent = "أهلًا يا " + name + "، بدأت رحلتك في أبطال السلامة الرقمية!";
    welcomeMessage.classList.remove("hidden");
  }

  function renderItem() {
    var level = levels[state.level];
    var item = currentItem();
    state.answered = false;
    document.getElementById("question-count").textContent =
      "المستوى " + (state.level + 1) + " · " +
      (item.type === "simulation"
        ? "نشاط ترتيب الخطوات"
        : "السؤال " + (state.item + 1) + " من " + level.items.length);
    document.getElementById("question-text").textContent = item.prompt;
    var illustration = document.getElementById("question-illustration");
    illustration.classList.toggle("hidden", !item.illustration);
    if (item.illustration) {
      illustration.src = item.illustration;
      illustration.alt = item.illustrationAlt;
    } else {
      illustration.removeAttribute("src");
      illustration.alt = "";
    }
    updateProgress(item.type === "simulation" ? 0 : (state.item / level.items.length) * 100);
    document.getElementById("feedback").textContent = "";
    document.getElementById("feedback").className = "feedback";
    document.getElementById("next-button").classList.add("hidden");

    var answers = document.getElementById("answers");
    answers.textContent = "";
    if (item.type === "simulation") {
      renderSimulation(item, answers);
    } else if (item.type === "fill") {
      renderFill(item, answers);
    } else {
      renderChoices(item, answers);
    }
  }

  function renderChoices(item, container) {
    item.choices.forEach(function (choice, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "choice";
      var option = typeof choice === "string" ? { label: choice } : choice;
      if (option.detail) {
        var title = document.createElement("strong");
        title.textContent = option.label;
        var detail = document.createElement("small");
        detail.textContent = option.detail;
        button.appendChild(title);
        button.appendChild(detail);
      } else {
        button.textContent = option.label;
      }
      button.addEventListener("click", function () {
        submitAnswer(index === item.answer, button);
      });
      container.appendChild(button);
    });
  }

  function renderFill(item, container) {
    var row = document.createElement("div");
    row.className = "fill-row";
    var input = document.createElement("input");
    input.type = "text";
    input.autocomplete = "off";
    input.setAttribute("aria-label", "اكتب الإجابة");
    input.placeholder = "اكتب إجابتك هنا";
    var submit = document.createElement("button");
    submit.type = "button";
    submit.className = "primary-button";
    submit.textContent = "تحقق من الإجابة";
    submit.addEventListener("click", function () {
      var answer = normalizeAnswer(input.value);
      if (!answer) {
        document.getElementById("feedback").textContent = "اكتب إجابتك أولًا.";
        document.getElementById("feedback").className = "feedback bad";
        input.focus();
        return;
      }
      var correct = item.answer.some(function (expected) {
        return answer === normalizeAnswer(expected);
      });
      submitAnswer(correct, input);
      input.disabled = true;
      submit.disabled = true;
    });
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") submit.click();
    });
    row.appendChild(input);
    row.appendChild(submit);
    container.appendChild(row);
  }

  function normalizeAnswer(value) {
    return value.trim().toLocaleLowerCase("ar").replace(/[.!؟،؛]/g, "").replace(/\s+/g, " ");
  }

  function renderSimulation(item, container) {
    var intro = document.createElement("p");
    intro.className = "simulation-intro";
    intro.textContent = "رتّب الخطوات بالسحب أو بأزرار ↑ و↓، ثم تحقق من ترتيبك. هذه محاكاة تدريبية فقط.";
    container.appendChild(intro);

    var list = document.createElement("ol");
    list.className = "simulation-steps";
    if (!state.simulationOrder) {
      state.simulationOrder = item.steps.map(function (_, index) {
        return item.steps.length - index - 1;
      });
    }

    state.simulationOrder.forEach(function (stepIndex, position) {
      var row = document.createElement("li");
      row.className = "simulation-step";
      row.draggable = !state.answered;
      row.dataset.stepId = String(stepIndex);

      var number = document.createElement("span");
      number.className = "simulation-step-number";
      number.textContent = String(position + 1);
      number.setAttribute("aria-label", "الخطوة رقم " + (position + 1));

      var label = document.createElement("span");
      label.className = "simulation-step-label";
      label.textContent = item.steps[stepIndex];

      var controls = document.createElement("span");
      controls.className = "simulation-step-controls";
      var upButton = document.createElement("button");
      upButton.type = "button";
      upButton.className = "step-move-button";
      upButton.textContent = "↑";
      upButton.title = "نقل الخطوة إلى الأعلى";
      upButton.setAttribute("aria-label", "نقل الخطوة " + (position + 1) + " إلى الأعلى");
      upButton.disabled = state.answered || position === 0;
      upButton.addEventListener("click", function () {
        moveSimulationStep(position, -1);
      });
      var downButton = document.createElement("button");
      downButton.type = "button";
      downButton.className = "step-move-button";
      downButton.textContent = "↓";
      downButton.title = "نقل الخطوة إلى الأسفل";
      downButton.setAttribute("aria-label", "نقل الخطوة " + (position + 1) + " إلى الأسفل");
      downButton.disabled = state.answered || position === state.simulationOrder.length - 1;
      downButton.addEventListener("click", function () {
        moveSimulationStep(position, 1);
      });
      controls.appendChild(upButton);
      controls.appendChild(downButton);
      row.appendChild(number);
      row.appendChild(label);
      row.appendChild(controls);

      row.addEventListener("dragstart", function (event) {
        if (state.answered) {
          event.preventDefault();
          return;
        }
        event.dataTransfer.setData("text/plain", String(stepIndex));
        event.dataTransfer.effectAllowed = "move";
        row.classList.add("dragging");
      });
      row.addEventListener("dragend", function () {
        row.classList.remove("dragging");
      });
      row.addEventListener("dragover", function (event) {
        event.preventDefault();
        row.classList.add("drag-target");
      });
      row.addEventListener("dragleave", function () {
        row.classList.remove("drag-target");
      });
      row.addEventListener("drop", function (event) {
        event.preventDefault();
        row.classList.remove("drag-target");
        var draggedStep = Number(event.dataTransfer.getData("text/plain"));
        var fromPosition = state.simulationOrder.indexOf(draggedStep);
        var targetPosition = state.simulationOrder.indexOf(stepIndex);
        if (fromPosition < 0 || targetPosition < 0 || fromPosition === targetPosition) return;
        var insertAfterTarget = event.clientY >= row.getBoundingClientRect().top +
          row.getBoundingClientRect().height / 2;
        var movedStep = state.simulationOrder.splice(fromPosition, 1)[0];
        targetPosition = state.simulationOrder.indexOf(stepIndex);
        state.simulationOrder.splice(targetPosition + (insertAfterTarget ? 1 : 0), 0, movedStep);
        renderItem();
      });
      list.appendChild(row);
    });
    container.appendChild(list);

    var checkButton = document.createElement("button");
    checkButton.type = "button";
    checkButton.className = "primary-button simulation-check-button";
    checkButton.textContent = "تحقق من الترتيب";
    checkButton.disabled = state.answered;
    checkButton.addEventListener("click", function () {
      var correct = state.simulationOrder.every(function (stepIndex, index) {
        return stepIndex === index;
      });
      var feedback = document.getElementById("feedback");
      if (!correct) {
        state.levelHadMistake = true;
        feedback.textContent = "الترتيب غير صحيح. حاول تبديل الخطوات ثم تحقق مرة أخرى.";
        feedback.className = "feedback bad";
        playFeedbackSound(false);
        return;
      }

      state.answered = true;
      state.correctAnswers += 1;
      feedback.textContent = "ترتيب صحيح! أحسنت ⭐";
      feedback.className = "feedback good";
      playFeedbackSound(true);
      updateProgress(100);
      list.querySelectorAll("button").forEach(function (button) { button.disabled = true; });
      checkButton.disabled = true;
      var nextButton = document.getElementById("next-button");
      nextButton.textContent = "إنهاء المستوى واستلام الجائزة";
      nextButton.classList.remove("hidden");
    });
    container.appendChild(checkButton);
  }

  function moveSimulationStep(position, direction) {
    var destination = position + direction;
    if (state.answered || destination < 0 || destination >= state.simulationOrder.length) return;
    var movedStep = state.simulationOrder.splice(position, 1)[0];
    state.simulationOrder.splice(destination, 0, movedStep);
    renderItem();
  }

  function submitAnswer(correct, selectedButton) {
    if (state.answered) return;
    state.answered = true;
    var item = currentItem();
    var feedback = document.getElementById("feedback");
    var choiceButtons = document.querySelectorAll("#answers .choice");
    choiceButtons.forEach(function (button) { button.disabled = true; });
    if (correct) {
      state.correctAnswers += 1;
      if (selectedButton) selectedButton.classList.add("correct");
      feedback.textContent = "إجابة صحيحة! أحسنت ⭐";
      feedback.classList.add("good");
    } else {
      state.levelHadMistake = true;
      if (selectedButton) selectedButton.classList.add("incorrect");
      if (item.type === "choice" && choiceButtons[item.answer]) {
        choiceButtons[item.answer].classList.add("correct");
      }
      feedback.textContent = item.type === "fill"
        ? "الإجابة الصحيحة: " + item.answer[0] + "."
        : "إجابة غير صحيحة. الإجابة الصحيحة: " + choiceText(item.choices[item.answer]) + ".";
      feedback.classList.add("bad");
    }
    playFeedbackSound(correct);
    updateProgress(((state.item + 1) / levels[state.level].items.length) * 100);

    var next = document.getElementById("next-button");
    next.textContent = state.item === levels[state.level].items.length - 1
      ? "إنهاء المستوى واستلام الجائزة"
      : "السؤال التالي";
    next.classList.remove("hidden");
  }

  function finishLevel() {
    var level = levels[state.level];
    if (state.levelHadMistake) {
      renderMap();
      activityView.classList.add("hidden");
      resultView.classList.remove("hidden");
      document.getElementById("back-to-map").classList.add("hidden");
      document.getElementById("result-emoji").textContent = "🔁";
      document.getElementById("result-title").textContent = "أعد المستوى من جديد";
      document.getElementById("result-reward").textContent =
        "كانت هناك إجابة خاطئة واحدة على الأقل، لذلك لم تحصل على جائزة المستوى. حاول مرة أخرى!";
      document.getElementById("retry-level-button").classList.remove("hidden");
      return;
    }

    document.getElementById("retry-level-button").classList.add("hidden");
    var bonus = level.reward.bonus && state.correctAnswers === level.items.length ? level.reward.bonus : 0;
    var existingAward = state.awards.find(function (award) { return award.id === level.id; });
    var awardedNow = !existingAward;
    var award = existingAward;

    if (awardedNow) {
      award = {
        id: level.id,
        points: level.reward.points + bonus,
        badge: level.reward.badge || "",
        certificate: level.reward.certificate || "",
        bonus: bonus
      };
      state.points += award.points;
      state.awards.push(award);
      store("hero-cyber-points", String(state.points));
      store("hero-cyber-awards", JSON.stringify(state.awards));
    }

    state.completed = Math.max(state.completed, state.level + 1);
    store("hero-cyber-completed", String(state.completed));
    renderMap();
    activityView.classList.add("hidden");
    resultView.classList.remove("hidden");
    document.getElementById("back-to-map").classList.add("hidden");
    document.getElementById("result-emoji").textContent = state.completed === levels.length ? "🏆" : "🎉";
    document.getElementById("result-title").textContent = state.completed === levels.length
      ? "مبروك! أنهيت كل المستويات"
      : "أحسنت! أنهيت المستوى " + (state.level + 1);

    var pointSummary = level.reward.points + " نقاط";
    if (level.reward.bonus && award.bonus) {
      pointSummary += " + نقطة إضافية (" + award.points + " نقاط إجمالًا)";
    }
    var rewardText = awardedNow
      ? "حصلت على " + pointSummary + "."
      : "أنهيت المستوى مرة أخرى؛ سبق أن حصلت على جائزته، لذلك لم تُضف نقاط جديدة.";
    var labels = awardLabels(award);
    if (labels.length) rewardText += " وجائزتك: " + labels.join(" و") + ".";
    if (awardedNow && level.reward.bonus && !bonus) {
      rewardText += " أجب عن العبارات الثلاث كلها بشكل صحيح في محاولة أخرى لتحصل على النقطة الإضافية.";
    }
    var resultReward = document.getElementById("result-reward");
    resultReward.textContent = rewardText;
    var awardCard = createAwardCard(award);
    if (awardCard) resultReward.appendChild(awardCard);
  }

  function advance() {
    if (!state.answered) return;
    if (state.item < levels[state.level].items.length - 1) {
      state.item += 1;
      renderItem();
      return;
    }
    finishLevel();
  }

  document.querySelectorAll(".character-option").forEach(function (button) {
    button.addEventListener("click", function () {
      if (button.dataset.character !== state.character) resetGameProgress();
      state.character = button.dataset.character;
      state.characterChosen = true;
      store("hero-character", state.character);
      updateCharacter();
      updateTheme();
      document.getElementById("player-name").focus();
    });
  });

  document.getElementById("player-name").addEventListener("input", function (event) {
    state.name = event.currentTarget.value;
    document.getElementById("start-button").disabled =
      !state.characterChosen || !state.name.trim();
    updateStudentName();
  });

  document.getElementById("theme-toggle").addEventListener("click", function () {
    state.theme = state.theme === "dark" ? "light" : "dark";
    store("hero-theme", state.theme);
    updateTheme();
  });

  document.getElementById("sound-toggle").addEventListener("click", function () {
    state.muted = !state.muted;
    store("hero-muted", String(state.muted));
    updateSoundButton();
  });

  document.getElementById("start-button").addEventListener("click", function () {
    var enteredName = document.getElementById("player-name").value.trim();
    if (!state.characterChosen || !enteredName) return;
    state.name = enteredName;
    store("hero-name", state.name);
    updateStudentName();
    state.audioReady = true;
    showWelcome(state.name);
    renderMap();
    showScreen("map");
  });

  document.getElementById("change-character").addEventListener("click", function () {
    showScreen("welcome");
  });
  document.getElementById("back-to-map").addEventListener("click", function () {
    renderMap();
    showScreen("map");
  });
  document.getElementById("result-map-button").addEventListener("click", function () {
    renderMap();
    showScreen("map");
  });
  document.getElementById("retry-level-button").addEventListener("click", function () {
    startLevel(state.level);
  });
  document.getElementById("next-button").addEventListener("click", advance);

  var pointerGlowTimer;
  document.addEventListener("pointermove", function (event) {
    if (event.pointerType === "touch") return;
    document.documentElement.style.setProperty("--pointer-x", event.clientX + "px");
    document.documentElement.style.setProperty("--pointer-y", event.clientY + "px");
    document.body.classList.add("pointer-glow");
    window.clearTimeout(pointerGlowTimer);
    pointerGlowTimer = window.setTimeout(function () {
      document.body.classList.remove("pointer-glow");
    }, 550);
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", function () {
    document.body.classList.remove("pointer-glow");
  });

  updateCharacter();
  updateTheme();
  updateSoundButton();
}());
