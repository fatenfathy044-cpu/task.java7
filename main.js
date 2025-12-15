// ________________________________________________ Bulding a digital clock _______________________________________ 
function updateClock() {
  let now = new Date();
// ________________________________________________ 2) داله javascript _______________________________________ 

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  if (hours < 10) hours = "0" + hours;
  if (minutes < 10) minutes = "0" + minutes;
  if (seconds < 10) seconds = "0" + seconds;

  let time = hours + ":" + minutes + ":" + seconds;
  document.getElementById("clock").textContent = time;

  // التاريخ
  let day = now.getDate();
  let month = now.getMonth() + 1;
  let year = now.getFullYear();

  document.getElementById("date").textContent =
    day + " : " + month + " : " + year;
}

updateClock();
// ________________________________________________ 3) تكرار الساعه كل ثانيه _______________________________________ 

setInterval(updateClock, 1000);