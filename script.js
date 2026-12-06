const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "Shukriya! Aapka message receive ho gaya hai.";
    contactForm.reset();
  });
}

const botToggle = document.getElementById("botToggle");
const botClose = document.getElementById("botClose");
const botWindow = document.getElementById("botWindow");
const botForm = document.getElementById("botForm");
const botInput = document.getElementById("botInput");
const botMessages = document.getElementById("botMessages");

function pushMsg(text, who) {
  const bubble = document.createElement("div");
  bubble.className = `msg ${who === "user" ? "msg-user" : "msg-bot"}`;
  bubble.textContent = text;
  botMessages.appendChild(bubble);
  botMessages.scrollTop = botMessages.scrollHeight;
}

function replyFor(raw) {
  const q = raw.toLowerCase();
  if (q.includes("work") || q.includes("bot") || q.includes("project") || q.includes("voice")) {
    return "Rimsha n8n/Make workflow automations, Botpress/Voiceflow AI chatbots, ElevenLabs voice agents, aur responsive web/WordPress builds par kaam karti hain.";
  }
  if (q.includes("auto") || q.includes("n8n") || q.includes("make")) {
    return "n8n aur Make ke zariye sheets, HR screening, calendar scheduling, aur AI steps ko automate kar ke time bachaya ja sakta hai.";
  }
  if (q.includes("web") || q.includes("wordpress") || q.includes("site") || q.includes("blog")) {
    return "Rimsha clean web pages, WordPress sites, aur blog setups banati hain—blog ke liye rimshanaseemblog.wordpress.com visit kar sakti hain.";
  }
  return "Automation, chatbots/voice agents, ya web builds ke baray mein pooch sakti hain, ya contact form se note bhej sakti hain.";
}

botToggle.addEventListener("click", () => {
  botWindow.classList.toggle("open");
});

botClose.addEventListener("click", () => {
  botWindow.classList.remove("open");
});

document.querySelectorAll(".bot-chips button").forEach((btn) => {
  btn.addEventListener("click", () => {
    pushMsg(btn.textContent, "user");
    setTimeout(() => pushMsg(replyFor(btn.dataset.q), "bot"), 220);
  });
});

botForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = botInput.value.trim();
  if (!val) return;
  pushMsg(val, "user");
  botInput.value = "";
  setTimeout(() => pushMsg(replyFor(val), "bot"), 220);
});
