const buttons = [...document.querySelectorAll("[data-language]")];
const translations = [...document.querySelectorAll("[data-ta], [data-ta-label], [data-ta-alt]")]
  .map(element => ({
    element,
    english: element.textContent.trim().replace(/\s+/g, " "),
    label: element.getAttribute("aria-label"),
    alt: element.getAttribute("alt")
  }));
const title = document.title;
const alternate = document.querySelector(".alternate");

function setLanguage(language) {
  const tamil = language === "ta";
  document.documentElement.lang = language;
  document.title = tamil ? "ஐயப்பன் ஹோட்டல் · நெய்வேலி" : title;

  for (const { element, english, label, alt } of translations) {
    if (element.dataset.ta) {
      element.textContent = tamil ? element.dataset.ta : english;
    }
    if (label) element.setAttribute("aria-label", tamil ? element.dataset.taLabel : label);
    if (alt) element.setAttribute("alt", tamil ? element.dataset.taAlt : alt);
  }

  alternate.lang = tamil ? "en" : "ta";
  alternate.textContent = tamil ? "Iyappan Hotel" : "ஐயப்பன் ஹோட்டல்";
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const language = button.dataset.language;
    setLanguage(language);
    try { localStorage.setItem("iyappan-language", language); } catch {}
  });
}

let savedLanguage;
try { savedLanguage = localStorage.getItem("iyappan-language"); } catch {}
if (savedLanguage === "ta") setLanguage("ta");
document.querySelector(".languages").hidden = false;

