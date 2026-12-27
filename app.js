document.addEventListener("DOMContentLoaded", () => {
  // Global elements
  const nav = document.getElementById("nav");
  const yr = document.getElementById("yr");
  
  // Update year
  if (yr) yr.textContent = new Date().getFullYear();
  
  // Navbar scroll background effect
  if (nav) {
    window.addEventListener("scroll", () => {
      nav.classList.toggle("scrolled", window.scrollY > 20);
    });
  }

  // Mobile Menu Initialization
  initMobileMenu();

  // Fetch content
  fetchContent();
});

let globalContent = null;

async function fetchContent() {
  try {
    const response = await fetch("api/content.php");
    if (!response.ok) {
      throw new Error("Failed to fetch content");
    }
    const content = await response.json();
    globalContent = content;
    
    // Render Page Content
    renderProfile(content);
    renderHero(content);
    renderAbout(content);
    renderShowreel(content);
    renderContact(content);
    
    // Render Portfolio if on portfolio page
    if (document.getElementById("grid-short_form")) {
      renderPortfolio(content.portfolio_items || []);
    }

    // Initialize animations after rendering
    initRevealAnimations();
  } catch (error) {
    console.error("Error loading content:", error);
  }
}

// Helper to escape HTML tags
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Helper to parse YouTube Video ID
function getYouTubeId(url) {
  if (!url) return "";
  
  // Trim whitespaces
  url = url.trim();
  
  // Alphanumeric 11 characters is likely already a video ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) {
    return url;
  }
  
  // Check for various youtube URL formats
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/|live\/)([^#\&\?]*).*/;
  const match = url.match(regExp);
  
  return (match && match[2].length === 11) ? match[2] : "";
}

function renderProfile(content) {
  const profile = content.profile || {};
  
  // Update brand/logo names
  document.querySelectorAll(".dyn-brand").forEach(el => {
    const dot = '<span class="dot"></span>';
    el.innerHTML = dot + escapeHtml(profile.name || "ARCP Studio");
  });

  // Footer text
  const footerText = document.getElementById("footer-text");
  if (footerText) {
    footerText.textContent = profile.footer || "Video editing & visuals · Freelance";
  }

  // Dynamic Favicon
  const faviconLink = document.getElementById("favicon-link");
  if (faviconLink && profile.favicon) {
    faviconLink.href = profile.favicon + "?v=" + new Date().getTime();
  }
}

function renderHero(content) {
  const hero = content.hero || {};
  
  const eyebrow = document.getElementById("hero-eyebrow");
  const title = document.getElementById("hero-title");
  const copy = document.getElementById("hero-copy");
  
  if (eyebrow) eyebrow.innerHTML = `<span class="tc">A.R.C.P</span> — ${escapeHtml(hero.eyebrow)}`;
  
  if (title) {
    // Process title to support orange gradient on em tags or formatting
    // Let's replace brackets like [word] with <span class="em">word</span> or render it safely
    let titleHtml = escapeHtml(hero.title);
    titleHtml = titleHtml.replace(/\[(.*?)\]/g, '<span class="em">$1</span>');
    title.innerHTML = titleHtml;
  }
  
  if (copy) copy.textContent = hero.copy;
  
  // Update WhatsApp CTA Links
  updateWhatsAppLinks(hero.whatsapp_number, hero.whatsapp_message);

  // Render hero video loop if uploaded
  const videoContainer = document.getElementById("hero-video-container");
  if (videoContainer && hero.video_url) {
    // Remove placeholder replace-tag
    const placeholder = document.getElementById("hero-video-placeholder");
    if (placeholder) placeholder.style.display = "none";
    
    // Parse YouTube ID
    const ytId = getYouTubeId(hero.video_url);
    
    if (ytId) {
      // Remove any existing video element if present
      const existingVideo = videoContainer.querySelector("video");
      if (existingVideo) existingVideo.remove();
      
      // Check if iframe already exists, otherwise create it
      let iframeEl = videoContainer.querySelector("iframe");
      if (!iframeEl) {
        iframeEl = document.createElement("iframe");
        iframeEl.style.position = "absolute";
        iframeEl.style.inset = "0";
        iframeEl.style.width = "100%";
        iframeEl.style.height = "100%";
        iframeEl.style.border = "0";
        iframeEl.style.pointerEvents = "auto"; // allows user interaction (play/pause)
        iframeEl.style.zIndex = "0";
        videoContainer.appendChild(iframeEl);
      }
      iframeEl.src = `https://www.youtube.com/embed/${ytId}?autoplay=0&loop=1&playlist=${ytId}&controls=1&showinfo=0&rel=0&playsinline=1&enablejsapi=1`;
    } else {
      // Fallback to standard MP4 loop
      // Remove any existing iframe element if present
      const existingIframe = videoContainer.querySelector("iframe");
      if (existingIframe) existingIframe.remove();
      
      let videoEl = videoContainer.querySelector("video");
      if (!videoEl) {
        videoEl = document.createElement("video");
        videoEl.autoplay = false;
        videoEl.muted = false;
        videoEl.loop = true;
        videoEl.controls = true;
        videoEl.playsInline = true;
        videoEl.style.position = "absolute";
        videoEl.style.inset = "0";
        videoEl.style.width = "100%";
        videoEl.style.height = "100%";
        videoEl.style.objectFit = "cover";
        videoEl.style.zIndex = "0";
        videoContainer.appendChild(videoEl);
      }
      videoEl.src = hero.video_url;
    }
  }
}

function updateWhatsAppLinks(number, message) {
  if (!number) return;
  const sanitizedNum = number.replace(/[^0-9]/g, "");
  const waUrl = `https://wa.me/${sanitizedNum}?text=${encodeURIComponent(message || "")}`;
  
  document.querySelectorAll(".dyn-wa-link").forEach(link => {
    link.href = waUrl;
  });
}

function renderAbout(content) {
  const about = content.about || {};
  
  const eyebrow = document.getElementById("about-eyebrow");
  const title = document.getElementById("about-title");
  const copyContainer = document.getElementById("about-copy-container");
  const toolsContainer = document.getElementById("about-tools-container");
  const certContainer = document.getElementById("about-certification-container");
  const portraitContainer = document.getElementById("about-portrait-container");
  
  if (eyebrow) eyebrow.innerHTML = `<span class="tc">00:01</span> — ${escapeHtml(about.kicker || "Who I am")}`;
  if (title) title.textContent = about.title;
  
  if (copyContainer) {
    let copyHtml = "";
    if (about.copy_1) copyHtml += `<p>${escapeHtml(about.copy_1)}</p>`;
    if (about.copy_2) copyHtml += `<p>${escapeHtml(about.copy_2)}</p>`;
    if (about.copy_3) copyHtml += `<p>${escapeHtml(about.copy_3)}</p>`;
    copyContainer.innerHTML = copyHtml;
  }
  
  if (toolsContainer && about.tools) {
    const toolsArray = about.tools.split(",").map(t => t.trim()).filter(Boolean);
    toolsContainer.innerHTML = toolsArray.map(t => `<span class="chip">${escapeHtml(t)}</span>`).join("");
  }
  
  if (certContainer) {
    if (about.certification_text) {
      const isComing = about.certification_text.toLowerCase().includes("coming");
      const styleStr = isComing ? ' style="border-style:dashed;color:var(--muted-2)"' : '';
      certContainer.innerHTML = `<span class="chip"${styleStr}>${escapeHtml(about.certification_text)}</span>`;
    } else {
      certContainer.innerHTML = `<span class="chip" style="border-style:dashed;color:var(--muted-2)">No certifications yet</span>`;
    }
  }

  // Portrait Image
  if (portraitContainer && about.portrait_image) {
    const placeholder = document.getElementById("portrait-placeholder");
    if (placeholder) placeholder.style.display = "none";
    
    let imgEl = portraitContainer.querySelector("img");
    if (!imgEl) {
      imgEl = document.createElement("img");
      imgEl.alt = "Aditya Portrait";
      portraitContainer.appendChild(imgEl);
    }
    imgEl.src = about.portrait_image;
  }
}

function renderShowreel(content) {
  const showreel = content.showreel || {};
  
  const eyebrow = document.getElementById("showreel-eyebrow");
  const title = document.getElementById("showreel-title");
  const trigger = document.getElementById("showreel-trigger");
  
  if (eyebrow) eyebrow.innerHTML = `<span class="tc">00:02</span> — ${escapeHtml(showreel.kicker || "Video profile")}`;
  if (title) title.textContent = showreel.title;
  
  if (trigger && showreel.video_url) {
    // Check if it's a YouTube URL and extract ID for thumbnail if available
    const videoId = getYouTubeId(showreel.video_url);
    if (videoId) {
      // Set high quality YouTube thumbnail as background
      const placeholder = document.getElementById("showreel-placeholder");
      if (placeholder) placeholder.style.display = "none";
      
      let imgEl = trigger.querySelector("img");
      if (!imgEl) {
        imgEl = document.createElement("img");
        trigger.appendChild(imgEl);
      }
      imgEl.src = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
      imgEl.addEventListener("error", () => {
        imgEl.src = `https://img.youtube.com/vi/${videoId}/0.jpg`; // Fallback image size
      });
    }
    
    // Click play trigger
    trigger.onclick = () => {
      playInline(trigger, showreel.video_url);
    };
  }
}

function renderContact(content) {
  const contact = content.contact || {};
  
  const eyebrow = document.getElementById("contact-eyebrow");
  const title = document.getElementById("contact-title");
  const copy = document.getElementById("contact-copy");
  
  if (eyebrow) eyebrow.innerHTML = `<span class="tc">00:03</span> — ${escapeHtml(contact.kicker || "Get in touch")}`;
  if (title) title.textContent = contact.title;
  if (copy) copy.textContent = contact.copy;
  
  // Channels
  const emailLink = document.getElementById("contact-email-link");
  const emailVal = document.getElementById("contact-email-val");
  if (emailLink && emailVal) {
    emailLink.href = `mailto:${contact.email || "hello@arcpstudio.com"}`;
    emailVal.textContent = contact.email || "hello@arcpstudio.com";
  }
  
  const instaLink = document.getElementById("contact-instagram-link");
  const instaVal = document.getElementById("contact-instagram-val");
  if (instaLink && instaVal) {
    instaLink.href = `https://instagram.com/${contact.instagram || "arcp.studio"}`;
    instaVal.textContent = `@${contact.instagram || "arcp.studio"}`;
  }
  
  const tiktokLink = document.getElementById("contact-tiktok-link");
  const tiktokVal = document.getElementById("contact-tiktok-val");
  if (tiktokLink && tiktokVal) {
    tiktokLink.href = `https://tiktok.com/@${contact.tiktok || "arcp.studio"}`;
    tiktokVal.textContent = `@${contact.tiktok || "arcp.studio"}`;
  }

  const linkedinLink = document.getElementById("contact-linkedin-link");
  const linkedinVal = document.getElementById("contact-linkedin-val");
  const linkedinTag = document.getElementById("contact-linkedin-tag");
  if (linkedinLink && linkedinVal && linkedinTag) {
    if (contact.linkedin && contact.linkedin.toLowerCase() !== "coming soon") {
      linkedinLink.href = contact.linkedin.startsWith("http") ? contact.linkedin : `https://linkedin.com/in/${contact.linkedin}`;
      linkedinVal.textContent = contact.linkedin.split("/").pop();
      linkedinTag.textContent = "Link";
      linkedinLink.style.opacity = "1";
      linkedinLink.classList.remove("soon");
    } else {
      linkedinLink.removeAttribute("href");
      linkedinVal.textContent = "Coming soon";
      linkedinTag.textContent = "Later";
      linkedinLink.style.opacity = "0.5";
      linkedinLink.classList.add("soon");
    }
  }
}

function renderPortfolio(items) {
  const categories = ["short_form", "long_form", "motion_graphics", "color_grading"];
  
  categories.forEach(cat => {
    const grid = document.getElementById(`grid-${cat}`);
    if (!grid) return;
    
    const catItems = items.filter(item => item.category === cat);
    
    if (catItems.length === 0) {
      grid.innerHTML = cat === "color_grading" ? "" : `<div class="empty-state">No portfolio items in this category yet.</div>`;
      return;
    }
    
    let html = "";
    
    catItems.forEach((item, idx) => {
      const videoId = getYouTubeId(item.video_url);
      
      if (cat === "color_grading") {
        // Render color grading comparison slider
        const before = item.before_image || "";
        const after = item.after_image || "";
        
        html += `
          <div class="frame grading-slider" style="--split: 50%;">
            ${before ? `<img class="before-img" src="${escapeHtml(before)}" alt="Before">` : `<div class="before-img" style="background:#1A1C1E;display:flex;align-items:center;justify-content:center;color:var(--muted)">Before (No image)</div>`}
            ${after ? `<img class="after-img" src="${escapeHtml(after)}" alt="After">` : `<div class="after-img" style="background:#14201F;display:flex;align-items:center;justify-content:center;color:var(--accent)">After (No image)</div>`}
            <div class="divider"></div>
            <span class="lbl b">Before</span>
            <span class="lbl a">After</span>
            <span class="corner c-tl"></span><span class="corner c-br"></span>
          </div>
        `;
      } else {
        // Standard video item
        let thumbUrl = item.thumbnail || "";
        if (!thumbUrl && videoId) {
          // Auto generate YouTube thumbnail if none provided
          thumbUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        }
        
        const aspectText = cat === "short_form" ? "9:16" : (cat === "motion_graphics" ? "4:3" : "16:9");
        const durBadge = item.duration && item.duration !== "0:00" ? `<span class="dur">${escapeHtml(item.duration)}</span>` : "";
        const isFirstShort = cat === "short_form" && idx === 0;
        const snipMarkup = isFirstShort
          ? `<a class="intip" data-benda="c1" data-k="s" data-u="34" data-w="130" data-h="90" data-v="19" data-tilt="-6" style="left:6px;bottom:auto;top:-81px" href="${escapeHtml(item.video_url || "#")}" target="_blank" rel="noopener"><canvas aria-hidden="true"></canvas><span class="kata ka" style="left:126px;bottom:24px">Start here!</span></a>`
          : "";
        const cardIdAttr = isFirstShort ? ` id="c1"` : "";
        
        html += `
          <div class="kr bd">
            ${snipMarkup}
            <div class="frame"${cardIdAttr} onclick="playInline(this, '${escapeHtml(item.video_url)}')">
              ${thumbUrl ? `<img class="thumb" src="${escapeHtml(thumbUrl)}" alt="${escapeHtml(item.title)}">` : ""}
              <span class="corner c-tl"></span><span class="corner c-br"></span>
              <div class="rt"><b>${aspectText}</b>${escapeHtml(item.title)}</div>
              ${durBadge}
            </div>
          </div>
        `;
      }
    });
    
    grid.innerHTML = html;
  });
  
  // Bind events for color grading sliders
  initColorGradingSliders();

  // Initialize 3D mascots after CMS portfolio DOM is ready
  if (!window.__arcpMascotsLoaded) {
    window.__arcpMascotsLoaded = true;
    import("./assets/maskot/intip.js").catch(() => {});
  }
}

function initColorGradingSliders() {
  document.querySelectorAll(".grading-slider").forEach(slider => {
    const handleMove = (e) => {
      const rect = slider.getBoundingClientRect();
      let clientX = e.clientX;
      if (e.touches && e.touches[0]) {
        clientX = e.touches[0].clientX;
      }
      const x = clientX - rect.left;
      let pct = (x / rect.width) * 100;
      if (pct < 0) pct = 0;
      if (pct > 100) pct = 100;
      slider.style.setProperty("--split", `${pct}%`);
    };
    
    slider.addEventListener("mousemove", handleMove);
    slider.addEventListener("touchmove", handleMove);
  });
}

// YT Modal Logic
const modal = document.getElementById("video-modal");
const modalOverlay = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");
const modalIframe = document.getElementById("modal-iframe");

if (modal && modalClose && modalOverlay) {
  const closeModal = () => {
    modal.classList.remove("active");
    modal.classList.remove("vertical");
    if (modalIframe) modalIframe.src = "";
  };
  
  modalClose.onclick = closeModal;
  modalOverlay.onclick = closeModal;
}

function openModal(videoUrl, isVertical = false) {
  if (!modal || !modalIframe) return;
  
  const videoId = getYouTubeId(videoUrl);
  if (!videoId) {
    alert("Could not load video player. Invalid YouTube ID.");
    return;
  }
  
  // Set vertical style for Shorts
  if (isVertical) {
    modal.classList.add("vertical");
  } else {
    modal.classList.remove("vertical");
  }
  
  modalIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  modal.classList.add("active");
}

function initRevealAnimations() {
  // Reveal animation on scroll
  const io = new IntersectionObserver((es) => {
    es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: .12 });
  
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

// Play YouTube video inline replacing thumbnail/overlay
function playInline(frameEl, videoUrl) {
  const videoId = getYouTubeId(videoUrl);
  if (!videoId) {
    alert("Could not load video player. Invalid YouTube ID.");
    return;
  }
  
  // Remove existing iframe if present
  const existing = frameEl.querySelector("iframe");
  if (existing) existing.remove();
  
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&controls=1&playsinline=1`;
  iframe.style.position = "absolute";
  iframe.style.inset = "0";
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "0";
  iframe.style.zIndex = "5";
  
  // Hide replace tags / play button overlays
  const placeholder = frameEl.querySelector(".replace-tag");
  if (placeholder) placeholder.style.display = "none";
  const playBtn = frameEl.querySelector(".play");
  if (playBtn) playBtn.style.display = "none";
  
  frameEl.onclick = null;
  frameEl.style.cursor = "default";
  
  frameEl.appendChild(iframe);
}

// Mobile navigation menu toggle and overlay close handlers
function initMobileMenu() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-mobile");
  if (!toggle || !menu) return;
  
  toggle.onclick = (e) => {
    e.stopPropagation();
    menu.classList.toggle("active");
    toggle.classList.toggle("open");
  };
  
  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      menu.classList.remove("active");
      toggle.classList.remove("open");
    }
  });
  
  // Close menu when clicking a link
  menu.querySelectorAll("a").forEach(link => {
    link.onclick = () => {
      menu.classList.remove("active");
      toggle.classList.remove("open");
    };
  });
}
