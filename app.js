"use strict";

const driveFile = (id) => `https://drive.google.com/file/d/${id}/view?usp=drive_link`;
const series = (prefix, ids) => ids.map((id, index) => ({
  name: `${prefix}_${String(index).padStart(2, "0")}.zip`,
  id,
}));

// این فهرست از فایل‌های موجود در پوشهٔ عمومی Google Drive ساخته شده؛ محتوای حجیم عمداً داخل Git نیست.
const sections = [
  {
    id: "core", group: "more", number: "۰۰", icon: "⌘", color: "purple", badge: "ضروری",
    title: "پوستهٔ سایت و فایل‌های پایه",
    description: "صفحهٔ اصلی، استایل‌ها و فونت‌های لازم برای باز شدن نسخهٔ آفلاین.",
    tags: "core index html css fonts پوسته سایت فونت",
    files: [{ name: "00_core.zip", id: "11UcbKs48ja6aETbIADeE6Q3uiUSD7rm_" }],
  },
  {
    id: "start", group: "learn", number: "۰۱", icon: "↗", color: "green", badge: "شروع از اینجا",
    title: "شروع به کار",
    description: "نصب گودو، آشنایی با محیط و ساخت اولین پروژه؛ نقطهٔ شروع خوب برای تازه‌کارها.",
    tags: "getting started beginner install project شروع نصب پروژه",
    files: [{ name: "60_getting_started_00.zip", id: "1zYjHGDK3nD3QIT1uUKZgQA9ZpjcVZVQ0" }],
  },
  {
    id: "tutorials", group: "learn", number: "۰۲", icon: "✳", color: "blue", badge: "گام‌به‌گام",
    title: "آموزش‌ها و تمرین‌ها",
    description: "از مبانی GDScript تا ساخت بازی‌های دوبعدی و سه‌بعدی، صحنه‌ها، انیمیشن و شبکه.",
    tags: "tutorials 2d 3d gdscript scripting game آموزش بازی اسکریپت",
    files: series("20_tutorials", [
      "1a39i4aD9tq_UOmv2nl6kUkaKzKFc2obN", "1moMVt_kCscDtIgkOeF776oE3DVrsjIKv",
      "1DCUYz9n45bODFqlRCG90P2vsq2ocTLc7", "1mWhTtL8I3RIhgA24Wsjs-aO5SZKUwftC",
      "1QeNc6Nqu9yKPU3fOGKoyUx_z7VquS9nx", "1-9a3V3Fi4Cj5V5ma65CLNfgQeITkM75o",
      "1zUgBCeMU4DFkEmirkhtWNJFdSCkvArB7", "1l2kSjRZKKGNr5n58kBkpPJP5DZcOa62T",
    ]),
  },
  {
    id: "engine", group: "reference", number: "۰۳", icon: "◈", color: "teal", badge: "موتور",
    title: "جزئیات فنی موتور",
    description: "زیرِ پوست گودو: درخت صحنه، نودها، منابع، معماری و رفتار بخش‌های مختلف موتور.",
    tags: "engine details architecture nodes scenes source جزئیات معماری نود صحنه",
    files: series("50_engine_details", ["1iSuG0R28Trza1InfMj73B6mLFlQ8ahjG", "13i9uTKNJSf6oapE74X5WRnYjCBxzQbEW"]),
  },
  {
    id: "classes", group: "reference", number: "۰۴", icon: "{}", color: "purple", badge: "بیش از ۱۰۰۰ صفحه",
    title: "مرجع کلاس‌ها و API",
    description: "مرجع جست‌وجوییِ کلاس‌ها، متدها، پراپرتی‌ها، سیگنال‌ها و ثابت‌های Godot.",
    tags: "class reference api gdscript methods signals properties کلاس مرجع",
    files: series("10_classes", [
      "1JMg7iSV7DDTlgP2hsQ1bxKDFjRf-6pSV", "1KDy8Aij0Q3zZ4mieAzBDnN2Zoc8Yl7xy",
      "1vBk_Nh0TaKg4Z0aVZt2TsNWaXCXC0WFG", "1FPWoD19YBxVSIdhtmq9nf_WfMKNVLIQb",
      "1NqWX2WnCX6E0RV5HsVgM-Dg_yM3haZvY", "1Vbytkg9SPCk-NZpFhEwls0EVYnPSmh_V",
      "1fWce-FUK2hHZY4dKdfPRgZvWdHUewVfd", "1uQfj2zOzWmb0J8zJ8ZQb8xBvU2yDbf8l",
      "17NM3UyfzFrxbxQ86F3LJDybhC_zZqmtr", "1NEHASd10CgQjm6vjx4cNwP6gmdN6gK7n",
      "1wyJK4slYBpVswLXo8ILMBbhHT9OBzSEv", "1tIxKgXEnPmgYjQ6uf_mHXfstHdAfJxno",
      "1qTb-XEt4KTOdUy6QDpeHuuNjmB4N9pcf", "1zfxVfVsTu7dCbv5CiWeYKY5KgrdJ-gef",
      "1O-hpyjduNlr99sRWTzznWtg1yz8UX3ji", "1bcSEMpZgYvYe126Df_H9IzUPgh_Epxik",
      "1LtjCrHXWlru4P4mvzZ7VWkaB3ZTn43ge", "177ClfC-6WsXM8LUNadJGJ3NkKOsN05qd",
      "1NvbAXfo9mxnj9QPsC7Ty9K2C1IBN0_46", "1cSgV_w-Ho_1cBd8jec1iPC-NQPVhvPg-",
    ]),
  },
  {
    id: "images", group: "more", number: "۰۵", icon: "▧", color: "orange", badge: "رسانه‌ها",
    title: "تصویرها و نمونه‌ها",
    description: "تصویرها، نمودارها و رسانه‌هایی که توی صفحه‌های آموزش استفاده شده‌ان.",
    tags: "images media illustrations screenshots تصاویر نمودار",
    files: series("30_images", ["1y3Rf3beN2_7kxNJnT_B-pBmPnHEifDZK", "1CSJ4YSv3W4Ijf9nYaC50fz4D-opFK5Ng", "1c2Ef9Sc_aR3xkqludU4nsdliZ2N7Lt4W"]),
  },
  {
    id: "sources", group: "reference", number: "۰۶", icon: "⌁", color: "teal", badge: "فایل‌های منبع",
    title: "منبع‌های نوشتاری",
    description: "فایل‌های reST نسخهٔ اصلی؛ برای ردیابی ساختار و مقایسه با مستندات انگلیسی.",
    tags: "sources rest original source متن منبع",
    files: [{ name: "40_sources_00.zip", id: "1_XdZZ5jUm0rLPbKpHF1wHicmQqUxt9RF" }],
  },
  {
    id: "community", group: "more", number: "۰۷", icon: "◎", color: "rose", badge: "جامعه",
    title: "جامعهٔ گودو",
    description: "راه‌های ارتباط با جامعهٔ Godot، مشارکت و پیدا کردن منابع بیشتر.",
    tags: "community contribute help جامعه مشارکت",
    files: [{ name: "70_community_00.zip", id: "1CBJcsfVe051lM7-ambfXUDsMmjFta02S" }],
  },
  {
    id: "about", group: "more", number: "۰۸", icon: "✦", color: "blue", badge: "درباره",
    title: "دربارهٔ Godot",
    description: "معرفی موتور گودو، تاریخچه، مجوزها و اطلاعات پایهٔ پروژه.",
    tags: "about godot engine تاریخچه معرفی مجوز",
    files: [{ name: "80_about_00.zip", id: "1D1h8QJWBT1s1togGIuxb0UhlGlM-3CY9" }],
  },
  {
    id: "downloads", group: "more", number: "۰۹", icon: "↓", color: "orange", badge: "دانلودها",
    title: "دانلودها و پروژه‌های نمونه",
    description: "لینک‌ها و فایل‌های نمونهٔ همراه مستندات برای امتحان‌کردن ایده‌ها.",
    tags: "downloads demos samples examples دانلود نمونه",
    files: [{ name: "90_downloads_00.zip", id: "10Bd04PiX6CfwfWl3Rtk85sUvaev6oaqr" }],
  },
];

const grid = document.getElementById("chapterGrid");
const search = document.getElementById("chapterSearch");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
let activeFilter = "all";

function renderCard(section) {
  const files = section.files.map((file) => `
    <li>
      <code>${file.name}</code>
      <a href="${driveFile(file.id)}" target="_blank" rel="noreferrer" aria-label="باز کردن ${file.name} در Google Drive">باز کردن <span aria-hidden="true">↗</span></a>
    </li>`).join("");
  const countLabel = `${section.files.length.toLocaleString("fa-IR")} فایل ZIP`;
  return `
    <article class="chapter-card" data-group="${section.group}" data-search="${section.title} ${section.description} ${section.tags} ${section.files.map((file) => file.name).join(" ")}">
      <div class="card-topline">
        <span class="card-icon ${section.color}" aria-hidden="true">${section.icon}</span>
        <span class="card-badge ${section.id === "core" ? "required" : ""}">${section.badge}</span>
      </div>
      <h3>${section.number} · ${section.title}</h3>
      <p>${section.description}</p>
      <div class="card-footer">
        <span>${countLabel}</span>
        <details class="archive-details">
          <summary>دیدن فایل‌ها</summary>
          <ul class="archive-list">${files}</ul>
        </details>
      </div>
    </article>`;
}

function updateList() {
  const query = search.value.trim().toLocaleLowerCase("fa");
  const filtered = sections.filter((section) => {
    const matchesGroup = activeFilter === "all" || section.group === activeFilter;
    const haystack = `${section.title} ${section.description} ${section.tags} ${section.files.map((file) => file.name).join(" ")}`.toLocaleLowerCase("fa");
    return matchesGroup && haystack.includes(query);
  });
  grid.innerHTML = filtered.map(renderCard).join("");
  resultCount.textContent = `${filtered.length.toLocaleString("fa-IR")} بخش`;
  emptyState.hidden = filtered.length > 0;
}

search.addEventListener("input", updateList);
filterButtons.forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach((item) => {
    const selected = item === button;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  updateList();
}));

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === "Escape" && document.activeElement === search) {
    search.value = "";
    updateList();
    search.blur();
  }
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "باز کردن منو" : "بستن منو");
  mainNav.classList.toggle("open", !expanded);
});
mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a") && window.matchMedia("(max-width: 680px)").matches) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "باز کردن منو");
  }
});

updateList();
