(() => {
  const STORAGE_KEY = "hkacc101_lang";

  const STRINGS = {
    en: {
      "nav.board": "Board",
      "nav.forms": "Forms",
      "nav.signout": "Sign out",
      "nav.public": "← Back to public site",
      "tile.forms.kicker": "Forms",
      "tile.forms.title": "Hand in forms",
      "tile.forms.desc": "Event replies and returns",
      "tile.leave.kicker": "Leave",
      "tile.leave.title": "Parents letter of absence",
      "tile.leave.desc": "Submit leave with parent acknowledgement",
      "tile.review.kicker": "Review",
      "tile.review.title": "Check submitted forms",
      "tile.review.desc": "Review event forms and parents letters from cadets",
      "tile.memos.kicker": "Memos",
      "tile.memos.title": "Event list / notices",
      "tile.memos.desc": "Search and open official HKACC memos",
      "meeting.kicker": "This week",
      "meeting.title": "Next meeting",
      "meeting.schedule": "Schedule",
      "meeting.schedule.val": "Every Saturday · <strong>14:00–17:00</strong>",
      "meeting.roll": "Roll call",
      "meeting.roll.val": "<strong>13:45</strong> sharp — arrive before the meeting starts",
      "meeting.location": "Location",
      "meeting.location.val": "HKUGA College · 港大同學會書院, Wong Chuk Hang",
      "meeting.uniform": "Uniform",
      "meeting.uniform.val": "Working blue / PT kit as advised by duty NCO",
      "admin.title": "Admin tools",
      "admin.lede":
        "Create accounts without the standard Gmail format, review exception requests, and manage members.",
      "admin.create": "Create account",
      "admin.create.note":
        "Admins may assign any email — the <code>101sqn.(m/f)digits@gmail.com</code> rule is waived. The new account is active immediately.",
      "admin.display": "Display name",
      "admin.username": "Username",
      "admin.email": "Email (any format)",
      "admin.password": "Temporary password",
      "admin.role": "Role",
      "admin.create.btn": "Create account",
      "admin.pending": "Pending exception requests",
      "admin.members": "Member accounts",
      "memos.kicker": "Notices",
      "memos.title": "Event list · Notices",
      "memos.lede": "Official HKACC memos — click a notice name to open it.",
      "memos.full": "Full board",
      "memos.search": "Search notices",
      "memos.search.ph": "Search Msg / keyword…",
      "duty.base": "Meeting base",
      "duty.base.val": "HKUGA College · Wong Chuk Hang",
      "duty.contact": "Squadron contact",
      "duty.map": "Map",
      "duty.map.link": "Open location",
      "duty.sqn": "101 Sqn site",
      "forms.mine": "You have {n} submitted form(s).",
      "forms.pending": "{n} form(s) awaiting review.",
      "forms.none.mine": "No forms submitted yet.",
      "forms.none.pending": "No forms waiting for review.",
      "forms.cta.mine": "Hand in / view forms",
      "forms.cta.review": "Review forms",
      "countdown.today": "Meeting today — roll call 13:45",
      "countdown.days": "Next Saturday in {n} day(s) · roll call 13:45",
      "role.cadet.eyebrow": "Members area · Cadet",
      "role.cadet.title": "Cadet board",
      "role.cadet.lede":
        "Check Saturday meeting details, hand in forms, and read the latest corps notices.",
      "role.officer.eyebrow": "Officer area · Review",
      "role.officer.title": "Officer board",
      "role.officer.lede":
        "Review cadet forms and follow HQ memos. Officers do not hand in forms.",
      "role.admin.eyebrow": "Admin area · Manage",
      "role.admin.title": "Admin dashboard",
      "role.admin.lede":
        "Create accounts, approve exceptions, manage members, and monitor notices.",
      "public.nav.about": "About",
      "public.nav.cadets": "Cadets' Life",
      "public.nav.news": "News & Events",
      "public.nav.resources": "Resources",
      "public.nav.links": "Links",
      "public.nav.contact": "Contact",
      "public.nav.login": "Login",
      "public.nav.member": "Member login",
      "public.hero.h1": "For UGA students,<br />by UGA students.",
      "public.hero.lede":
        "Hong Kong Air Cadet Corps · Hong Kong Island Wing · <em>To strive, to seek, to find, and not to yield</em>",
      "public.hero.about": "About 101 Sqn",
      "public.hero.cadets": "Cadets' Life",
      "public.news.eyebrow": "News & Events · Notices",
      "public.news.title": "Latest HKACC memos · Notices",
      "public.news.lede":
        "Corps notices from the official HKACC memos board. Saturday meeting at HKUGA College remains every week — check memos for courses, camps, and HQ orders.",
      "public.news.more": "Full corps memos:",
      "login.back": "← Back",
      "login.title": "Member login",
      "login.intro":
        "Sign in with your squadron account to view notices, meeting notes, and training resources.",
      "login.user": "Username",
      "login.user.ph": "Username or Gmail",
      "login.password": "Password",
      "login.password.ph": "Password",
      "login.forgot": "Forgot password?",
      "login.remember": "Keep me signed in on this device",
      "login.submit": "Sign in",
      "login.help": "Need an account?",
      "login.create": "Create account",
      "login.exception": "Exception request",
      "login.memos.label": "Corps memos · HQ notices",
      "login.memos.status":
        "Latest HQ notices (courses, camps, HQRO, and more) are published on the official memos board.",
      "login.memos.open": "Open HKACC memos",
      "login.memos.note": "Enquiries:",
      "login.visual": "No. 101 Squadron · Member login",
      "register.title": "Create account",
      "register.intro":
        "Use your squadron Gmail in the format <code>101sqn.(m/f)xxxxxxx@gmail.com</code> — after <code>m</code> or <code>f</code>, only digits are allowed. If your Gmail does not match, use the <a href=\"exception.html\">Exception request</a> page instead.",
      "exception.title": "Exception request",
      "exception.intro":
        "Use this page only if your Gmail is <strong>not</strong> <code>101sqn.(m/f)xxxxxxx@gmail.com</code> (digits after m/f). An admin must approve your request before you can sign in.",
    },
    zh: {
      "nav.board": "專區",
      "nav.forms": "表格",
      "nav.signout": "登出",
      "nav.public": "← 返回公開網站",
      "tile.forms.kicker": "表格",
      "tile.forms.title": "遞交表格",
      "tile.forms.desc": "活動回覆及交回",
      "tile.leave.kicker": "請假",
      "tile.leave.title": "家長請假信",
      "tile.leave.desc": "提交家長確認的請假",
      "tile.review.kicker": "審核",
      "tile.review.title": "查看已交表格",
      "tile.review.desc": "審核團員活動表格及家長請假信",
      "tile.memos.kicker": "通告",
      "tile.memos.title": "活動／通告列表",
      "tile.memos.desc": "搜尋並開啟 HKACC 總部通告",
      "meeting.kicker": "本週",
      "meeting.title": "下次集會",
      "meeting.schedule": "時間",
      "meeting.schedule.val": "逢星期六 · <strong>14:00–17:00</strong>",
      "meeting.roll": "點名",
      "meeting.roll.val": "<strong>13:45</strong> 準時 — 請於集會前到達",
      "meeting.location": "地點",
      "meeting.location.val": "港大同學會書院 · HKUGA College, 黃竹坑",
      "meeting.uniform": "服裝",
      "meeting.uniform.val": "工作服／運動服，以當值 NCO 指示為準",
      "admin.title": "管理工具",
      "admin.lede": "可不依標準 Gmail 格式建立帳戶、審批例外申請，以及管理團員。",
      "admin.create": "建立帳戶",
      "admin.create.note":
        "管理員可指定任何電郵 — <code>101sqn.(m/f)digits@gmail.com</code> 規則豁免。新帳戶即時生效。",
      "admin.display": "顯示名稱",
      "admin.username": "用戶名稱",
      "admin.email": "電郵（任何格式）",
      "admin.password": "臨時密碼",
      "admin.role": "角色",
      "admin.create.btn": "建立帳戶",
      "admin.pending": "待審例外申請",
      "admin.members": "團員帳戶",
      "memos.kicker": "通告",
      "memos.title": "活動列表 · 通告",
      "memos.lede": "HKACC 官方通告 — 點擊名稱開啟。",
      "memos.full": "完整通告板",
      "memos.search": "搜尋通告",
      "memos.search.ph": "搜尋 Msg／關鍵字…",
      "duty.base": "集會基地",
      "duty.base.val": "港大同學會書院 · 黃竹坑",
      "duty.contact": "中隊聯絡",
      "duty.map": "地圖",
      "duty.map.link": "開啟位置",
      "duty.sqn": "101 中隊網站",
      "forms.mine": "你已遞交 {n} 份表格。",
      "forms.pending": "有 {n} 份表格待審核。",
      "forms.none.mine": "尚未遞交表格。",
      "forms.none.pending": "目前沒有待審表格。",
      "forms.cta.mine": "遞交／查看表格",
      "forms.cta.review": "審核表格",
      "countdown.today": "今天集會 — 點名 13:45",
      "countdown.days": "距下星期六還有 {n} 天 · 點名 13:45",
      "role.cadet.eyebrow": "團員專區 · 團員",
      "role.cadet.title": "團員專區",
      "role.cadet.lede": "查看星期六集會、遞交表格，並閱讀最新總部通告。",
      "role.officer.eyebrow": "教官專區 · 審核",
      "role.officer.title": "教官專區",
      "role.officer.lede": "審核團員表格並跟進總部通告。教官不需遞交表格。",
      "role.admin.eyebrow": "管理專區 · 管理",
      "role.admin.title": "管理面板",
      "role.admin.lede": "建立帳戶、審批例外、管理團員，並監察通告。",
      "public.nav.about": "關於",
      "public.nav.cadets": "團員生活",
      "public.nav.news": "消息與活動",
      "public.nav.resources": "資源",
      "public.nav.links": "連結",
      "public.nav.contact": "聯絡",
      "public.nav.login": "登入",
      "public.nav.member": "團員登入",
      "public.hero.h1": "為 UGA 學生而設，<br />由 UGA 學生推動。",
      "public.hero.lede":
        "香港航空青年團 · 港島區翼 · <em>To strive, to seek, to find, and not to yield</em>",
      "public.hero.about": "關於第101中隊",
      "public.hero.cadets": "團員生活",
      "public.news.eyebrow": "消息與活動 · 通告",
      "public.news.title": "最新 HKACC 通告",
      "public.news.lede":
        "來自 HKACC 官方通告板的總部通知。港大同學會書院星期六集會照常 — 請查閱通告了解課程、營會及總部命令。",
      "public.news.more": "完整通告：",
      "login.back": "← 返回",
      "login.title": "團員登入",
      "login.intro": "使用中隊帳戶登入，查看通告、集會資料及訓練資源。",
      "login.user": "用戶名稱",
      "login.user.ph": "用戶名稱或 Gmail",
      "login.password": "密碼",
      "login.password.ph": "密碼",
      "login.forgot": "忘記密碼？",
      "login.remember": "在此裝置保持登入",
      "login.submit": "登入",
      "login.help": "需要帳戶？",
      "login.create": "建立帳戶",
      "login.exception": "例外申請",
      "login.memos.label": "總部通告",
      "login.memos.status": "最新總部通告（課程、營會、HQRO 等）已刊登於官方通告板。",
      "login.memos.open": "開啟 HKACC 通告",
      "login.memos.note": "查詢：",
      "login.visual": "第101中隊 · 團員登入",
      "register.title": "建立帳戶",
      "register.intro":
        "請使用中隊 Gmail 格式 <code>101sqn.(m/f)xxxxxxx@gmail.com</code> — <code>m</code> 或 <code>f</code> 之後只可為數字。若不符格式，請改用 <a href=\"exception.html\">例外申請</a> 頁。",
      "exception.title": "例外申請",
      "exception.intro":
        "僅在你的 Gmail <strong>不是</strong> <code>101sqn.(m/f)xxxxxxx@gmail.com</code>（m/f 後為數字）時使用此頁。需管理員批准後才可登入。",
    },
  };

  const getLang = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "zh") return saved;
    return "zh";
  };

  const t = (key, vars = {}) => {
    const lang = getLang();
    let text = STRINGS[lang]?.[key] || STRINGS.en[key] || key;
    Object.entries(vars).forEach(([k, v]) => {
      text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    });
    return text;
  };

  const apply = (lang = getLang()) => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    document.body.dataset.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      el.innerHTML = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!key) return;
      el.setAttribute("placeholder", t(key).replace(/<[^>]+>/g, ""));
    });
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang-btn") === lang);
    });
    window.dispatchEvent(new CustomEvent("hkacc:lang", { detail: { lang } }));
  };

  const init = () => {
    apply(getLang());
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => apply(btn.getAttribute("data-lang-btn")));
    });
  };

  window.HKACCI18n = { t, apply, getLang, init };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
