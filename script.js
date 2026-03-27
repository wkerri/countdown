let targetHour = 15;
let targetMinute = 30;

const countdownEl = document.getElementById("countdown");
const labelEl = document.getElementById("targetLabel");

const btn330 = document.getElementById("btn330");
const btn500 = document.getElementById("btn500");

btn330.onclick = () => {
  targetHour = 15;
  targetMinute = 30;
  setActive(btn330);
  labelEl.textContent = "Counting down to 3:30 PM";
};

btn500.onclick = () => {
  targetHour = 17;
  targetMinute = 0;
  setActive(btn500);
  labelEl.textContent = "Counting down to 5:00 PM";
};

function setActive(activeBtn) {
  [btn330, btn500].forEach(btn => btn.classList.remove("active"));
  activeBtn.classList.add("active");
}

function updateCountdown() {
  const now = new Date();

  let target = new Date();
  target.setHours(targetHour, targetMinute, 0, 0);

  if (now > target) {
    target.setDate(target.getDate() + 1);
  }

  const diff = target - now;

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownEl.textContent =
    `${String(hours).padStart(2, '0')}:` +
    `${String(minutes).padStart(2, '0')}:` +
    `${String(seconds).padStart(2, '0')}`;
}

setInterval(updateCountdown, 1000);
updateCountdown();