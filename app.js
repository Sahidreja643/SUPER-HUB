
import { APP_CONFIG } from "./config.js";
import {
  initLanguage,
  changeLanguage
} from "./js/language.js";

// Telegram Mini App
const telegram = window.Telegram?.WebApp;

if (telegram) {
  telegram.ready();
  telegram.expand();

  if (typeof telegram.setHeaderColor === "function") {
    telegram.setHeaderColor("#100d1d");
  }

  if (typeof telegram.setBackgroundColor === "function") {
    telegram.setBackgroundColor("#100d1d");
  }
}

// HTML element খোঁজার function
const $ = (selector) => document.querySelector(selector);

// Toast notification
let toastTimer;

function showToast(message) {
  const toast = $("#toast");

  if (!toast) {
    console.log(message);
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ব্যবহারকারীর নাম দেখানো
function updateUser() {
  const user = telegram?.initDataUnsafe?.user;
  const userName = $("#userName");

  if (userName && user) {
    userName.textContent =
      user.first_name || "SUPER HUB User";
  }
}

// Category buttons
function setupCategories() {
  document.querySelectorAll(".category-card").forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.category;

      if (!category) {
        showToast("এই বিভাগের তথ্য পাওয়া যায়নি");
        return;
      }

      openCategory(category);
    });
  });
}

// Category open
function openCategory(category) {
  const messages = {
    ai: "AI Studio এখনো তৈরি করা হচ্ছে",
    social: "Social বিভাগ এখনো তৈরি করা হচ্ছে",
    community: "Community বিভাগ এখনো তৈরি করা হচ্ছে",
    love: "Love & Status এখনো তৈরি করা হচ্ছে",
    islamic: "Islamic Corner এখনো তৈরি করা হচ্ছে",
    learn: "Learn & Earn এখনো তৈরি করা হচ্ছে",
    quiz: "Quiz Zone এখনো তৈরি করা হচ্ছে",
    video: "Entertainment এখনো তৈরি করা হচ্ছে",
    tools: "Smart Tools এখনো তৈরি করা হচ্ছে",
    profile: "Profile বিভাগ এখনো তৈরি করা হচ্ছে",
    premium: "Premium বিভাগ এখনো তৈরি করা হচ্ছে",
    admin: "Admin Panel এখনো তৈরি করা হচ্ছে"
  };

  showToast(messages[category] || "এই বিভাগটি এখনো তৈরি করা হয়নি");
}

// Bottom navigation
function setupNavigation() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      const page = button.dataset.page;

      if (!page) return;

      document.querySelectorAll(".nav-item").forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      if (page === "home") {
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });

        return;
      }

      const messages = {
        explore: "Explore বিভাগ এখনো তৈরি করা হচ্ছে",
        create: "Create বিভাগ এখনো তৈরি করা হচ্ছে",
        community: "Community বিভাগ এখনো তৈরি করা হচ্ছে",
        profile: "Profile বিভাগ এখনো তৈরি করা হচ্ছে"
      };

      showToast(messages[page] || "এই পেজটি এখনো তৈরি করা হয়নি");
    });
  });
}

// Search
function setupSearch() {
  const input = $("#searchInput");
  const button = $("#searchBtn");

  if (!input || !button) {
    console.warn("Search elements not found");
    return;
  }

  function search() {
    const query = input.value.trim().toLowerCase();

    if (!query) {
      showToast("কিছু লিখে সার্চ করুন");
      return;
    }

    const cards = [
      ...document.querySelectorAll(".category-card")
    ];

    let matchCount = 0;

    cards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const matched = text.includes(query);

      card.style.display = matched ? "" : "none";

      if (matched) matchCount++;
    });

    showToast(
      matchCount > 0
        ? matchCount + "টি বিভাগ পাওয়া গেছে"
        : "কোনো বিভাগ পাওয়া যায়নি"
    );
  }

  button.addEventListener("click", search);

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      search();
    }
  });

  input.addEventListener("input", () => {
    if (!input.value.trim()) {
      document.querySelectorAll(".category-card").forEach((card) => {
        card.style.display = "";
      });
    }
  });
}

// Language
function setupLanguage() {
  const button = $("#languageBtn");

  if (!button) {
    console.warn("Language button not found");
    return;
  }

  const languages = ["bn", "en", "hi"];

  function updateLanguageButton(language) {
    button.textContent =
      language === "bn" ? "বাংলা" :
      language === "en" ? "English" :
      "हिन्दी";
  }

  const current =
    localStorage.getItem("superhub_language") ||
    APP_CONFIG.DEFAULT_LANGUAGE;

  updateLanguageButton(current);

  button.addEventListener("click", () => {
    const savedLanguage =
      localStorage.getItem("superhub_language") ||
      APP_CONFIG.DEFAULT_LANGUAGE;

    const currentIndex = languages.indexOf(savedLanguage);
    const nextIndex = (currentIndex + 1) % languages.length;
    const nextLanguage = languages[nextIndex];

    changeLanguage(nextLanguage);

    updateLanguageButton(nextLanguage);

    showToast("Language changed");
  });
}

// Notifications
function setupNotifications() {
  const button = $("#notificationBtn");

  if (!button) return;

  button.addEventListener("click", () => {
    showToast("এখনো কোনো নতুন নোটিফিকেশন নেই");
  });
}

// Quiz button
function setupChallenge() {
  const button = $("#quizBtn");

  if (!button) return;

  button.addEventListener("click", () => {
    openCategory("quiz");
  });
}

// Start application
async function startApp() {
  await initLanguage();

  updateUser();

  setupCategories();
  setupNavigation();
  setupSearch();
  setupLanguage();
  setupNotifications();
  setupChallenge();

  console.log(APP_CONFIG.NAME + " started successfully");
}

// Application initialization
startApp().catch((error) => {
  console.error("App startup error:", error);
  showToast("অ্যাপ চালু করতে সমস্যা হয়েছে");
});
    
