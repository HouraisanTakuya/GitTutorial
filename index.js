/**
 * 《Melty Blood》系列中文专题站 - 通用交互脚本
 * 负责移动端导航菜单、焦点角色展厅切换、角色筛选/搜索与双栏立绘详情弹窗、
 * 剧情时间线切换、折叠面板以及发售列表筛选。
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initCharacterSpotlight();
  initCharacterFilters();
  initCharacterModal();
  initStoryTabs();
  initAccordions();
  initReleaseFilters();
});

/**
 * 初始化移动端折叠导航菜单
 */
function initMobileNav() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

/**
 * 初始化角色页顶部的焦点角色大展厅切换交互
 */
function initCharacterSpotlight() {
  const thumbs = document.querySelectorAll(".spotlight-thumb");
  const imgEl = document.getElementById("spotlight-img");
  if (!thumbs.length || !imgEl) return;

  const tagEl = document.getElementById("spotlight-tag");
  const nameEl = document.getElementById("spotlight-name");
  const enEl = document.getElementById("spotlight-en");
  const quoteEl = document.getElementById("spotlight-quote");
  const descEl = document.getElementById("spotlight-desc");

  const statOffense = document.getElementById("stat-offense");
  const statMobility = document.getElementById("stat-mobility");
  const statZoning = document.getElementById("stat-zoning");
  const statBurst = document.getElementById("stat-burst");

  const valOffense = document.getElementById("val-offense");
  const valMobility = document.getElementById("val-mobility");
  const valZoning = document.getElementById("val-zoning");
  const valBurst = document.getElementById("val-burst");

  function setBar(fillEl, textEl, score) {
    const num = Math.max(0, Math.min(100, Number(score) || 0));
    if (fillEl) fillEl.style.width = `${num}%`;
    if (textEl) textEl.textContent = `${num} / 100`;
  }

  thumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      thumbs.forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");

      imgEl.src = btn.dataset.img || "";
      imgEl.alt = `${btn.dataset.name || ""} 立绘`;
      if (tagEl) tagEl.textContent = btn.dataset.tag || "";
      if (nameEl) nameEl.textContent = btn.dataset.name || "";
      if (enEl) enEl.textContent = btn.dataset.en || "";
      if (quoteEl) quoteEl.textContent = btn.dataset.quote || "";
      if (descEl) descEl.textContent = btn.dataset.desc || "";

      setBar(statOffense, valOffense, btn.dataset.offense);
      setBar(statMobility, valMobility, btn.dataset.mobility);
      setBar(statZoning, valZoning, btn.dataset.zoning);
      setBar(statBurst, valBurst, btn.dataset.burst);
    });
  });
}

/**
 * 初始化角色介绍页的阵营筛选与关键词搜索
 */
function initCharacterFilters() {
  const grid = document.getElementById("character-grid");
  if (!grid) return;

  const filterButtons = document.querySelectorAll("[data-char-filter]");
  const searchInput = document.getElementById("character-search");
  const emptyState = document.getElementById("character-empty");
  const countBadge = document.getElementById("character-count");
  const cards = Array.from(grid.querySelectorAll(".char-card"));

  let activeGroup = "all";

  function applyFilter() {
    const keyword = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const group = card.dataset.group || "";
      const searchText = (card.dataset.search || card.textContent || "").toLowerCase();
      const matchGroup = activeGroup === "all" || group.split(" ").includes(activeGroup);
      const matchKeyword = !keyword || searchText.includes(keyword);

      const shouldShow = matchGroup && matchKeyword;
      card.style.display = shouldShow ? "" : "none";
      if (shouldShow) visibleCount += 1;
    });

    if (countBadge) {
      countBadge.textContent = `当前显示 ${visibleCount} / ${cards.length} 位角色`;
    }

    if (emptyState) {
      emptyState.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeGroup = btn.dataset.charFilter || "all";
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
  }
}

/**
 * 初始化双栏立绘角色详情弹窗
 */
function initCharacterModal() {
  const modal = document.getElementById("character-modal");
  if (!modal) return;

  const closeBtn = modal.querySelector(".modal-close");
  const imgEl = document.getElementById("modal-char-img");
  const titleEl = document.getElementById("modal-char-name");
  const subEl = document.getElementById("modal-char-sub");
  const roleEl = document.getElementById("modal-char-role");
  const loreEl = document.getElementById("modal-char-lore");
  const styleEl = document.getElementById("modal-char-style");
  const arcDriveEl = document.getElementById("modal-char-arcdrive");

  function openModal(card) {
    if (imgEl) {
      imgEl.src = card.dataset.img || "";
      imgEl.alt = `${card.dataset.name || ""} 立绘`;
    }
    if (titleEl) titleEl.textContent = card.dataset.name || "";
    if (subEl) subEl.textContent = card.dataset.en || "";
    if (roleEl) roleEl.textContent = card.dataset.role || "";
    if (loreEl) loreEl.textContent = card.dataset.lore || "";
    if (styleEl) styleEl.textContent = card.dataset.style || "";
    if (arcDriveEl) arcDriveEl.textContent = card.dataset.arcdrive || "";
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".char-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".char-card");
      if (card) openModal(card);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

/**
 * 初始化剧情详解页的时间线标签页切换
 */
function initStoryTabs() {
  const tabButtons = document.querySelectorAll("[data-tab-target]");
  if (!tabButtons.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tabTarget;
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      document.querySelectorAll(".tab-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.id === targetId);
      });
    });
  });
}

/**
 * 初始化剧情关键词与设定折叠面板
 */
function initAccordions() {
  const triggers = document.querySelectorAll(".accordion-trigger");
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      if (!item) return;
      item.classList.toggle("open");
    });
  });
}

/**
 * 初始化发售介绍页的时代/平台筛选
 */
function initReleaseFilters() {
  const list = document.getElementById("release-list");
  if (!list) return;

  const buttons = document.querySelectorAll("[data-release-filter]");
  const cards = Array.from(list.querySelectorAll(".release-card"));

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.releaseFilter || "all";

      cards.forEach((card) => {
        const tags = (card.dataset.era || "").split(" ");
        const show = filter === "all" || tags.includes(filter);
        card.style.display = show ? "" : "none";
      });
    });
  });
}
