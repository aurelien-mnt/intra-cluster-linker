const PLACE_REGEX = /^c\d+r\d+s\d+$/i;
const CLUSTERS_BASE_URL = "https://meta.intra.42.fr/clusters";
const LINK_ATTR = "data-cluster-linker-applied";

function enhanceLocationBadge(badgeContentEl) {
  if (!badgeContentEl || badgeContentEl.getAttribute(LINK_ATTR) === "true") return;

  const labelEl = badgeContentEl.lastElementChild;
  if (!labelEl || labelEl.tagName === "svg") return;

  const existingLink = labelEl.querySelector("a[data-cluster-link]");
  const rawText = (existingLink ? existingLink.textContent : labelEl.textContent || "").trim();

  // Ignore "unavailable" or any non-cluster-seat text
  if (!PLACE_REGEX.test(rawText)) return;

  const placeId = rawText.toLowerCase();
  const targetUrl = `${CLUSTERS_BASE_URL}#${encodeURIComponent(placeId)}`;

  if (existingLink) {
    existingLink.href = targetUrl;
    badgeContentEl.setAttribute(LINK_ATTR, "true");
    return;
  }

  const link = document.createElement("a");
  link.href = targetUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = rawText;
  link.setAttribute("data-cluster-link", "true");
  link.title = `Open ${placeId} on Clusters map`;
  link.style.color = "inherit";
  link.style.textDecoration = "underline";
  link.style.textUnderlineOffset = "2px";

  link.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  labelEl.textContent = "";
  labelEl.appendChild(link);
  badgeContentEl.setAttribute(LINK_ATTR, "true");
}

function scanProfileBadges(root = document.body) {
  if (!root) return;

  const candidates = new Set();

  if (root.matches?.(".rounded-full.bg-ft-gray .text-sm.flex.flex-row.items-center.gap-1")) {
    candidates.add(root);
  }

  root
    .querySelectorAll?.(".rounded-full.bg-ft-gray .text-sm.flex.flex-row.items-center.gap-1")
    .forEach((el) => candidates.add(el));

  candidates.forEach(enhanceLocationBadge);
}

scanProfileBadges();

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    for (const node of mutation.addedNodes) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        scanProfileBadges(node);
      }
    }
    if (mutation.type === "characterData" && mutation.target.parentElement) {
      const badgeContent = mutation.target.parentElement.closest(
        ".text-sm.flex.flex-row.items-center.gap-1"
      );
      if (badgeContent) {
        badgeContent.removeAttribute(LINK_ATTR);
        enhanceLocationBadge(badgeContent);
      }
    }
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true
});