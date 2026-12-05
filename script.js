// Countdown to the ceremony. Change the date below (YYYY-MM-DDTHH:MM, local time).
const target = new Date("2027-04-19T11:00:00");
function tick(){
  const diff = Math.max(0, target - new Date());
  document.getElementById("d").textContent = Math.floor(diff / 864e5);
  document.getElementById("h").textContent = Math.floor(diff / 36e5) % 24;
  document.getElementById("m").textContent = Math.floor(diff / 6e4) % 60;
}
tick();
setInterval(tick, 30000);
