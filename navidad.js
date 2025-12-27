// **** SELECTORS ****
const deadline = document.querySelector(".deadline");
const deadlineFormat = document.querySelectorAll(".deadline-format h2");

// **** get current date ****
const now = new Date();
const currentYear = now.getFullYear();

// **** New Year Date (Jan 1st, 00:00 of next year) ****
const newYearDate = new Date(currentYear + 1, 0, 1, 0, 0, 0);
const newYearTime = newYearDate.getTime();

// **** FUNCTION ****
function getRemainingTime() {
  const currentTime = new Date().getTime();
  const timeDifference = newYearTime - currentTime;

  // values in ms
  const oneSec = 1000;
  const oneMin = 60 * oneSec;
  const oneHour = 60 * oneMin;
  const oneDay = 24 * oneHour;

  // calculate values
  const days = Math.floor(timeDifference / oneDay);
  const hours = Math.floor((timeDifference % oneDay) / oneHour);
  const mins = Math.floor((timeDifference % oneHour) / oneMin);
  const secs = Math.floor((timeDifference % oneMin) / oneSec);

  const arr = [days, hours, mins, secs];

  const format = (item) => (item < 10 ? `0${item}` : item);

  deadlineFormat.forEach((item, index) => {
    item.textContent = format(arr[index]);
  });

  // When New Year arrives
  if (timeDifference <= 0) {
    clearInterval(countdown);
    deadline.classList.add("cover");
    deadline.innerHTML = `<h3>🎉 ¡Feliz Año Nuevo! Que este año venga cargado de éxitos 🚀</h3>`;
  }
}

// **** countdown ****
const countdown = setInterval(getRemainingTime, 1000);
getRemainingTime();
