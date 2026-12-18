const PLACE_REGEX = /^c\d+r\d+s\d+$/i;

function highlightPlace(placeId) {
  const matches = document.querySelectorAll(`#cluster-map #${CSS.escape(placeId)}`);
  if (!matches.length) return false;

  document.querySelectorAll(".highlighted-place").forEach((el) => {
    el.classList.remove("highlighted-place");
  });

  const tabPane = matches[0].closest(".tab-pane");
  if (tabPane && !tabPane.classList.contains("active")) {
    const tabLink = document.querySelector(`#main-container a[href="#${tabPane.id}"]`);
    if (tabLink) {
      tabLink.click();
    }
  }

  matches.forEach((el) => el.classList.add("highlighted-place"));
  matches[0].scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
  return true;
}

function handleHash() {
  clearInterval(timer);
  const id = decodeURIComponent(location.hash.slice(1)).trim().toLowerCase();
  if (!PLACE_REGEX.test(id)) return;

  let tries = 0;
  timer = setInterval(() => {
    if (highlightPlace(id) || ++tries >= 20) clearInterval(timer);
  }, 150);
}

let timer;
handleHash();
window.addEventListener("hashchange", handleHash);
