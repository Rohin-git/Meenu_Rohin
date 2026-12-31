// Countdown to the ceremony (India time, +05:30, so guests abroad see the right moment).
// Change the date below: YYYY-MM-DDTHH:MM:SS+05:30
const target = new Date("2027-04-19T10:30:00+05:30");
function tick(){
  const diff = Math.max(0, target - new Date());
  document.getElementById("d").textContent = Math.floor(diff / 864e5);
  document.getElementById("h").textContent = Math.floor(diff / 36e5) % 24;
  document.getElementById("m").textContent = Math.floor(diff / 6e4) % 60;
}
tick();
setInterval(tick, 30000);
