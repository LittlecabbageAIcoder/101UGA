(() => {
  if (!window.HKACCAuth) return;

  const welcome = document.getElementById("welcome");
  const logoutBtn = document.getElementById("logout-btn");
  const adminPanel = document.getElementById("admin-panel");
  const areaEyebrow = document.getElementById("area-eyebrow");
  const boardTitle = document.getElementById("board-title");
  const boardLede = document.getElementById("board-lede");
  const pendingList = document.getElementById("pending-list");
  const membersAdminList = document.getElementById("members-admin-list");
  const createForm = document.getElementById("admin-create-form");
  const createStatus = document.getElementById("create-status");
  const boardStack = document.getElementById("board-stack");
  const formsSummary = document.getElementById("forms-summary");
  const formsSummaryText = document.getElementById("forms-summary-text");
  const formsSummaryCta = document.getElementById("forms-summary-cta");
  const meetingCountdown = document.getElementById("meeting-countdown");

  const session = window.HKACCAuth.getSession();
  if (!session) {
    window.location.replace("login.html");
    return;
  }

  const escapeHtml = (value) =>
    String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const formatDate = (iso) => {
    try {
      return new Date(iso).toLocaleString("en-HK", {
        timeZone: "Asia/Hong_Kong",
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return iso || "";
    }
  };

  const alertError = (result) => {
    if (!result?.ok) window.alert(result?.error || "Action failed.");
    return Boolean(result?.ok);
  };

  const setCreateStatus = (type, message) => {
    if (!createStatus) return;
    if (!message) {
      createStatus.hidden = true;
      createStatus.textContent = "";
      createStatus.removeAttribute("data-type");
      return;
    }
    createStatus.hidden = false;
    createStatus.dataset.type = type;
    createStatus.textContent = message;
  };

  const nextSaturdayInfo = () => {
    // Asia/Hong_Kong wall clock approximation via en-HK locale parts
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Hong_Kong",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);
    const get = (type) => parts.find((p) => p.type === type)?.value;
    const y = Number(get("year"));
    const m = Number(get("month"));
    const d = Number(get("day"));
    const weekday = get("weekday"); // Mon Tue ...
    const map = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 };
    const dow = map[weekday] ?? now.getDay();
    const daysUntil = dow === 6 ? 0 : (6 - dow + 7) % 7;
    return { daysUntil, y, m, d };
  };

  const renderCountdown = () => {
    if (!meetingCountdown) return;
    const { daysUntil } = nextSaturdayInfo();
    meetingCountdown.textContent =
      daysUntil === 0
        ? "Meeting today — roll call 13:45"
        : `Next Saturday in ${daysUntil} day(s) · roll call 13:45`;
  };

  const orderBlocksForRole = (role) => {
    if (!boardStack) return;
    const order =
      role === "admin"
        ? ["admin", "meeting", "memos"]
        : role === "officer"
          ? ["memos", "meeting", "admin"]
          : ["meeting", "memos", "admin"];
    order.forEach((name) => {
      const el = boardStack.querySelector(`[data-block="${name}"]`);
      if (el) boardStack.appendChild(el);
    });
  };

  const renderFormsSummary = async (me) => {
    if (!formsSummary || !formsSummaryText || !formsSummaryCta) return;
    const canReview = window.HKACCAuth.canReviewForms(me);
    const forms = await window.HKACCAuth.listMemberForms({
      mineOnly: !canReview,
    });

    if (canReview) {
      const pending = forms.filter(
        (f) => f.status === "submitted" || f.status === "reviewed"
      ).length;
      formsSummaryText.textContent =
        pending > 0
          ? `${pending} form(s) awaiting review.`
          : "No forms waiting for review.";
      formsSummaryCta.textContent = "Review forms";
      formsSummary.dataset.state = pending > 0 ? "attention" : "ok";
    } else {
      const mine = forms.length;
      formsSummaryText.textContent =
        mine > 0
          ? `You have ${mine} submitted form(s).`
          : "No forms submitted yet.";
      formsSummaryCta.textContent = "Hand in / view forms";
      formsSummary.dataset.state = mine > 0 ? "ok" : "idle";
    }
  };

  const applyRoleCopy = (role, label) => {
    const copy = {
      cadet: {
        eyebrow: "Members area · Cadet",
        title: "Cadet board",
        lede: "Check Saturday meeting details, hand in forms, and read the latest corps notices.",
      },
      officer: {
        eyebrow: "Officer area · Review",
        title: "Officer board",
        lede: "Review cadet forms and follow HQ memos. Officers do not hand in forms.",
      },
      admin: {
        eyebrow: "Admin area · Manage",
        title: "Admin dashboard",
        lede: "Create accounts, approve exceptions, manage members, and monitor notices.",
      },
    };
    const key = role === "admin" || role === "officer" ? role : "cadet";
    const text = copy[key];
    if (areaEyebrow) areaEyebrow.textContent = text.eyebrow;
    if (boardTitle) boardTitle.textContent = text.title;
    if (boardLede) boardLede.textContent = `${text.lede} (${label})`;
  };

  const renderAdminLists = async () => {
    if (!pendingList || !membersAdminList) return;

    const pending = await window.HKACCAuth.listPending();
    const members = await window.HKACCAuth.listMembers();

    if (pending.length === 0) {
      pendingList.innerHTML =
        '<p class="admin-empty">No pending exception requests.</p>';
    } else {
      pendingList.innerHTML = pending
        .map(
          (a) => `
        <article class="admin-row" data-id="${a.id}">
          <div>
            <strong>${escapeHtml(a.displayName || a.username)}</strong>
            <span class="admin-meta">@${escapeHtml(a.username)} · ${escapeHtml(a.email)}</span>
            <span class="admin-meta">Requested ${formatDate(a.createdAt)}</span>
            <span class="admin-meta admin-reason">Reason: ${escapeHtml(a.reason || "—")}</span>
          </div>
          <div class="admin-actions">
            <button type="button" class="btn btn-primary btn-small" data-action="approve">Approve</button>
            <button type="button" class="btn btn-danger btn-small" data-action="reject">Reject</button>
          </div>
        </article>`
        )
        .join("");
    }

    membersAdminList.innerHTML = members
      .map((a) => {
        const isSelf = a.username === session.memberId;
        const primary = window.HKACCAuth.isPrimaryAdmin(a);
        const builtIn = window.HKACCAuth.isBuiltInAccount?.(a) || primary;
        const suspended = a.status === "suspended";
        const origin = a.adminCreated
          ? " · admin-created"
          : a.emailStandard
            ? " · standard Gmail"
            : a.email
              ? " · exception Gmail"
              : "";
        return `
        <article class="admin-row ${suspended ? "is-suspended" : ""}" data-id="${a.id}">
          <div>
            <strong>${escapeHtml(a.displayName || a.username)}</strong>
            <span class="admin-meta">@${escapeHtml(a.username)}${
              a.email ? ` · ${escapeHtml(a.email)}` : ""
            }</span>
            <span class="admin-meta">${escapeHtml(
              window.HKACCAuth.roleLabel(a.role)
            )} · ${suspended ? "Suspended" : "Active"}${origin}${
              isSelf ? " · you" : ""
            }</span>
          </div>
          <div class="admin-actions">
            ${
              builtIn
                ? `<span class="admin-badge">${
                    primary ? "Primary admin" : "Built-in"
                  }</span>`
                : `
              <button type="button" class="btn btn-ghost dark btn-small" data-action="rename">Rename</button>
              <button type="button" class="btn btn-ghost dark btn-small" data-action="displayname">Display name</button>
              <button type="button" class="btn btn-ghost dark btn-small" data-action="password">Reset password</button>
              ${
                a.role !== "cadet"
                  ? `<button type="button" class="btn btn-ghost dark btn-small" data-action="make-cadet">Set cadet</button>`
                  : ""
              }
              ${
                a.role !== "officer"
                  ? `<button type="button" class="btn btn-ghost dark btn-small" data-action="make-officer">Make officer</button>`
                  : ""
              }
              ${
                a.role !== "admin"
                  ? `<button type="button" class="btn btn-primary btn-small" data-action="make-admin">Make admin</button>`
                  : ""
              }
              ${
                suspended
                  ? `<button type="button" class="btn btn-primary btn-small" data-action="unsuspend">Unsuspend</button>`
                  : `<button type="button" class="btn btn-ghost dark btn-small" data-action="suspend">Suspend</button>`
              }
              <button type="button" class="btn btn-danger btn-small" data-action="remove">Remove</button>
              `
            }
          </div>
        </article>`;
      })
      .join("");
  };

  const wireAdmin = () => {
    createForm?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(createForm);
      const submitBtn = createForm.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      setCreateStatus("", "");

      try {
        const result = await window.HKACCAuth.adminCreateAccount({
          displayName: String(formData.get("displayName") || "").trim(),
          username: String(formData.get("username") || "").trim(),
          email: String(formData.get("email") || "").trim(),
          password: String(formData.get("password") || ""),
          role: String(formData.get("role") || "cadet"),
        });

        if (!result.ok) {
          setCreateStatus("error", result.error || "Could not create account.");
          return;
        }

        setCreateStatus("ok", result.message || "Account created.");
        createForm.reset();
        await renderAdminLists();
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    adminPanel?.addEventListener("click", async (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const row = button.closest("[data-id]");
      const id = row?.getAttribute("data-id");
      if (!id) return;

      const action = button.getAttribute("data-action");
      const account = (await window.HKACCAuth.ensureAccounts()).find(
        (a) => a.id === id
      );

      button.disabled = true;
      try {
        if (action === "approve") {
          alertError(await window.HKACCAuth.approveAccount(id));
        } else if (action === "reject") {
          if (window.confirm("Reject and delete this exception request?")) {
            alertError(await window.HKACCAuth.rejectAccount(id));
          }
        } else if (action === "make-admin") {
          alertError(await window.HKACCAuth.setMemberRole(id, "admin"));
        } else if (action === "make-officer") {
          alertError(await window.HKACCAuth.setMemberRole(id, "officer"));
        } else if (action === "make-cadet") {
          alertError(await window.HKACCAuth.setMemberRole(id, "cadet"));
        } else if (action === "demote") {
          if (window.confirm("Set this member back to cadet?")) {
            alertError(await window.HKACCAuth.setMemberRole(id, "cadet"));
          }
        } else if (action === "rename") {
          const next = window.prompt("New username:", account?.username || "");
          if (next != null && next.trim()) {
            alertError(await window.HKACCAuth.renameAccount(id, next));
          }
        } else if (action === "displayname") {
          const next = window.prompt(
            "New display name:",
            account?.displayName || account?.username || ""
          );
          if (next != null && next.trim()) {
            alertError(await window.HKACCAuth.updateDisplayName(id, next));
          }
        } else if (action === "password") {
          const next = window.prompt("New password (min 6 characters):", "");
          if (next != null && next !== "") {
            alertError(await window.HKACCAuth.resetPassword(id, next));
          }
        } else if (action === "suspend") {
          if (
            window.confirm(
              "Suspend this account? They will not be able to sign in."
            )
          ) {
            alertError(await window.HKACCAuth.setSuspended(id, true));
          }
        } else if (action === "unsuspend") {
          alertError(await window.HKACCAuth.setSuspended(id, false));
        } else if (action === "remove") {
          if (
            window.confirm(
              `Remove account @${account?.username || id}? This cannot be undone.`
            )
          ) {
            const result = await window.HKACCAuth.removeAccount(id);
            if (!alertError(result)) return;
            if (account?.username === session.memberId) {
              window.HKACCAuth.clearSession();
              window.location.href = "login.html";
              return;
            }
          }
        }
        await renderAdminLists();
      } finally {
        button.disabled = false;
      }
    });
  };

  const start = async () => {
    const accounts = await window.HKACCAuth.ensureAccounts();
    const me = accounts.find((a) => a.username === session.memberId);
    const role = me?.role === "admin" || me?.role === "officer" ? me.role : "cadet";
    const label = me?.displayName || session.displayName || session.memberId || "member";
    const roleName = window.HKACCAuth.roleLabel(role);

    document.body.dataset.role = role;
    orderBlocksForRole(role);
    applyRoleCopy(role, label);
    renderCountdown();

    if (welcome) welcome.textContent = `${roleName} · ${label}`;

    const tileHandin = document.getElementById("tile-handin");
    const tileAbsence = document.getElementById("tile-absence");
    const tileReview = document.getElementById("tile-review");

    if (window.HKACCAuth.canSubmitForms(me)) {
      if (tileHandin) tileHandin.hidden = false;
      if (tileAbsence) tileAbsence.hidden = false;
    }
    if (window.HKACCAuth.canReviewForms(me)) {
      if (tileReview) tileReview.hidden = false;
    }

    await renderFormsSummary(me);

    if (role === "admin") {
      if (adminPanel) adminPanel.hidden = false;
      await renderAdminLists();
      wireAdmin();
    }

  };

  logoutBtn?.addEventListener("click", () => {
    window.HKACCAuth.clearSession();
    window.location.href = "login.html";
  });

  start().catch(() => {
    window.alert("Could not open the secure account vault.");
    window.HKACCAuth.clearSession();
    window.location.href = "login.html";
  });
})();
