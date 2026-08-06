function updateTime() {

  const today = new Date();
  const hour = today.getHours();
  document.getElementById("time").innerHTML = today.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  document.getElementById("date").innerHTML = today.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });


  let period;

  if (hour >= 5 && hour < 16) {
    period = "Morning";
    document.body.className = "bg-morning";
  } else if (hour >= 20 || hour < 5) {
    period = "Night";
    document.body.className = "bg-night";
  } else {
    period = "Evening";
    document.body.className = "bg-evening";
  }
  
}

updateTime();
setInterval(updateTime, 1000);