const visitStatus = document.querySelector(".opening-status");
const openLabel = visitStatus.querySelector('[data-status="open"]');
const closedLabel = visitStatus.querySelector('[data-status="closed"]');
const neyveliClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  numberingSystem: "latn"
});

function updateOpeningStatus() {
  const now = new Date();
  const [hours, minutes] = neyveliClock.format(now).split(":").map(Number);
  const minuteOfDay = hours * 60 + minutes;
  const open = minuteOfDay >= 5 * 60 + 30 && minuteOfDay < 20 * 60;
  const state = open ? "open" : "closed";

  if (visitStatus.dataset.state !== state) {
    visitStatus.dataset.state = state;
    openLabel.hidden = !open;
    closedLabel.hidden = open;
    visitStatus.hidden = false;
  }

  setTimeout(updateOpeningStatus, 60000 - now.getTime() % 60000);
}

updateOpeningStatus();
