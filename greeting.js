const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour >= 5 && hour <= 11) {
  greeting.textContent = "Selamat Pagi 👋";
} else if (hour >= 12 && hour <= 14) {
  greeting.textContent = "Selamat Siang ☀️";
} else if (hour >= 15 && hour <= 17) {
  greeting.textContent = "Selamat Sore 🌆";
} else {
  greeting.textContent = "Selamat Malam 🌙";
}
