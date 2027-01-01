// Dark mode toggle
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  themeBtn.textContent = dark ? "Light mode" : "Dark mode";
});

// Contact form (demo only: nothing is sent anywhere)
const form = document.getElementById("contactForm");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  document.getElementById("status").textContent =
    `Thanks, ${name}. This is a demo, so your message was not sent.`;
  form.reset();
});

// Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
