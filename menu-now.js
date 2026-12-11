// Highlights the menu category that is being served right now (India time).
// Lunch takes priority, then tiffin, then snacks. Drinks are served all day,
// so they are not highlighted.
const menuClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23"
});

const categoryWindows = [
  { id: "lunch", start: 12, end: 15.5 },
  { id: "tiffin", start: 7.25, end: 10.5 },
  { id: "snacks", start: 7, end: 20 }
];

function currentHour() {
  const parts = menuClock.formatToParts(new Date());
  const hour = Number(parts.find(part => part.type === "hour").value);
  const minute = Number(parts.find(part => part.type === "minute").value);
  return hour + minute / 60;
}

function updateMenuNow() {
  const now = currentHour();
  const active = categoryWindows.find(w => now >= w.start && now < w.end)?.id;

  for (const id of ["snacks", "tiffin", "lunch"]) {
    const article = document.getElementById(id);
    const link = document.querySelector(`.menu-links a[href="#${id}"]`);
    const isNow = id === active;
    article?.classList.toggle("is-now", isNow);
    link?.classList.toggle("is-now", isNow);
    if (link) isNow ? link.setAttribute("aria-current", "true") : link.removeAttribute("aria-current");
  }
}

updateMenuNow();
setInterval(updateMenuNow, 60 * 1000);
