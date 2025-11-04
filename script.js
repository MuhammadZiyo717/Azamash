document.addEventListener("DOMContentLoaded", () => {
  const themeBtn = document.querySelector(".theme-toggle");
  const body = document.body;

  // 🔄 Dark/Light Mode
  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
    themeBtn.textContent = "☀️";
  }

  themeBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    const mode = body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", mode);
    themeBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
  });

  // 💼 Portfolio loyihalar
  const projects = [
    { title: "Online Do‘kon", img: "https://picsum.photos/400/250?1" },
    { title: "Blog Platforma", img: "https://picsum.photos/400/250?2" },
    { title: "Portfolio Web", img: "https://picsum.photos/400/250?3" },
    { title: "AI Chatbot", img: "https://picsum.photos/400/250?4" },
  ];

  const projectList = document.getElementById("project-list");
  projects.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<img src="${p.img}" alt="${p.title}" /><h3>${p.title}</h3>`;
    projectList.appendChild(div);
  });

  // 📝 Blog maqolalar
  const blogs = [
    { title: "React Hooks haqida", desc: "Hooks bilan ishlash sirlari" },
    { title: "Dark Mode JS orqali", desc: "localStorage bilan saqlash" },
    { title: "Frontend Trendlar 2025", desc: "Eng so‘nggi texnologiyalar" },
  ];

  const blogList = document.getElementById("blog-list");
  blogs.forEach(b => {
    const card = document.createElement("div");
    card.className = "blog-card";
    card.innerHTML = `<h4>${b.title}</h4><p>${b.desc}</p>`;
    blogList.appendChild(card);
  });

  // 📬 Aloqa formasi
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.name.value;
    msg.textContent = `Rahmat, ${name}! Xabaringiz yuborildi ✅`;
    form.reset();
  });

  // 🔥 Scroll animatsiya
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll("section").forEach(sec => {
    observer.observe(sec);
  });
});
