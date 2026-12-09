const publishedPages = new Map([
  ["arulmr0.github.io", ["/iyappan-hotel/", "/iyappan-hotel/index.html"]],
  ["iyappan-hotel.github.io", ["/", "/index.html"]]
]);


if (location.protocol === "https:" && publishedPages.get(location.hostname)?.includes(location.pathname)) {
  const counter = document.querySelector(".page-views");
  const badge = counter.querySelector("img");
  const url = new URL("https://laobi.icu/badge");
  url.search = new URLSearchParams({
    page_id: "arulmr0.iyappan-hotel",
    left_text: "#",
    left_color: "18251d",
    right_color: "874829",
    height: "22"
  }).toString();

  badge.addEventListener("load", () => { counter.hidden = false; }, { once: true });
  badge.src = url.href;
}
