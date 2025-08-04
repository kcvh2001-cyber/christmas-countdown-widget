function updateCountdown() {
  const now = new Date();
  const xmas = new Date(now.getFullYear(), 11, 25); // December = 11
  if (now > xmas) xmas.setFullYear(now.getFullYear() + 1);

  const diff = xmas - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("countdown").textContent =
    `${days}d ${hours}h ${mins}m ${secs}s`;
}

updateCountdown();
setInterval(updateCountdown, 1000);
