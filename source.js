const PLACE_REGEX = /^c\d+r\d+s\d+$/i;
const BASE_URL = "https://meta.intra.42.fr/clusters";
const BADGE = ".rounded-full.bg-ft-gray .text-sm.flex.flex-row.items-center.gap-1";

function linkify() {
  document.querySelectorAll(BADGE).forEach((badge) => {
    const label = badge.lastElementChild;
    if (!label || label.tagName === "svg") return;

    const text = label.textContent.trim();
    if (!PLACE_REGEX.test(text)) return; // ignore "unavailable"

    const url = `${BASE_URL}#${text.toLowerCase()}`;
    let a = label.querySelector("a");

    if (!a) {
      a = document.createElement("a");
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.cssText = "color:inherit;text-decoration:underline;text-underline-offset:2px";
      a.addEventListener("click", (e) => e.stopPropagation());
      label.replaceChildren(a);
    }

    // On ne modifie que si nécessaire (évite de re-déclencher l'observer)
    if (a.textContent !== text) a.textContent = text;
    if (a.href !== url) a.href = url;
    a.title = `Open ${text.toLowerCase()} on Clusters map`;
  });
}

linkify();
new MutationObserver(linkify).observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true,
});
