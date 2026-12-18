/**
 * 《Melty Blood》系列中文专题站 - 通用交互脚本
 * 负责移动端导航菜单、角色筛选/搜索与详情弹窗、剧情时间线切换、折叠面板以及发售列表筛选。
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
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
 * 初始化角色介绍页的阵营筛选与关键词搜索
 */
function initCharacterFilters() {
  const grid = document.getElementById("character-grid");
  if (!grid) return;

  const filterButtons = document.querySelectorAll("[data-char-filter]");
  const searchInput = document.getElementById("character-search");
  const emptyState = document.getElementById("character-empty");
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
 * 初始化角色详情弹窗
 */
function initCharacterModal() {
  const modal = document.getElementById("character-modal");
  if (!modal) return;

  const closeBtn = modal.querySelector(".modal-close");
  const titleEl = document.getElementById("modal-char-name");
  const subEl = document.getElementById("modal-char-sub");
  const roleEl = document.getElementById("modal-char-role");
  const loreEl = document.getElementById("modal-char-lore");
  const styleEl = document.getElementById("modal-char-style");
  const arcDriveEl = document.getElementById("modal-char-arcdrive");

  function openModal(card) {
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
