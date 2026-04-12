// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.david-dion-online-mu.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.david-dion-online-mu.com/","title_tag":"Online Music Lessons Hebron for Kids | David Dion Online","meta_description":"Live online piano, guitar, and drum set lessons for kids and beginners in Hebron. Enjoy expert remote music instruction with a free first music lesson."},{"page_url":"https://www.david-dion-online-mu.com/contact-3","title_tag":"Free Music Lesson Hebron Online | David Dion Online","meta_description":"Contact David Dion in Hebron for a free online music lesson. Ask about live online piano, guitar, and drum set lessons for kids, teens, and beginners."},{"page_url":"https://www.david-dion-online-mu.com/qualifications-faq","title_tag":"Music Education & Live Online Lessons Hebron | David Dion","meta_description":"Learn about David Dion’s music education background and FAQs on live online piano, guitar, and drum set lessons for kids and beginners in Hebron."}],"keywords":["online music lessons hebron","piano lessons hebron","guitar lessons hebron","drum set lessons hebron","music lessons for kids hebron","remote music instruction hebron","beginner music lessons hebron","free music lesson hebron","music education hebron","live online lessons hebron"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.david-dion-online-mu.com/#localbusiness",
  "name": "David Dion Online Music Lessons",
  "url": "https://www.david-dion-online-mu.com/",
  "image": [
    "https://static.wixstatic.com/media/11062b_403549060c384ee6ad3fd77eac8ecc2e~mv2.jpg/v1/fill/w_128,h_96,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/11062b_403549060c384ee6ad3fd77eac8ecc2e~mv2.jpg",
    "https://static.wixstatic.com/media/7271db_b688df0adb6347e49f39835c638e417d~mv2.png/v1/fill/w_546,h_286,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/7271db_b688df0adb6347e49f39835c638e417d~mv2.png",
    "https://static.wixstatic.com/media/11062b_2b866670cbb14e92bc496b09db195d73~mv2.jpg/v1/crop/x_560,y_0,w_2240,h_2240/fill/w_121,h_121,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Child%20Playing%20Piano.jpg",
    "https://static.wixstatic.com/media/11062b_0a692dd83dfd4ec48a097f5ba2d5231b~mv2.jpg/v1/crop/x_834,y_0,w_3333,h_3333/fill/w_121,h_121,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Person%20Playing%20Piano.jpg",
    "https://static.wixstatic.com/media/486b7ae000594130a8a60088b5604c24.jpg/v1/crop/x_912,y_0,w_3648,h_3648/fill/w_121,h_121,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Hands%20Playing%20Keyboard.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/7271db_1873586b5d014b08b817b6ad0ac64f70%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/7271db_1873586b5d014b08b817b6ad0ac64f70%7Emv2.jpg",
  "description": "Offering quality remote, live piano, guitar, and drum set lessons online for children, teens, and adults, with a free first lesson.",
  "telephone": "+1-860-690-3500",
  "email": "mailto:daviddion222@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "23 Hickory Drive",
    "addressLocality": "Hebron",
    "addressRegion": "CT",
    "postalCode": "06248",
    "addressCountry": "US"
  },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "United States"
  },
  "sameAs": [
    "https://www.222dionproductions.com"
  ],
  "founder": {
    "@type": "Person",
    "name": "David Dion",
    "description": "Music educator and private instructor specializing in piano, drums, guitar, music theory, composition, and jazz improvisation."
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "30 minute music lesson",
      "description": "Recommended for beginner and intermediate students age 4-12 to learn piano, guitar, or drumset fundamentals and music reading.",
      "price": "50",
      "priceCurrency": "USD"
    },
    {
      "@type": "Offer",
      "name": "45 minute music lesson",
      "description": "Recommended for teenage and adult students focusing on piano, guitar, or drumset technical skills and preferred musical styles.",
      "price": "70",
      "priceCurrency": "USD"
    },
    {
      "@type": "Offer",
      "name": "60 minute music lesson",
      "description": "Recommended for mature students who want to study improvisation, composition, music theory, and music production in addition to instrumental skills.",
      "price": "90",
      "priceCurrency": "USD"
    }
  ],
  "review": {
    "@type": "Review",
    "author": {
      "@type": "Person",
      "name": "Gaby D."
    },
    "reviewBody": "Our homeschool student has been participating in remote piano instruction with David for nearly 2 years now, and continues to look forward to her lesson every week! He is always encouraging and very good at engaging and maintaining interest and motivation. He listens to the student and adjusts the lessons according to her level of progress and preferences in musical genre. She has progressed from being a complete beginner to truly enjoying playing increasingly complex, impressive pieces. We couldn’t be happier with his instruction!",
    "itemReviewed": {
      "@id": "https://www.david-dion-online-mu.com/#localbusiness"
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
