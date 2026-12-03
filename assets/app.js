/* Parallax replay — renders recorded Claude API reviews. No API calls, no tracking. EN / 繁體中文. */
(function () {
  "use strict";
  var D = window.PARALLAX_DATA;
  var app = document.getElementById("app");

  // ---------- language ----------
  var L = {
    en: {
      htmlLang: "en", switchTo: "中文", switchLabel: "切換為中文",
      nav: { workbench: "Demo review", versions: "Revision history", evaluation: "Test results" },
      by: "by Bella AI Studio",
      titles: { home: "Parallax · spec review before development", workbench: "Demo review · Parallax", versions: "Revision history · Parallax", evaluation: "Test results · Parallax" },
      types: { conflict: "Conflict", gap: "Gap", ambiguity: "Ambiguity", undefined: "Undefined" },
      specs: { a: ["A · missing rule", "Save-failure rule left out on purpose"], b: ["B · complete", "Written to be complete"], c: ["C · contradiction", "Contradicts itself on purpose"] },
      suites: { "fresh-v1": ["v1 · first review", "version 1, first review", "Version 1 of the spec, reviewed for the first time"], "fresh-v2": ["v2 · first review", "version 2, first review", "Version 2 of the spec, reviewed for the first time"], "fresh-v3": ["v3 · first review", "version 3, first review", "Version 3 of the spec, reviewed for the first time"], "fresh-v4": ["v4 · first review", "version 4, first review", "Version 4 of the spec, reviewed for the first time"], rereview: ["v4 · re-review", "version 4, re-review", "Version 4 reviewed again, with the earlier review and the PM's decisions"] },
      missing: "Recorded reviews are missing. Run <code>npm run build:replay</code> in the engine folder.",
      home: {
        h1: "See your spec the way engineering and QA will.",
        lead: "Parallax reviews a feature spec before development and raises only the places where engineering and QA would build or test differently — then tracks each decision across versions.",
        cta1: "Open the demo review", cta2: "How it was tested",
        figLabel: "One sentence, two readings", from: "From a Watchlist spec",
        quote: "“The row moves to the new position and the new order is saved.”",
        ask: "The save fails. What does the user see?",
        eng: "Engineering builds", engText: "Keeps the new order on screen. No rollback.",
        qa: "QA tests", qaText: "Expects the row to snap back with an error.",
        same: "Same sentence, two products. Parallax asks you to decide once — before either is built.",
        tested: "Tested before it was built",
        tested1: "In testing, Echo caught most of the problems planted in the sample specs and learned not to pile questions onto a spec that was already complete. It is not right every time: it missed problems in testing too.",
        tested2: "That is why every issue quotes the spec it came from, and you make the call.",
        costLabel: "Per review", fullResults: "See the full test results →",
        sample: "Fictional specs, an answer key written before each round, blind reviewers. Small sample: 3 specs, 12 blind reviews, then 30 reviews through the Claude API.",
        step: "Step",
        st1: ["Paste a spec", "A PRD, a user story or a single feature. Any language."],
        st2: ["Echo finds the forks", "Only where two readings change the build or the test — and only if it could lose data, move money wrong, mislead the user or change the main flow."],
        st3: ["You decide, it keeps track", "Pick an option, write it back, run the next version. Echo marks what is resolved and catches what the fix broke."],
      },
      wb: {
        pick: "Choose a recorded review", intro: "Pick a sample spec, which version of it and which AI model to see the review the AI actually gave (recorded in advance; nothing is sent to the AI live).", spec: "Sample spec", version: "Spec version · review", model: "AI model", mode: "Mode",
        replay: "Replay", live: "Live · soon", liveTip: "Coming soon: run your own spec with an invite code",
        ready: "Ready for Dev", needs: function (n) { return "Needs decisions: " + n; },
        forEng: function (n) { return n + " for engineering"; },
        chip: function (n, t) { return n + " " + t; },
        specHead: function (v) { return "Spec · version " + v; },
        hl: "Highlights link to issues", noHl: "Nothing highlighted",
        langNote: "",
        earlier: "Earlier issues and PM decisions", decisions: "The decisions the PM gave Echo",
        noIssues: "No decisions needed from the PM.",
        noIssuesSub: "Nothing here would make engineering and QA build or test differently on data, money, user trust or the main flow. Small points stay with engineering, each with a suggested default.",
        fromSpec: "From the spec", why: "Why it matters", options: "Options", rule: "Rule to add",
        engDecide: "Engineering can decide", def: "Default:", fine: "Checked and fine", raw: "Full reply from the model",
        by: function (m, v, d) { return "Reviewed by Echo · Claude " + m + " · skill v" + v + " · recorded " + d; },
        cost: "Cost", time: "Time", tokens: "Tokens", tin: "in", tout: "out",
        key: function (p, n) { return "Answer key " + p + "/" + n + ":"; },
      },
      ver: {
        sub: "Drag to Reorder Watchlist Rows · Spec B", h1: "Four versions to Ready for Dev",
        lead: "Each version was reviewed by a fresh Echo that saw only the spec, the earlier review and the PM's decisions.",
        needs: function (n) { return "Needs decisions: " + n; }, ready: "Ready for Dev", reReview: "Echo v1.2 · re-review",
        v1i: "Which order to roll back to when a save that was already replaced fails", fixed: "Fixed in v2",
        v1n: "The author had called this spec complete. Echo found the gap anyway.",
        v2i: "A device with an old copy can overwrite symbols added on another device", decided: "PM decided",
        minor: "Minor", v2m: "Save failure during a second drag · which tooltip wins", moved: "Moved to “Engineering can decide” in v1.2",
        decision: "Decision:", v2d: "the user's action wins, after a dialog warning that the other device's changes will be overwritten.",
        broke: "The fix broke something",
        v3c: "The new dialog rule was added, but “the order saved last wins” was left in",
        v3a: "Does a second browser tab count as another device?",
        decisions: "Decisions:", v3d: "check before every save and remove “last save wins”; every tab or window counts as a device.",
        replay1: "Replay version 1 on the Claude API →", replay2: "Replay version 2 on the Claude API →",
        replay3: "Replay version 3 on the Claude API →",
        resolved: "Resolved", newIssues: "New issues",
        v4n: "Each Resolved status quotes the new spec text that settles it. Small items stay with engineering, each with a suggested default. Re-run on Claude Sonnet 5.5 through the API: same verdict.",
        replay4: "Replay the re-review →",
      },
      ev: {
        h1: "Catching gaps was easy. Knowing what to ask was the work.",
        lead: "In the blind rounds Echo found every planted problem from the start; on the real API, Sonnet still missed one. Three more rounds went into getting it to stop asking questions a PM doesn't need to answer. A fifth round put two models through the real Claude API to pick the one Parallax runs on.",
        m1: ["Three fictional specs", "The same Watchlist feature: one missing its save-failure rule, one complete, one contradicting itself."],
        m2: ["Answer key first", "Written before every round: what must be raised, and what must not."],
        m3: ["Blind reviewers", "A fresh Echo per spec per round, seeing only the skill and the spec."],
        r14: "Rounds 1–4 · tuning the skill",
        cols: ["Round", "Skill change", "Planted caught", "Low-value PM questions", "Complete spec"],
        rows: [
          ["v1.0 · one rule: raise only what changes the build or the test", "2 / 2", "1", "Found a real gap the author missed", ""],
          ["v1.1 · one decision, one issue", "2 / 2", "2", "Not ready", "bad"],
          ["v1.2 · impact bar + “Engineering can decide”", "2 / 2", "0", "Not ready — two real issues", ""],
          ["v1.2 · re-review with PM decisions", "5 / 5 statuses", "0", "Ready for Dev", "good"],
        ],
        r5: "Round 5 · Claude API, two models, same 9 reviews",
        r5sub: "Version 3 first review, version 4 first review, and version 4 re-review with each model's own earlier review and the PM's decisions. Skill v1.2 sent as a cached system prompt.",
        rChecks: "Answer-key checks passed", rIssues: "PM questions per review, specs A and C", rB: "Complete spec B judged Ready for Dev",
        rCost: "Cost per review", rTime: "Time per review",
        star: "* Haiku ran before the output limit was raised, so each of its reviews was cut off once and retried. Its real cost and time are lower.",
        pickH: "Parallax runs on Sonnet 5.5.",
        pick: "Haiku found the planted problems too, but kept raising implementation details as PM decisions — four on a spec that was finished. A reviewer that makes a good spec look broken costs more trust than ten times the price. Haiku stays a candidate for a cheap first pass.",
        compare: "Compare them on spec B →", compareNote: "(switch the model in the demo review)",
        sk: {
          h: "How the skill was shaped",
          lead: "Echo's whole behaviour comes from one skill file: a set of written instructions sent to the model with every spec. It went through three versions, and each change came from something a test round showed.",
          cols: ["Version", "What changed", "Why"],
          rows: [
            ["v1.0", "One rule: raise only what would make engineering and QA build or test differently.", "The starting point. It caught every planted problem, and also a real gap the spec author had missed."],
            ["v1.1", "One decision, one issue. Draft rules in plain sentences.", "A knock-on effect of one conflict was raised as a separate issue, and suggestions were padded with polish."],
            ["v1.2", "An impact bar (data, money, misleading the user, main flow), an “Engineering can decide” list with suggested defaults, and a re-review mode that checks earlier issues against the PM's decisions.", "On a complete spec it still asked about things like which tooltip wins. Those are real but small, and they belong to engineering."],
          ],
          link: "Read the skill (v1.2) on GitHub →",
        },
        l1: ["One rule isn't enough", "“Different build or different test” still let through tooltip-precedence questions. An impact bar — data, money, user trust, main flow — kept those for engineering."],
        l2: ["Fixes need review too", "Applying a decision left an old rule in place. Two blind reviewers caught the contradiction; on the API, Sonnet also caught a new one: a device's own in-flight save could trigger the “changed on another device” dialog."],
        l3: ["Reasoning tokens are real tokens", "Both models think before they answer, and that counts toward the output limit: a 1,500-token review used 5,000–10,000. The first runs were cut off until the limit went to 16,000 and every reply's stop reason was checked."],
        limits: "Limits: 3 specs, 1 feature, 12 blind reviews and 30 API reviews, one run per model. Specs, answer keys and every review are in the project repository.",
      },
    },
    zh: {
      htmlLang: "zh-Hant-TW", switchTo: "EN", switchLabel: "Switch to English",
      nav: { workbench: "審查示範", versions: "改版歷程", evaluation: "測試結果" },
      by: "Bella AI Studio 出品",
      titles: { home: "Parallax · 開發前的規格審查", workbench: "審查示範 · Parallax", versions: "改版歷程 · Parallax", evaluation: "測試結果 · Parallax" },
      types: { conflict: "衝突", gap: "缺漏", ambiguity: "歧義", undefined: "未定義" },
      specs: { a: ["A · 缺規則", "刻意漏掉儲存失敗規則"], b: ["B · 完整", "寫成完整版"], c: ["C · 有矛盾", "刻意自相矛盾"] },
      suites: { "fresh-v1": ["第 1 版 · 初審", "第 1 版，初次審查", "規格第 1 版，第一次審查"], "fresh-v2": ["第 2 版 · 初審", "第 2 版，初次審查", "規格第 2 版，第一次審查"], "fresh-v3": ["第 3 版 · 初審", "第 3 版，初次審查", "規格第 3 版，第一次審查"], "fresh-v4": ["第 4 版 · 初審", "第 4 版，初次審查", "規格第 4 版，第一次審查"], rereview: ["第 4 版 · 重審", "第 4 版，重審", "規格第 4 版再審一次，帶入上次的審查和 PM 的決定"] },
      missing: "找不到審查紀錄。請在 engine 資料夾執行 <code>npm run build:replay</code>。",
      home: {
        h1: "用工程和 QA 的眼睛，看你的規格。",
        lead: "Parallax 在開發前審查功能規格，只指出工程和 QA 會做出不同東西、測出不同結果的地方，並且在每一版之間追蹤每個決定。",
        cta1: "打開示範審查", cta2: "怎麼測試的",
        figLabel: "同一句話，兩種解讀", from: "摘自 Watchlist 規格",
        quote: "「該列移到新位置，新的排序會被儲存。」",
        ask: "如果儲存失敗，使用者會看到什麼？",
        eng: "工程會做成", engText: "畫面保留新排序，不會回復。",
        qa: "QA 會測成", qaText: "預期該列彈回原位並顯示錯誤。",
        same: "同一句話，做出兩種產品。Parallax 請你在任何一邊動工前，先決定一次。",
        tested: "上線前先測過",
        tested1: "Echo 在測試中抓到了大部分刻意埋的問題，也學會不對寫完整的規格亂問，但它不是每次都對，測試中也漏過問題。",
        tested2: "所以每個問題都附上規格原文，最後由你判斷。",
        costLabel: "每份審查", fullResults: "看完整測試結果 →",
        sample: "虛構規格、每輪開始前先寫好的答案卷、盲測審查者。樣本很小：3 份規格、12 次盲測審查，再加上 30 次 Claude API 審查。",
        step: "步驟",
        st1: ["貼上規格", "PRD、User Story 或單一功能都可以，任何語言。"],
        st2: ["Echo 找出分岔點", "只提出兩種解讀會改變開發或測試的地方，而且只限可能遺失資料、算錯錢、誤導使用者或改變主流程的情況。"],
        st3: ["你來決定，它幫你記", "選一個選項、寫回規格、跑下一版。Echo 會標出已解決的問題，也會抓出修改帶來的新問題。"],
      },
      wb: {
        pick: "選擇一份審查紀錄", intro: "選一份範例規格、它的版本和 AI 模型，就能看到 AI 當時真實的審查結果（事先跑好的紀錄，不會即時呼叫 AI）。", spec: "範例規格（Spec）", version: "規格版本 · 審查方式", model: "AI 模型", mode: "模式",
        replay: "重播", live: "即時 · 即將推出", liveTip: "即將推出：用邀請碼審查你自己的規格",
        ready: "可以開發 · Ready for Dev", needs: function (n) { return "需要決定：" + n + " 項"; },
        forEng: function (n) { return n + " 項交給工程"; },
        chip: function (n, t) { return n + " 個" + t; },
        specHead: function (v) { return "規格 · 第 " + v + " 版"; },
        hl: "標記可連到對應問題", noHl: "沒有標記",
        langNote: "規格與審查內容是模型的英文原文，保留原樣不翻譯。",
        earlier: "先前的問題與 PM 決定", decisions: "PM 提供給 Echo 的決定",
        noIssues: "沒有需要 PM 決定的事。",
        noIssuesSub: "沒有任何地方會讓工程和 QA 在資料、金額、使用者信任或主流程上做出或測出不同結果。小細節交給工程，每項都附建議預設。",
        fromSpec: "規格原文", why: "為什麼重要", options: "選項", rule: "決定後要補上的規則",
        engDecide: "工程可自行決定", def: "預設：", fine: "已確認沒問題", raw: "模型的完整回覆",
        by: function (m, v, d) { return "由 Echo 審查 · Claude " + m + " · skill v" + v + " · 紀錄於 " + d; },
        cost: "費用", time: "時間", tokens: "Tokens", tin: "輸入", tout: "輸出",
        key: function (p, n) { return "答案卷 " + p + "/" + n + "："; },
      },
      ver: {
        sub: "Watchlist 拖曳排序 · 規格 B", h1: "四個版本，走到可以開發",
        lead: "每一版都由全新的 Echo 審查，它只看得到規格、上一次的審查和 PM 的決定。",
        needs: function (n) { return "需要決定：" + n + " 項"; }, ready: "可以開發 · Ready for Dev", reReview: "Echo v1.2 · 重審",
        v1i: "已被取代的儲存失敗時，要回復到哪一個排序", fixed: "v2 已修正",
        v1n: "作者原本認為這份規格已經完整，Echo 還是找到了缺漏。",
        v2i: "持有舊資料的裝置，可能覆蓋掉其他裝置新增的商品", decided: "PM 已決定",
        minor: "次要", v2m: "第二次拖曳時儲存失敗 · 兩個提示同時出現時顯示哪個", moved: "v1.2 起移到「工程可自行決定」",
        decision: "決定：", v2d: "以使用者當下的操作為準，但先跳出彈窗，提醒會覆蓋其他裝置的變更。",
        broke: "修正反而弄壞了別的地方",
        v3c: "新增了彈窗規則，卻留下了「最後儲存者為準」的舊規則",
        v3a: "第二個瀏覽器分頁算不算另一個裝置？",
        decisions: "決定：", v3d: "每次儲存前都檢查，並刪除「最後儲存者為準」；每個分頁或視窗都算一個裝置。",
        replay1: "在 Claude API 上重播第 1 版 →", replay2: "在 Claude API 上重播第 2 版 →",
        replay3: "在 Claude API 上重播第 3 版 →",
        resolved: "已解決", newIssues: "新問題",
        v4n: "每個「已解決」都引用了新規格中解決它的那段文字。小細節交給工程，每項都附建議預設。透過 API 用 Claude Sonnet 5.5 重跑，結論相同。",
        replay4: "重播這次重審 →",
      },
      ev: {
        h1: "抓到缺漏很容易，知道該問什麼才是真功夫。",
        lead: "盲測時 Echo 從第一輪就抓到所有埋好的問題；接上真正的 API 後，Sonnet 仍漏掉過一個。接下來三輪，都在讓它不要再問 PM 不需要回答的問題。第五輪則透過真正的 Claude API 讓兩個模型對決，選出 Parallax 要用的模型。",
        m1: ["三份虛構規格", "同一個 Watchlist 功能：一份缺少儲存失敗規則、一份完整、一份自相矛盾。"],
        m2: ["先寫答案卷", "每一輪開始前寫好：哪些一定要提出、哪些不該提出。"],
        m3: ["盲測審查者", "每份規格、每一輪都用全新的 Echo，只看得到 skill 和規格。"],
        r14: "第 1–4 輪 · 調整 skill",
        cols: ["輪次", "Skill 的調整", "埋好的問題", "低價值 PM 問題", "完整規格"],
        rows: [
          ["v1.0 · 一條規則：只提出會改變開發或測試的地方", "2 / 2", "1", "找到作者沒發現的真缺漏", ""],
          ["v1.1 · 一個決定，一個問題", "2 / 2", "2", "未達可開發", "bad"],
          ["v1.2 · 影響門檻 +「工程可自行決定」", "2 / 2", "0", "未達可開發：兩個真問題", ""],
          ["v1.2 · 帶著 PM 決定重審", "5 / 5 狀態正確", "0", "可以開發", "good"],
        ],
        r5: "第 5 輪 · Claude API，兩個模型，同樣 9 份審查",
        r5sub: "第 3 版初次審查、第 4 版初次審查，以及第 4 版重審（附上各模型自己先前的審查和 PM 的決定）。Skill v1.2 以快取的 system prompt 傳送。",
        rChecks: "通過的答案卷檢查", rIssues: "每份審查的 PM 問題數（規格 A、C）", rB: "完整規格 B 判為可以開發",
        rCost: "每份審查費用", rTime: "每份審查時間",
        star: "* Haiku 是在提高輸出上限之前跑的，每份審查都被截斷一次再重試，所以實際費用和時間更低。",
        pickH: "Parallax 使用 Sonnet 5.5。",
        pick: "Haiku 也抓到了埋好的問題，但會一直把實作細節當成 PM 要決定的事，連已經完成的規格都列了四個問題。一個會讓好規格看起來有問題的審查工具，失去的信任比十倍的價差還貴。Haiku 保留作為便宜的初步掃描候選。",
        compare: "在規格 B 上比較它們 →", compareNote: "（在審查示範切換模型）",
        sk: {
          h: "Skill 是怎麼改出來的",
          lead: "Echo 的所有行為都來自一份 skill 檔案，也就是每次審查時跟著規格一起送給模型的指示。它改了三版，每一次修改都來自某一輪測試發現的問題。",
          cols: ["版本", "改了什麼", "為什麼改"],
          rows: [
            ["v1.0", "一條規則：只提出會讓工程和 QA 做出或測出不同結果的地方。", "起點。它抓到所有埋好的問題，還找到一個規格作者自己沒發現的真缺漏。"],
            ["v1.1", "一個決定只算一個問題；建議的規則改用白話句子。", "同一個衝突的連帶影響被拆成另一個問題，建議裡也混進了潤飾類的意見。"],
            ["v1.2", "加上影響門檻（資料、金額、誤導使用者、主流程）、附建議預設的「工程可自行決定」清單，以及帶入 PM 決定的重審模式。", "面對完整規格，它還是會問「哪個提示優先」這類問題。這些是真的，但很小，應該交給工程決定。"],
          ],
          link: "在 GitHub 上看 skill 原文（v1.2）→",
        },
        l1: ["一條規則不夠", "「會改變開發或測試」這條規則，還是會放過「哪個提示優先」這類問題。加上影響門檻（資料、金額、使用者信任、主流程）後，這些就交給工程。"],
        l2: ["修正也需要審查", "套用決定時留下了一條舊規則，兩位盲測審查者都抓到這個矛盾。透過 API 時，Sonnet 還抓到一個新問題：裝置自己進行中的儲存，可能觸發「已在其他裝置變更」的彈窗。"],
        l3: ["思考也算 token", "兩個模型回答前都會先思考，這也算進輸出上限：一份約 1,500 token 的審查實際用了 5,000–10,000。前幾次執行都被截斷，直到上限提高到 16,000，並檢查每一次回覆的停止原因。"],
        limits: "限制：3 份規格、1 個功能、12 次盲測審查和 30 次 API 審查，每個模型各跑一次。規格、答案卷和每一份審查都在專案 repo 裡。",
      },
    },
  };
  var lang = "en";
  try { lang = localStorage.getItem("parallax-lang") || ""; } catch (e) { lang = ""; }
  if (lang !== "en" && lang !== "zh") lang = /^zh/i.test(navigator.language || "") ? "zh" : "en";
  function T() { return L[lang]; }

  // ---------- helpers ----------
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function inline(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[\s(])\*([^*\s][^*]*)\*(?=[\s).,;:]|$)/g, "$1<em>$2</em>");
  }
  function typeKey(t) {
    t = String(t || "").toLowerCase();
    if (t.indexOf("conflict") === 0) return "conflict";
    if (t.indexOf("ambig") === 0) return "ambiguity";
    if (t.indexOf("undefined") === 0) return "undefined";
    return "gap";
  }
  function money(n) { return "$" + n.toFixed(n < 0.1 ? 3 : 2); }
  function secs(ms) { return (ms / 1000).toFixed(0) + " s"; }

  /** Markdown subset: headings, nested lists, quotes, notification blocks, paragraphs. */
  function md(src) {
    var lines = String(src).replace(/\r/g, "").split("\n");
    var out = [];
    var stack = [];
    var notif = null;
    function closeLists(toIndent) {
      while (stack.length && stack[stack.length - 1].indent >= toIndent) out.push("</li></" + stack.pop().tag + ">");
    }
    function closeNotif() { if (notif) { out.push('<div class="notif">' + notif.join("") + "</div>"); notif = null; } }
    lines.forEach(function (raw) {
      var line = raw.replace(/\s+$/, "");
      if (!line.trim()) { closeNotif(); return; }
      var nm = line.match(/^(Notification|Title|Description|Buttons):\s*(.*)$/);
      if (nm) {
        closeLists(0);
        if (nm[1] === "Notification") closeNotif();
        notif = notif || [];
        notif.push("<div><span>" + nm[1] + ":</span> " + inline(nm[2]) + "</div>");
        return;
      }
      closeNotif();
      var h = line.match(/^(#{1,4})\s+(.*)$/);
      if (h) { closeLists(0); var lvl = Math.min(h[1].length, 3); out.push("<h" + lvl + ">" + inline(h[2]) + "</h" + lvl + ">"); return; }
      var q = line.match(/^>\s?(.*)$/);
      if (q) { closeLists(0); out.push("<blockquote>" + inline(q[1]) + "</blockquote>"); return; }
      var li = line.match(/^(\s*)([*-]|\d+\.)\s+(.*)$/);
      if (li) {
        var indent = li[1].length;
        var tag = /\d/.test(li[2]) ? "ol" : "ul";
        var top = stack[stack.length - 1];
        if (!top || indent > top.indent) { out.push("<" + tag + "><li>"); stack.push({ indent: indent, tag: tag }); }
        else { closeLists(indent + 1); out.push("</li><li>"); }
        out.push(inline(li[3]));
        return;
      }
      if (stack.length && /^\s+/.test(line)) { out.push(" " + inline(line.trim())); return; }
      closeLists(0);
      out.push("<p>" + inline(line) + "</p>");
    });
    closeNotif();
    closeLists(0);
    return out.join("");
  }

  function getQuery() {
    var h = location.hash.replace(/^#\/?/, "");
    var parts = h.split("?");
    var q = {};
    (parts[1] || "").split("&").forEach(function (kv) {
      if (!kv) return;
      var p = kv.split("=");
      q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || "");
    });
    return { route: parts[0] || "", q: q };
  }
  function model(id) {
    for (var i = 0; i < D.models.length; i++) if (D.models[i].id === id || D.models[i].id.indexOf(id) >= 0) return D.models[i];
    return D.models[0];
  }

  // ---------- Home ----------
  function home() {
    var t = T().home;
    var son = model("sonnet");
    var perReview = son ? modelStats(son).perReview : 0.055;
    function step(n, s, extra) { return '<div><div class="small muted"' + (extra ? ' style="display:flex;align-items:center;gap:8px"' : "") + ">" + t.step + " " + n + (extra || "") + "</div><h3>" + s[0] + "</h3><p>" + s[1] + "</p></div>"; }
    return '<div class="page">' +
      '<section class="hero" aria-label="Parallax"><div class="hero-copy">' +
      "<h1>" + t.h1 + "</h1>" +
      '<p class="lead">' + t.lead + "</p>" +
      '<div class="actions"><a class="btn primary" href="#/workbench">' + t.cta1 + '</a><a class="btn" href="#/evaluation">' + t.cta2 + "</a></div>" +
      "</div>" +
      '<figure class="card fork" aria-label="' + t.figLabel + '">' +
      '<div class="small muted">' + t.from + "</div>" +
      "<blockquote>" + t.quote + "</blockquote>" +
      '<div style="font-weight:500">' + t.ask + "</div>" +
      '<div class="two">' +
      '<div class="reading"><div class="who" style="color:var(--indigo)"><span class="ring"></span>' + t.eng + "</div><div>" + t.engText + "</div></div>" +
      '<div class="reading"><div class="who" style="color:var(--asagi-text)"><span class="ring" style="color:var(--asagi)"></span>' + t.qa + "</div><div>" + t.qaText + "</div></div>" +
      "</div>" +
      '<div class="muted" style="font-size:14px;line-height:22px">' + t.same + "</div>" +
      "</figure></section>" +
      '<section style="display:flex;flex-direction:column;gap:20px">' +
      '<div class="card tested"><div class="tested-copy"><h2>' + t.tested + "</h2><p>" + t.tested1 + "</p><p>" + t.tested2 + '</p><a href="#/evaluation">' + t.fullResults + "</a></div>" +
      '<div class="stat"><div class="stat-label">' + t.costLabel + "</div><b>" + money(perReview) + (lang === "zh" ? ' <small>≈ NT$' + Math.round(perReview * 32 * 10) / 10 + "</small>" : "") + "</b><span>Claude Sonnet 5.5</span></div></div>" +
      '<div class="small muted">' + t.sample + "</div>" +
      "</section>" +
      '<section class="steps">' +
      step(1, t.st1) +
      step(2, t.st2, ' <span class="chip undefined" style="padding:1px 8px"><span class="echo-dot" style="width:16px;height:16px;font-size:10px;background:#fff">E</span>Echo</span>') +
      step(3, t.st3) +
      "</section></div>";
  }

  // ---------- Workbench ----------
  var state = { spec: "b", suite: "fresh-v4", model: "claude-sonnet-5-5" };

  function quoteFragments(issue) {
    var frags = [];
    issue.fields.forEach(function (f) {
      if (!/^quote/i.test(f.key)) return;
      var re = /["“]([^"”]+)["”]/g, m;
      while ((m = re.exec(f.text))) {
        m[1].split(/…|\.\.\.|\.\s+(?=[A-Z])/).forEach(function (part) {
          part = part.trim().replace(/[.,;:]$/, "");
          if (part.length >= 14) frags.push(part);
        });
      }
    });
    return frags;
  }
  function quotesOf(issue) {
    var qs = [];
    issue.fields.forEach(function (f) {
      if (!/^quote/i.test(f.key)) return;
      var re = /["“]([^"”]+)["”]/g, m, found = false;
      while ((m = re.exec(f.text))) { qs.push(m[1]); found = true; }
      if (!found) qs.push(f.text);
    });
    return qs;
  }

  /** Wrap the first occurrence of each fragment in the spec with a mark linked to its issue. */
  function highlight(root, issues) {
    issues.forEach(function (issue) {
      var kind = typeKey(issue.type);
      var tagged = false;
      quoteFragments(issue).forEach(function (frag) {
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
        var node;
        while ((node = walker.nextNode())) {
          if (node.parentNode.closest && node.parentNode.closest("mark")) continue;
          var idx = node.nodeValue.indexOf(frag);
          if (idx < 0) continue;
          var after = node.splitText(idx);
          after.splitText(frag.length);
          var mark = document.createElement("mark");
          mark.className = "hl " + kind;
          mark.setAttribute("data-issue", issue.id);
          mark.title = issue.id + " · " + issue.title;
          after.parentNode.replaceChild(mark, after);
          mark.appendChild(after);
          if (!tagged) {
            var sup = document.createElement("sup");
            sup.className = "sg " + kind;
            sup.textContent = issue.id;
            mark.parentNode.insertBefore(sup, mark.nextSibling);
            tagged = true;
          }
          break;
        }
      });
    });
  }

  function fieldByKey(issue, re) { return issue.fields.filter(function (f) { return re.test(f.key); }); }

  function issueCard(issue) {
    var t = T().wb;
    var kind = typeKey(issue.type);
    var q = fieldByKey(issue, /^question/i)[0];
    var why = fieldByKey(issue, /^why/i)[0];
    var opts = fieldByKey(issue, /^options?/i)[0];
    var draft = fieldByKey(issue, /^draft/i)[0];
    var quotes = quotesOf(issue);
    var h = '<article class="card issue" id="issue-' + esc(issue.id) + '">' +
      '<div class="issue-head"><span class="chip ' + kind + '">' + esc(issue.id) + " · " + T().types[kind] + '</span><h3 lang="en">' + inline(issue.title) + "</h3></div>";
    if (q) h += '<div class="question" lang="en">' + inline(q.text) + "</div>";
    if (quotes.length) {
      h += '<div><div class="field-label">' + t.fromSpec + '</div><div class="quotes" lang="en">' +
        quotes.map(function (x) { return '<button type="button" data-goto="' + esc(issue.id) + '">“' + inline(x) + "”</button>"; }).join("") +
        "</div></div>";
    }
    if (why) h += '<div><div class="field-label">' + t.why + '</div><div class="why md" lang="en">' + md(why.text) + "</div></div>";
    if (opts) h += '<div><div class="field-label">' + t.options + '</div><div class="options md" lang="en">' + md(opts.text) + "</div></div>";
    if (draft) {
      var note = draft.key.replace(/^draft rule once decided\s*/i, "").replace(/^\(|\)$/g, "");
      h += '<div class="draft"><b>' + t.rule + (note ? ' · <span lang="en">' + esc(note) + "</span>" : "") + '</b><br><span lang="en">' + inline(draft.text) + "</span></div>";
    }
    return h + "</article>";
  }

  function workbench(q) {
    var L0 = T(), t = L0.wb;
    if (q.spec) state.spec = q.spec;
    if (q.run) state.suite = q.run;
    if (q.model) state.model = model(q.model).id;
    var m = model(state.model);
    var r = m.reviews[state.suite + "-" + state.spec];
    if (!r) {
      var keys = Object.keys(m.reviews);
      var k0 = keys.filter(function (k) { return k.slice(-1) === state.spec; })[0] || keys[0];
      state.suite = k0.slice(0, -2); state.spec = k0.slice(-1);
      r = m.reviews[k0];
    }
    var sp = L0.specs[state.spec];
    var su = L0.suites[state.suite];
    var vNum = { "fresh-v1": 1, "fresh-v2": 2, "fresh-v3": 3 }[state.suite] || 4;
    var specText = D.specText[state.spec]["v" + vNum];
    var title = (specText.match(/^#\s+(.*)$/m) || [, "Spec"])[1];

    var counts = {};
    r.issues.forEach(function (i) { var k = typeKey(i.type); counts[k] = (counts[k] || 0) + 1; });
    var verdictRest = r.verdict.replace(/\*\*/g, "").replace(/^(ready for dev|needs decisions:\s*\d+)[.:]?\s*/i, "");
    verdictRest = verdictRest.charAt(0).toUpperCase() + verdictRest.slice(1);

    function seg(name, items, current) {
      return '<div class="seg" role="group" aria-label="' + name + '">' + items.map(function (it) {
        return '<button type="button" data-set="' + it.set + '" data-val="' + esc(it.val) + '" aria-pressed="' + (it.val === current) + '"' + (it.title ? ' title="' + esc(it.title) + '"' : "") + (it.disabled ? " disabled" : "") + ">" + esc(it.label) + "</button>";
      }).join("") + "</div>";
    }

    var h = '<div class="page wide">';
    h += '<p class="small muted">' + t.intro + "</p>";
    h += '<section class="controls" aria-label="' + t.pick + '">' +
      '<div class="control"><span class="label">' + t.spec + "</span>" + seg(t.spec, D.specs.map(function (s) { return { set: "spec", val: s.id, label: L0.specs[s.id][0], title: L0.specs[s.id][1] }; }), state.spec) + "</div>" +
      '<div class="control"><span class="label">' + t.version + "</span>" + seg(t.version, D.suites.map(function (s) { return { set: "suite", val: s.id, label: L0.suites[s.id][0], title: L0.suites[s.id][2], disabled: !m.reviews[s.id + "-" + state.spec] }; }), state.suite) + "</div>" +
      '<div class="control"><span class="label">' + t.model + "</span>" + seg(t.model, D.models.map(function (x) { return { set: "model", val: x.id, label: x.label }; }), m.id) + "</div>" +
      "</section>";

    h += '<section class="card summary"><div class="text">' +
      '<div class="small muted"><span lang="en">' + esc(title) + "</span> · " + (lang === "zh" ? "範例規格 " + state.spec.toUpperCase() + "（" + sp[1] + "）· " + su[1] : "Sample spec " + state.spec.toUpperCase() + " (" + sp[1].toLowerCase() + ") · " + su[1]) + "</div>" +
      "<h1" + (r.ready ? ' class="ready"' : "") + ">" + (r.ready ? t.ready : t.needs(r.issues.length)) + "</h1>" +
      (verdictRest ? '<div class="why" lang="en">' + inline(verdictRest) + "</div>" : "") +
      (t.langNote ? '<div class="small muted" style="margin-top:4px">' + t.langNote + "</div>" : "") +
      '</div><div class="chips">' +
      ["conflict", "gap", "ambiguity", "undefined"].filter(function (k) { return counts[k]; }).map(function (k) {
        return '<span class="chip ' + k + '">' + t.chip(counts[k], L0.types[k]) + "</span>";
      }).join("") +
      '<span class="chip minor">' + t.forEng(r.engineering.length) + "</span>" +
      "</div></section>";

    h += '<div class="bench">';
    h += '<section class="card spec" aria-label="' + t.spec + '"><div class="spec-head"><h2>' + t.specHead(vNum) + '</h2><span class="small muted">' + (r.issues.length ? t.hl : t.noHl) + '</span></div><div class="md" id="spec-body" lang="en">' + md(specText) + "</div></section>";

    h += '<section class="findings">';
    if (r.earlier) {
      h += '<section class="card earlier"><h2>' + t.earlier + '</h2><div class="md" lang="en">' + md(r.earlier) + "</div>" +
        '<details style="margin-top:10px"><summary class="small muted">' + t.decisions + '</summary><div class="md" style="margin-top:8px" lang="en">' + md(D.decisions) + "</div></details></section>";
    }
    if (!r.issues.length) {
      h += '<div class="card no-issues"><span class="tick" aria-hidden="true">✓</span><div><div style="font-weight:500">' + t.noIssues + '</div><div class="small muted">' + t.noIssuesSub + "</div></div></div>";
    }
    r.issues.forEach(function (i) { h += issueCard(i); });
    if (r.engineering.length) {
      h += '<details class="card panel"' + (r.issues.length ? "" : " open") + "><summary>" + t.engDecide + " (" + r.engineering.length + ')</summary><ul lang="en">' +
        r.engineering.map(function (e) { return "<li>" + inline(e.item) + (e.suggestion ? ' <span class="default"><span lang="' + T().htmlLang + '">' + t.def + "</span> " + inline(e.suggestion) + "</span>" : "") + "</li>"; }).join("") + "</ul></details>";
    }
    if (r.fine.length) {
      h += '<details class="card panel"><summary>' + t.fine + " (" + r.fine.length + ')</summary><ul lang="en">' + r.fine.map(function (f) { return "<li>" + inline(f) + "</li>"; }).join("") + "</ul></details>";
    }
    h += '<details class="card raw"><summary class="small">' + t.raw + '</summary><pre lang="en">' + esc(r.markdown) + "</pre></details>";
    h += "</section></div>";

    var passed = r.checks.filter(function (c) { return c.pass; }).length;
    h += '<div class="runbar"><div class="who"><span class="echo-dot">E</span>' + esc(t.by(m.label, D.skillVersion, r.run.slice(0, 10))) + "</div>" +
      '<div class="metrics"><span>' + t.cost + " <b>" + money(r.usage.costUsd) + "</b></span><span>" + t.time + " <b>" + secs(r.durationMs) + "</b></span><span>" + t.tokens + " <b>" + (r.usage.inputTokens + r.usage.cacheReadTokens + r.usage.cacheWriteTokens).toLocaleString() + "</b> " + t.tin + " · <b>" + r.usage.outputTokens.toLocaleString() + "</b> " + t.tout + "</span></div></div>";
    h += '<div class="checks"><span class="muted">' + t.key(passed, r.checks.length) + "</span>" +
      r.checks.map(function (c) { return '<span lang="en" class="' + (c.pass ? "pass" : "fail") + '">' + (c.pass ? "✓ " : "✗ ") + esc(c.name) + "</span>"; }).join("") + "</div>";
    h += "</div>";
    return { html: h, after: function () { highlight(document.getElementById("spec-body"), r.issues); } };
  }

  // ---------- Versions ----------
  function versions() {
    var t = T().ver, ty = T().types;
    var pill = 'class="chip minor" style="background:#fff;border:1px solid var(--line);color:var(--ink)"';
    return '<div class="page">' +
      '<header style="display:flex;flex-direction:column;gap:6px"><div class="small muted">' + t.sub + '</div><h1 style="font-size:30px;line-height:38px">' + t.h1 + "</h1>" +
      '<p style="max-width:720px;color:var(--ink-2)">' + t.lead + "</p></header>" +
      '<ol class="timeline">' +
      '<li><div class="rail"><span class="dot">v1</span><span class="bar"></span></div><article class="card ver"><div class="ver-head"><h2>' + t.needs(1) + '</h2><span class="small muted">Echo v1.0</span></div>' +
      '<div class="row"><span class="chip ambiguity">' + ty.ambiguity + "</span>" + t.v1i + '<span class="chip ok status">' + t.fixed + "</span></div>" +
      '<div class="small muted">' + t.v1n + "</div>" +
      '<div class="small"><a href="#/workbench?spec=b&run=fresh-v1&model=sonnet">' + t.replay1 + "</a></div></article></li>" +
      '<li><div class="rail"><span class="dot">v2</span><span class="bar"></span></div><article class="card ver"><div class="ver-head"><h2>' + t.needs(3) + '</h2><span class="small muted">Echo v1.1</span></div>' +
      '<div class="row"><span class="chip gap">' + ty.gap + "</span>" + t.v2i + '<span class="chip ok status">' + t.decided + "</span></div>" +
      '<div class="row muted"><span class="chip minor">' + t.minor + "</span>" + t.v2m + '<span class="status small">' + t.moved + "</span></div>" +
      '<div class="note"><b style="font-weight:500">' + t.decision + "</b> " + t.v2d + "</div>" +
      '<div class="small"><a href="#/workbench?spec=b&run=fresh-v2&model=sonnet">' + t.replay2 + "</a></div></article></li>" +
      '<li><div class="rail"><span class="dot warn">v3</span><span class="bar"></span></div><article class="card ver warn"><div class="ver-head"><h2>' + t.needs(2) + '</h2><span class="small muted">Echo v1.2</span><span class="small" style="font-weight:600;color:var(--red)">' + t.broke + "</span></div>" +
      '<div class="row"><span class="chip conflict">' + ty.conflict + "</span>" + t.v3c + '<span class="chip ok status">' + t.decided + "</span></div>" +
      '<div class="row"><span class="chip ambiguity">' + ty.ambiguity + "</span>" + t.v3a + '<span class="chip ok status">' + t.decided + "</span></div>" +
      '<div class="note"><b style="font-weight:500">' + t.decisions + "</b> " + t.v3d + "</div>" +
      '<div class="small"><a href="#/workbench?spec=b&run=fresh-v3&model=sonnet">' + t.replay3 + "</a></div></article></li>" +
      '<li><div class="rail"><span class="dot done">v4</span></div><article class="card ver"><div class="ver-head"><h2 style="color:var(--green)">' + t.ready + '</h2><span class="small muted">' + t.reReview + "</span></div>" +
      '<div class="row"><span ' + pill + ">SG-1 " + ty.conflict + ' <span style="color:var(--green)">' + t.resolved + "</span></span><span " + pill + ">SG-2 " + ty.ambiguity + ' <span style="color:var(--green)">' + t.resolved + "</span></span><span " + pill + ">" + t.newIssues + ' <b style="font-weight:500">0</b></span></div>' +
      '<div class="small muted">' + t.v4n + "</div>" +
      '<div class="small"><a href="#/workbench?spec=b&run=rereview&model=sonnet">' + t.replay4 + "</a></div></article></li>" +
      "</ol></div>";
  }

  // ---------- Evaluation ----------
  function modelStats(m) {
    // Round 5 compares the same 9 reviews for both models (v3, v4, re-review).
    var res = Object.keys(m.reviews).filter(function (k) { return !/^fresh-v[12]-/.test(k); }).map(function (k) { return m.reviews[k]; });
    var cost = 0, ms = 0;
    res.forEach(function (r) { cost += r.usage.costUsd; ms += r.durationMs; });
    var checks = 0, pass = 0;
    res.forEach(function (r) { checks += r.checks.length; r.checks.forEach(function (c) { if (c.pass) pass++; }); });
    var fresh = ["fresh-v3-a", "fresh-v3-c", "fresh-v4-a", "fresh-v4-c"].map(function (k) { return m.reviews[k].issues.length; });
    var bReady = ["fresh-v4-b", "rereview-b"].filter(function (k) { return m.reviews[k].ready; }).length;
    return {
      pass: pass, checks: checks,
      issueRange: Math.min.apply(null, fresh) + "–" + Math.max.apply(null, fresh),
      bReady: bReady, perReview: cost / res.length, avgTime: ms / res.length,
    };
  }

  function evaluation() {
    var t = T().ev;
    function box(x) { return '<div class="stat"><div style="font-weight:500">' + x[0] + "</div><span>" + x[1] + "</span></div>"; }
    function learn(x) { return "<div><h3>" + x[0] + "</h3><p>" + x[1] + "</p></div>"; }
    var h = '<div class="page">' +
      '<header style="display:flex;flex-direction:column;gap:8px"><h1 style="font-size:30px;line-height:38px;text-wrap:balance">' + t.h1 + "</h1>" +
      '<p style="max-width:760px;color:var(--ink-2)">' + t.lead + "</p></header>" +
      '<section class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))">' + box(t.m1) + box(t.m2) + box(t.m3) + "</section>";

    h += '<section class="card boxed"><h2>' + t.r14 + '</h2><div class="table-scroll"><table style="min-width:720px"><thead><tr><th>' + t.cols[0] + "</th><th>" + t.cols[1] + '</th><th class="num">' + t.cols[2] + '</th><th class="num">' + t.cols[3] + "</th><th>" + t.cols[4] + "</th></tr></thead><tbody>" +
      t.rows.map(function (r, i) {
        return '<tr><td><b style="font-weight:500">' + (i + 1) + "</b></td><td>" + r[0] + '</td><td class="num">' + r[1] + '</td><td class="num' + (r[2] === "0" ? " good" : "") + '">' + r[2] + '</td><td class="' + (r[4] || "muted") + '">' + r[3] + "</td></tr>";
      }).join("") + "</tbody></table></div></section>";

    var cols = D.models.map(function (m) { return { m: m, s: modelStats(m) }; });
    function row(label, fn) { return "<tr><td>" + label + "</td>" + cols.map(function (c) { return '<td class="num">' + fn(c) + "</td>"; }).join("") + "</tr>"; }
    function isHaiku(c) { return c.m.id.indexOf("haiku") >= 0 ? "*" : ""; }
    h += '<section class="card boxed"><h2>' + t.r5 + "</h2>" +
      '<p class="small muted">' + t.r5sub + "</p>" +
      '<div class="table-scroll"><table style="min-width:560px"><thead><tr><th></th>' + cols.map(function (c) { return '<th class="num">Claude ' + esc(c.m.label) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      row(t.rChecks, function (c) { return c.s.pass + " / " + c.s.checks; }) +
      row(t.rIssues, function (c) { return c.s.issueRange; }) +
      row(t.rB, function (c) { return c.s.bReady ? '<span class="good">' + c.s.bReady + " / 2</span>" : '<span class="bad">0 / 2</span>'; }) +
      row(t.rCost, function (c) { return money(c.s.perReview) + isHaiku(c); }) +
      row(t.rTime, function (c) { return secs(c.s.avgTime) + isHaiku(c); }) +
      "</tbody></table></div>" +
      '<p class="small muted">' + t.star + "</p>" +
      '<div class="pick"><div style="font-weight:500">' + t.pickH + '</div><p style="color:var(--ink-2);font-size:14px;line-height:22px">' + t.pick + "</p></div>" +
      '<div class="small"><a href="#/workbench?spec=b&run=fresh-v4&model=sonnet">' + t.compare + '</a> <span class="muted">' + t.compareNote + "</span></div>" +
      "</section>";

    h += '<section class="card boxed"><h2>' + t.sk.h + '</h2><p class="small" style="color:var(--ink-2);max-width:820px">' + t.sk.lead + "</p>" +
      '<div class="table-scroll"><table style="min-width:640px"><thead><tr>' + t.sk.cols.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr></thead><tbody>" +
      t.sk.rows.map(function (r) { return '<tr><td><b style="font-weight:500">' + r[0] + "</b></td><td>" + r[1] + '</td><td class="muted">' + r[2] + "</td></tr>"; }).join("") +
      '</tbody></table></div><div class="small"><a href="https://github.com/bellaachen/parallax/blob/main/skill/SKILL.md" target="_blank" rel="noopener">' + t.sk.link + "</a></div></section>";
    h += '<section class="learn">' + learn(t.l1) + learn(t.l2) + learn(t.l3) + "</section>";
    h += '<div class="small muted">' + t.limits + ' <a href="https://github.com/bellaachen/parallax" target="_blank" rel="noopener">GitHub →</a></div></div>';
    return h;
  }

  // ---------- chrome + router ----------
  function chrome() {
    var t = T();
    document.documentElement.lang = t.htmlLang;
    document.querySelectorAll(".nav-links a[data-route]").forEach(function (a) { a.textContent = t.nav[a.getAttribute("data-route")]; });
    var by = document.querySelector(".brand-by");
    if (by) by.textContent = t.by;
    var btn = document.getElementById("lang-toggle");
    if (btn) { btn.textContent = t.switchTo; btn.setAttribute("aria-label", t.switchLabel); btn.setAttribute("lang", lang === "en" ? "zh-Hant-TW" : "en"); }
  }

  function render() {
    chrome();
    var r = getQuery();
    var route = r.route.split("/")[0];
    document.querySelectorAll(".nav-links a[data-route]").forEach(function (a) {
      if (a.getAttribute("data-route") === route) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var after = null, titles = T().titles;
    if (route === "workbench") { var w = workbench(r.q); app.innerHTML = w.html; after = w.after; document.title = titles.workbench; }
    else if (route === "versions") { app.innerHTML = versions(); document.title = titles.versions; }
    else if (route === "evaluation") { app.innerHTML = evaluation(); document.title = titles.evaluation; }
    else { app.innerHTML = home(); document.title = titles.home; }
    if (after) after();
  }

  function setHash() {
    var s = "#/workbench?spec=" + state.spec + "&run=" + state.suite + "&model=" + state.model.replace(/^claude-|-5-5$/g, "");
    if (location.hash !== s) history.replaceState(null, "", s);
  }

  function rerender() { var y = window.scrollY; render(); window.scrollTo(0, y); }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("button, mark");
    if (!t) return;
    if (t.id === "lang-toggle") {
      lang = lang === "en" ? "zh" : "en";
      try { localStorage.setItem("parallax-lang", lang); } catch (err) { /* storage unavailable: keep for this visit */ }
      rerender();
      return;
    }
    if (!app.contains(t)) return;
    if (t.hasAttribute("data-set")) {
      state[t.getAttribute("data-set")] = t.getAttribute("data-val");
      setHash();
      rerender();
      return;
    }
    var goto = t.getAttribute("data-goto");
    if (goto) {
      var mk = document.querySelector('#spec-body mark[data-issue="' + goto + '"]');
      if (mk) { mk.scrollIntoView({ behavior: "smooth", block: "center" }); if (mk.animate) mk.animate([{ outline: "3px solid #3F5B8C" }, { outline: "3px solid transparent" }], 1200); }
      return;
    }
    var iss = t.getAttribute("data-issue");
    if (iss) {
      var card = document.getElementById("issue-" + iss);
      if (card) { card.scrollIntoView({ behavior: "smooth", block: "start" }); card.classList.add("flash"); setTimeout(function () { card.classList.remove("flash"); }, 1200); }
    }
  });

  window.addEventListener("hashchange", function () { render(); window.scrollTo(0, 0); });
  if (!D || !D.models || !D.models.length) { app.innerHTML = '<div class="page"><p>' + T().missing + "</p></div>"; return; }
  render();
})();
