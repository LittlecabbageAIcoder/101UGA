(() => {
  const MEMOS_URL = "memos.json";
  const BOARD_URL = "https://www.aircadets.org.hk/zh/info/memos/";
  const SEEN_KEY = "hkacc101_memos_seen_v1";

  let allItems = [];
  let membersMode = false;

  const escapeHtml = (value) =>
    String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const formatDate = (isoDate) => {
    try {
      const [y, m, d] = String(isoDate).split("-").map(Number);
      const lang = window.HKACCI18n?.getLang?.() === "zh" ? "zh-HK" : "en-HK";
      return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(lang, {
        timeZone: "Asia/Hong_Kong",
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return isoDate || "";
    }
  };

  const getSeenMap = () => {
    try {
      return JSON.parse(localStorage.getItem(SEEN_KEY) || "{}") || {};
    } catch {
      return {};
    }
  };

  const markSeen = (items) => {
    const map = getSeenMap();
    const now = new Date().toISOString();
    items.forEach((item) => {
      map[item.url] = now;
    });
    localStorage.setItem(SEEN_KEY, JSON.stringify(map));
  };

  const isNew = (item, seen) => !seen[item.url];

  const renderNoticeList = (container, items, { limit = 0, mode = "stack" } = {}) => {
    if (!container) return;
    const seen = getSeenMap();
    const list = limit > 0 ? items.slice(0, limit) : items;
    if (!list.length) {
      container.innerHTML =
        '<p class="admin-empty">No matching notices. <a href="' +
        BOARD_URL +
        '" target="_blank" rel="noopener noreferrer">Open memos board</a></p>';
      return;
    }

    if (mode === "news") {
      container.innerHTML = list
        .map((item) => {
          const neu = isNew(item, seen);
          return `
        <li>
          <span class="news-date">${escapeHtml(formatDate(item.date))}</span>
          <div>
            <h3>
              <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" data-memo-url="${escapeHtml(
                item.url
              )}">${escapeHtml(item.title)}</a>
              ${neu ? '<span class="memo-new">NEW</span>' : ""}
            </h3>
          </div>
        </li>`;
        })
        .join("");
      return;
    }

    container.innerHTML = list
      .map((item) => {
        const neu = isNew(item, seen);
        return `
      <li>
        <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" data-memo-url="${escapeHtml(
          item.url
        )}">
          <span class="memo-title">${escapeHtml(item.title)}${
            neu ? ' <span class="memo-new">NEW</span>' : ""
          }</span>
          <span class="link-meta">${escapeHtml(formatDate(item.date))}</span>
        </a>
      </li>`;
      })
      .join("");
  };

  const updateCount = (shown, total) => {
    const el = document.getElementById("memo-count");
    if (!el) return;
    const lang = window.HKACCI18n?.getLang?.() || "en";
    el.textContent =
      lang === "zh"
        ? `顯示 ${shown} / ${total} 則`
        : `Showing ${shown} of ${total}`;
  };

  const filterItems = (query) => {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.date.includes(q) ||
        String(item.url).toLowerCase().includes(q)
    );
  };

  const refreshMembersList = () => {
    const membersList = document.getElementById("members-memos-list");
    if (!membersList) return;
    const search = document.getElementById("memo-search");
    const filtered = filterItems(search?.value || "");
    renderNoticeList(membersList, filtered, { mode: "stack" });
    updateCount(filtered.length, allItems.length);
  };

  const loadMemos = async () => {
    const res = await fetch(`${MEMOS_URL}?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error("Could not load memos.json");
    const data = await res.json();
    const items = Array.isArray(data) ? data : data.items || [];
    return { items, source: data.source || BOARD_URL, updatedAt: data.updatedAt || "" };
  };

  const boot = async () => {
    const homeList = document.getElementById("home-memos-list");
    const membersList = document.getElementById("members-memos-list");
    if (!homeList && !membersList) return;
    membersMode = Boolean(membersList);

    try {
      const { items, source } = await loadMemos();
      allItems = items;
      if (homeList) renderNoticeList(homeList, items, { limit: 10, mode: "news" });
      if (membersList) refreshMembersList();

      document.querySelectorAll("[data-memos-source]").forEach((el) => {
        el.setAttribute("href", source);
      });

      // Mark currently visible items as seen after a short delay so NEW is noticeable.
      window.setTimeout(() => {
        markSeen(items.slice(0, membersMode ? items.length : 10));
      }, 8000);
    } catch {
      if (homeList) {
        homeList.innerHTML =
          '<li><div><h3><a href="' +
          BOARD_URL +
          '" target="_blank" rel="noopener noreferrer">Open HKACC memos board</a></h3></div></li>';
      }
      if (membersList) {
        membersList.innerHTML =
          '<li><a href="' +
          BOARD_URL +
          '" target="_blank" rel="noopener noreferrer"><span class="memo-title">Open HKACC memos board</span><span class="link-meta">aircadets.org.hk</span></a></li>';
      }
    }

    const search = document.getElementById("memo-search");
    search?.addEventListener("input", () => refreshMembersList());

    document.addEventListener("click", (event) => {
      const link = event.target.closest("[data-memo-url]");
      if (!link) return;
      const url = link.getAttribute("data-memo-url");
      if (!url) return;
      const map = getSeenMap();
      map[url] = new Date().toISOString();
      localStorage.setItem(SEEN_KEY, JSON.stringify(map));
    });

    window.addEventListener("hkacc:lang", () => {
      if (membersList) refreshMembersList();
      if (homeList) renderNoticeList(homeList, allItems, { limit: 10, mode: "news" });
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
