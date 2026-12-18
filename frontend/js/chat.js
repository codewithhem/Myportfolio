/**
 * HEM SHUKLA - Portfolio AI Twin ("Hem AI")
 * Professional AI Assistant UI Controller with Markdown links (mailto, resume download, socials),
 * smooth animations, conversation history, typing indicator, error handling, and static fallback.
 */

(function () {
  const INITIAL_GREETING =
    "Namaste! 👋 I'm **Hem Shukla's AI Assistant**. He's an MCA student at **Invertis University** and an aspiring **Full Stack AI Engineer**.\n\nAsk me about his projects (**Silent SOS**, **Travel Bharat**), technical skills, education, resume, or how to connect with him!";

  const STARTER_PROMPTS = [
    { label: "🚀 Projects", query: "What projects has Hem built?" },
    { label: "🚨 Silent SOS", query: "Explain how the Silent SOS Emergency Web App works" },
    { label: "⚡ Tech Stack & AI", query: "Explain Hem's technical and AI skills" },
    { label: "📄 Resume", query: "Can I download Hem's resume?" },
    { label: "📩 Contact / Hire", query: "How can I contact or hire Hem?" }
  ];

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeHref(rawUrl) {
    const u = (rawUrl || "").trim();
    if (
      u.startsWith("https://") ||
      u.startsWith("http://") ||
      u.startsWith("mailto:") ||
      u.startsWith("tel:") ||
      u.startsWith("assets/")
    ) {
      return u;
    }
    return "#";
  }

  function renderAnchorTag(labelHtml, href) {
    const safeHref = sanitizeHref(href);
    if (safeHref === "#") return labelHtml;

    if (safeHref.startsWith("mailto:") || safeHref.startsWith("tel:")) {
      return `<a href="${safeHref}">${labelHtml}</a>`;
    }
    if (safeHref.includes("Hem_Shukla_Resume.pdf")) {
      return `<a href="${safeHref}" download="Hem_Shukla_Resume.pdf" target="_blank" rel="noopener noreferrer">${labelHtml}</a>`;
    }
    return `<a href="${safeHref}" target="_blank" rel="noopener noreferrer">${labelHtml}</a>`;
  }

  /**
   * XSS-safe Markdown formatter supporting [label](url), bare URLs/emails, **bold**, `code`, and line breaks.
   */
  function formatRichText(text) {
    const linkTokens = [];
    // Extract Markdown links first so bare-URL regex doesn't double-wrap them
    let working = (text || "").replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const idx = linkTokens.length;
      linkTokens.push(renderAnchorTag(escapeHtml(label), url));
      return `@@LINK_TOKEN_${idx}@@`;
    });

    let safe = escapeHtml(working);

    // Inline code `...`
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");

    // Bold **...**
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

    // Clean Markdown bullet markers (* or -) at line start into sleek • bullets
    safe = safe.replace(/^[ \t]*[\*\-]\s+/gm, "• ");

    // Auto-link remaining bare https:// URLs
    safe = safe.replace(/(https?:\/\/[^\s<)]+)/g, (url) => {
      const cleaned = url.replace(/[.,!?]+$/, "");
      const trailing = url.slice(cleaned.length);
      return `<a href="${cleaned}" target="_blank" rel="noopener noreferrer">${cleaned}</a>${trailing}`;
    });

    // Auto-link remaining bare email addresses
    safe = safe.replace(/\b([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\b/g, (mail) => {
      return `<a href="mailto:${mail}">${mail}</a>`;
    });

    // Restore Markdown links
    linkTokens.forEach((anchorHtml, idx) => {
      safe = safe.replace(`@@LINK_TOKEN_${idx}@@`, anchorHtml);
    });

    // Line breaks
    safe = safe.replace(/\n/g, "<br>");
    return safe;
  }

  /**
   * Pure static-host fallback (used only when Express /api/chat is unreachable)
   */
  function staticClientFallback(rawMessage) {
    const q = (rawMessage || "").toLowerCase();
    const cfg = typeof window !== "undefined" ? window.NBK_CONFIG : null;
    const email = cfg?.profile?.email || "hemshukla46@gmail.com";
    const insta = cfg?.profile?.socialLinks?.instagram || "https://www.instagram.com/hem_shukla/";
    const linkedin = cfg?.profile?.socialLinks?.linkedin || "https://www.linkedin.com/in/hem-shukla";
    const github = cfg?.profile?.socialLinks?.github || "https://github.com/codewithhem";
    const resume = cfg?.profile?.resumeUrl || "assets/Hem_Shukla_Resume.pdf";

    if (/\b(resume|cv|download)\b/.test(q)) {
      return `📄 You can download Hem Shukla's resume directly here: [Download Resume (PDF)](${resume})`;
    }
    if (/\b(github|git|repo|repositories|source code)\b/.test(q)) {
      return `Here is Hem's GitHub profile: [GitHub (@codewithhem)](${github})`;
    }
    if (/\b(instagram|insta|ig)\b/.test(q)) {
      return `You can connect with Hem on Instagram: [@hem_shukla](${insta})`;
    }
    if (/\b(linkedin)\b/.test(q)) {
      return `Here is Hem's verified LinkedIn profile: [LinkedIn Profile](${linkedin})`;
    }
    if (/\b(email|mail|gmail)\b/.test(q)) {
      return `You can reach Hem directly via email at [${email}](mailto:${email}).`;
    }
    if (/\b(silent|sos|emergency)\b/.test(q)) {
      return "🚨 **Silent SOS Emergency Web App** is a one-click alert app built with React.js, Node.js, Express.js, and MongoDB that shares Google Maps emergency locations with trusted contacts: [Silent SOS Live](https://silent-sos-rho.vercel.app/)";
    }
    if (/\b(travel|bharat)\b/.test(q)) {
      return "🌍 **Travel Bharat** is a full-stack tourism web app covering 28 Indian states using React.js, Node.js, Express.js, and MongoDB Atlas: [Travel Bharat Live](https://mytravelbharat.netlify.app/)";
    }
    return `Thanks for asking! You can reach Hem at [${email}](mailto:${email}), [GitHub (@codewithhem)](${github}), [LinkedIn Profile](${linkedin}), Instagram [@hem_shukla](${insta}), or view his [Download Resume (PDF)](${resume}).`;
  }

  function initAiChat() {
    const launcher = document.getElementById("hem-chat-launcher");
    const panel = document.getElementById("hem-chat-panel");
    const closeBtn = document.getElementById("hem-chat-close");
    const resetBtn = document.getElementById("hem-chat-reset");
    const messagesBox = document.getElementById("hem-chat-messages");
    const chipsBox = document.getElementById("hem-chat-chips");
    const form = document.getElementById("hem-chat-form");
    const input = document.getElementById("hem-chat-input");
    const sendBtn = document.getElementById("hem-chat-send");
    const contactTrigger = document.getElementById("hem-chat-contact-trigger");

    if (!launcher || !panel || !messagesBox || !form || !input) return;

    let history = [];
    let isBusy = false;

    const scrollToBottom = () => {
      requestAnimationFrame(() => {
        messagesBox.scrollTop = messagesBox.scrollHeight;
      });
    };

    const appendMessage = (text, sender = "bot", isError = false) => {
      const bubble = document.createElement("div");
      bubble.className = `hem-chat-msg hem-chat-msg--${sender}${isError ? " hem-chat-msg--error" : ""}`;
      bubble.innerHTML =
        sender === "bot"
          ? formatRichText(text)
          : escapeHtml(text).replace(/\n/g, "<br>");
      messagesBox.appendChild(bubble);
      scrollToBottom();
      return bubble;
    };

    const showTyping = () => {
      const loader = document.createElement("div");
      loader.className = "hem-chat-msg hem-chat-msg--bot hem-chat-typing";
      loader.id = "hem-chat-typing-indicator";
      loader.setAttribute("aria-label", "AI Twin is typing");
      loader.innerHTML = "<span></span><span></span><span></span>";
      messagesBox.appendChild(loader);
      scrollToBottom();
      return loader;
    };

    const removeTyping = () => {
      const el = document.getElementById("hem-chat-typing-indicator");
      if (el) el.remove();
    };

    const renderChips = () => {
      if (!chipsBox) return;
      chipsBox.innerHTML = "";
      STARTER_PROMPTS.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hem-chat-chip";
        btn.textContent = item.label;
        btn.addEventListener("click", () => sendMessage(item.query));
        chipsBox.appendChild(btn);
      });
    };

    const resetConversation = () => {
      history = [];
      messagesBox.innerHTML = "";
      appendMessage(INITIAL_GREETING, "bot");
      renderChips();
      if (chipsBox) chipsBox.style.display = "flex";
    };

    const openChat = () => {
      panel.classList.add("is-open");
      launcher.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
      setTimeout(() => input.focus(), 180);
    };

    const closeChat = () => {
      panel.classList.remove("is-open");
      launcher.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
    };

    async function sendMessage(rawText) {
      const text = (rawText || "").trim();
      if (!text || isBusy) return;

      isBusy = true;
      if (sendBtn) sendBtn.disabled = true;
      input.disabled = true;
      if (chipsBox) chipsBox.style.display = "none";

      appendMessage(text, "user");
      input.value = "";
      showTyping();

      let replyText = "";
      let usedErrorState = false;

      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 16000);
        const apiBase = window.NBK_CONFIG?.api?.getBaseUrl?.() || "";

        const res = await fetch(`${apiBase}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({ message: text, history })
        });
        clearTimeout(timer);

        if (res.status === 429) {
          const errData = await res.json().catch(() => ({}));
          usedErrorState = true;
          replyText = errData.error || "Too many messages sent too quickly. Please wait a moment and try again.";
        } else if (res.status === 400) {
          const errData = await res.json().catch(() => ({}));
          usedErrorState = true;
          replyText = errData.error || "Please enter a valid message.";
        } else if (!res.ok) {
          throw new Error(`Server returned ${res.status}`);
        } else {
          const data = await res.json();
          if (!data || !data.reply) {
            throw new Error("Empty reply received");
          }
          replyText = data.reply;
        }
      } catch (err) {
        console.warn("[Hem Assistant] Backend unavailable, using static fallback:", err.message);
        replyText = staticClientFallback(text);
        if (!replyText) {
          usedErrorState = true;
          replyText = "Sorry, I ran into a temporary connection issue. Please try again or email Hem directly at hemshukla46@gmail.com.";
        }
      } finally {
        removeTyping();
        appendMessage(replyText, "bot", usedErrorState);
        if (!usedErrorState) {
          history.push({ role: "user", text });
          history.push({ role: "model", text: replyText });
          if (history.length > 16) history = history.slice(-16);
        }
        isBusy = false;
        if (sendBtn) sendBtn.disabled = false;
        input.disabled = false;
        input.focus();
      }
    }

    launcher.addEventListener("click", openChat);
    if (closeBtn) closeBtn.addEventListener("click", closeChat);
    if (resetBtn) resetBtn.addEventListener("click", resetConversation);

    if (contactTrigger) {
      contactTrigger.addEventListener("click", () => {
        closeChat();
        if (typeof window.openContactModal === "function") {
          window.openContactModal();
        }
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      sendMessage(input.value);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        closeChat();
      }
    });

    resetConversation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAiChat);
  } else {
    initAiChat();
  }
})();
