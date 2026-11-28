(() => {
  const MEMOS_URL = "memos.json";
  const BOARD_URL = "https://www.aircadets.org.hk/zh/info/memos/";

  const escapeHtml = (value) =>
    String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const formatDate = (isoDate) => {
    try {
      const [y, m, d] = String(isoDate).split("-").map(Number);
      return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-HK", {
        timeZone: "Asia/Hong_Kong",
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return isoDate || "";
    }
  };

  const renderNoticeList = (container, items, { limit = 0, mode = "stack" } = {}) => {
    if (!container) return;
    const list = limit > 0 ? items.slice(0, limit) : items;
    if (!list.length) {
      container.innerHTML =
        '<p class="admin-empty">No notices loaded. <a href="' +
        BOARD_URL +
        '" target="_blank" rel="noopener noreferrer">Open memos board</a></p>';
      return;
    }

    if (mode === "news") {
      container.innerHTML = list
        .map(
          (item) => `
        <li>
          <span class="news-date">${escapeHtml(formatDate(item.date))}</span>
          <div>
            <h3>
              <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                item.title
              )}</a>
            </h3>
          </div>
        </li>`
        )
        .join("");
      return;
    }

    container.innerHTML = list
      .map(
        (item) => `
      <li>
        <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
          <span class="memo-title">${escapeHtml(item.title)}</span>
          <span class="link-meta">${escapeHtml(formatDate(item.date))}</span>
        </a>
      </li>`
      )
      .join("");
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

    try {
      const { items, source } = await loadMemos();
      if (homeList) renderNoticeList(homeList, items, { limit: 10, mode: "news" });
      if (membersList) renderNoticeList(membersList, items, { mode: "stack" });

      document.querySelectorAll("[data-memos-source]").forEach((el) => {
        el.setAttribute("href", source);
      });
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
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
