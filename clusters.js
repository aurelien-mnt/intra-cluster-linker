const PLACE_REGEX = /^c\d+r\d+s\d+$/i;

function highlightClusterPlace(placeId) {
  if (!placeId || !PLACE_REGEX.test(placeId.trim())) return false;

  const normalizedId = placeId.trim().toLowerCase();
  const safeId = CSS.escape(normalizedId);
  const matches = document.querySelectorAll(`#cluster-map #${safeId}`);
  if (!matches.length) return false;

  document.querySelectorAll(".highlighted-place").forEach((el) => {
    el.classList.remove("highlighted-place");
  });

  const tabPane = matches[0].closest(".tab-pane");
  if (tabPane && !tabPane.classList.contains("active")) {
    const tabLink = document.querySelector(`#main-container a[href="#${tabPane.id}"]`);
    if (tabLink) {
      tabLink.click();
    } else {
      document
        .querySelectorAll("#main-container > li, .tab-content > .tab-pane")
        .forEach((el) => el.classList.remove("active"));
      tabPane.classList.add("active");
    }
  }

  matches.forEach((el) => el.classList.add("highlighted-place"));
  matches[0].scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
  return true;
}

function handleHashTarget() {
  const rawHash = decodeURIComponent(location.hash.replace(/^#/, "")).trim();
  if (!rawHash) return;

  if (highlightClusterPlace(rawHash)) return;

  let attempts = 0;
  const timer = setInterval(() => {
    attempts += 1;
    if (highlightClusterPlace(rawHash) || attempts >= 20) {
      clearInterval(timer);
    }
  }, 150);
}

handleHashTarget();
window.addEventListener("hashchange", handleHashTarget);