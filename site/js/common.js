document.addEventListener("DOMContentLoaded", function () {
  'use strict';

  var body = document.querySelector("body");
  var menuOpenButton = document.querySelector(".nav-button");
  var menuCloseButton = document.querySelector(".nav__icon-close");
  var menu = document.querySelector(".main-nav");

  if (menuOpenButton && menuCloseButton && menu) {
    var menuFocusableSelector = 'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
    var desktopMenu = window.matchMedia("(min-width: 1025px)");
    var backgroundItems = Array.from(document.querySelectorAll("#main-content, .footer, .top, .logo, .header-utility, .nav-button"));
    var previousInert = new Map();

    function focusableMenuItems() {
      return Array.from(menu.querySelectorAll(menuFocusableSelector)).filter(function (item) {
        if (!item.getClientRects().length) return false;
        for (var parent = item.parentElement; parent && parent !== menu; parent = parent.parentElement) {
          if (parent.tagName === "DETAILS" && !parent.open && !parent.querySelector("summary").contains(item)) return false;
        }
        return true;
      });
    }

    function menuOpen() {
      if (desktopMenu.matches) return;
      menu.classList.add("is-open");
      menuOpenButton.setAttribute("aria-expanded", "true");
      var closeLabel = typeof menuOpenButton.getAttribute === "function" ? menuOpenButton.getAttribute("data-label-close") : null;
      menuOpenButton.setAttribute("aria-label", closeLabel || "Close navigation menu");
      body.classList.add("menu-open");
      menuCloseButton.focus();
      backgroundItems.forEach(function (item) {
        previousInert.set(item, item.inert);
        item.inert = true;
      });
    }

    function menuClose(restoreFocus) {
      menu.classList.remove("is-open");
      menuOpenButton.setAttribute("aria-expanded", "false");
      var openLabel = typeof menuOpenButton.getAttribute === "function" ? menuOpenButton.getAttribute("data-label-open") : null;
      menuOpenButton.setAttribute("aria-label", openLabel || "Open navigation menu");
      body.classList.remove("menu-open");
      previousInert.forEach(function (wasInert, item) { item.inert = wasInert; });
      previousInert.clear();
      if (restoreFocus) menuOpenButton.focus();
    }

    menuOpenButton.addEventListener("click", function () {
      if (menu.classList.contains("is-open")) menuClose(false);
      else menuOpen();
    });

    menuCloseButton.addEventListener("click", function () {
      menuClose(true);
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuClose(false);
      });
    });

    desktopMenu.addEventListener("change", function () {
      var wasOpen = menu.classList.contains("is-open");
      var focusWasInMenu = menu.contains(document.activeElement);
      menuClose(false);
      if (focusWasInMenu) {
        if (desktopMenu.matches) menu.querySelector(".nav__list--primary a").focus();
        else if (!wasOpen) menuOpenButton.focus();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (!menu.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        menuClose(true);
        return;
      }

      if (event.key !== "Tab") return;
      var items = focusableMenuItems();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  var btnScrollToTop = document.querySelector(".top");
  var topTarget = document.querySelector("#page-top");

  if (btnScrollToTop) {
    var wideGutter = window.matchMedia("(min-width: 1400px)");
    function updateScrollTopButton() {
      var active = wideGutter.matches && window.scrollY > window.innerHeight;
      btnScrollToTop.classList.toggle("is-active", active);
      btnScrollToTop.hidden = !active;
    }

    window.addEventListener("scroll", updateScrollTopButton, { passive: true });
    window.addEventListener("resize", updateScrollTopButton, { passive: true });
    wideGutter.addEventListener("change", updateScrollTopButton);
    updateScrollTopButton();
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    var active = document.activeElement;
    var openDetails = active && active.closest ? active.closest("details[open]") : null;
    if (!openDetails) {
      openDetails = document.querySelector(".presentation-entry__details[open], .teaching-workshop__photo-details[open], .software-related[open]");
    }
    if (!openDetails || openDetails.matches(".publication-filter, .compact-path__entry")) return;
    event.preventDefault();
    openDetails.open = false;
    var summary = openDetails.querySelector("summary");
    if (summary) summary.focus();
  });

  var themeToggle = document.querySelector("[data-theme-toggle]");
  var logoImage = document.querySelector(".logo__image[data-light-src]");
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');
  var darkQuery = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

  function getActiveTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return darkQuery && darkQuery.matches ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    var isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", theme);
    if (themeColorMeta) themeColorMeta.setAttribute("content", isDark ? "#111214" : "#f2f6ff");
    if (themeToggle) {
      var labelLight = themeToggle.getAttribute("data-label-light") || "Switch to light mode";
      var labelDark = themeToggle.getAttribute("data-label-dark") || "Switch to dark mode";
      themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
      themeToggle.setAttribute("aria-label", isDark ? labelLight : labelDark);
      themeToggle.setAttribute("title", isDark ? labelLight : labelDark);
    }
    if (logoImage && persist) {
      logoImage.setAttribute("src", logoImage.getAttribute(isDark ? "data-dark-src" : "data-light-src"));
    }
    if (persist) {
      try { localStorage.setItem("ha_theme", theme); } catch (e) {}
    }
  }

  if (themeToggle) {
    applyTheme(getActiveTheme(), false);
    themeToggle.addEventListener("click", function () {
      applyTheme(getActiveTheme() === "dark" ? "light" : "dark", true);
    });
    if (darkQuery && darkQuery.addEventListener) {
      darkQuery.addEventListener("change", function (event) {
        var saved = null;
        try { saved = localStorage.getItem("ha_theme"); } catch (e) {}
        if (saved === "dark" || saved === "light") return;
        applyTheme(event.matches ? "dark" : "light", false);
        if (logoImage) {
          logoImage.setAttribute("src", logoImage.getAttribute(event.matches ? "data-dark-src" : "data-light-src"));
        }
      });
    }
  }

  document.querySelectorAll("[data-back-to-top]").forEach(function (control) {
    control.addEventListener("click", function (event) {
      event.preventDefault();
      if (topTarget) topTarget.focus({ preventScroll: true });
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
    });
  });
});
