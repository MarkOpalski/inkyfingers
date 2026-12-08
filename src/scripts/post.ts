// Post-page enhancements, bundled as a file so the CSP (script-src 'self')
// allows it. Everything degrades safely without JavaScript: the X, LinkedIn
// and Email share links are plain links, and the random-article button stays
// hidden until this script can make it work.

/* ---- Share: native share sheet, else copy link to the clipboard ---- */
function setUpShare() {
  const shareBtn = document.querySelector<HTMLButtonElement>(
    "[data-action='share']"
  );
  if (!shareBtn) return;
  const label = shareBtn.textContent?.trim() || "Share";

  shareBtn.addEventListener("click", () => {
    const url = shareBtn.dataset.url || window.location.href;
    const title = shareBtn.dataset.title || document.title;

    if (navigator.share) {
      navigator.share({ title, url }).catch(() => {
        /* user closed the share sheet */
      });
      return;
    }

    navigator.clipboard
      ?.writeText(url)
      .then(() => {
        shareBtn.dataset.copied = "true";
        shareBtn.textContent = "Link copied";
        setTimeout(() => {
          delete shareBtn.dataset.copied;
          shareBtn.textContent = label;
        }, 1800);
      })
      .catch(() => {
        /* clipboard unavailable: the static share links still work */
      });
  });
}

/* ---- Skip to a random article ---- */
function setUpSkip() {
  const skipBtn = document.querySelector<HTMLButtonElement>(
    "[data-action='skip']"
  );
  const indexEl = document.getElementById("post-index");
  if (!skipBtn || !indexEl) return;

  let paths: string[] = [];
  try {
    const parsed: unknown = JSON.parse(indexEl.textContent || "[]");
    if (Array.isArray(parsed)) {
      // Only same-site post paths are accepted as navigation targets.
      paths = parsed.filter(
        (p): p is string =>
          typeof p === "string" && /^\/posts\/[\w/-]+$/.test(p)
      );
    }
  } catch {
    return;
  }

  const others = paths.filter(p => p !== skipBtn.dataset.current);
  if (others.length === 0) return;

  skipBtn.hidden = false;
  skipBtn.addEventListener("click", () => {
    const pick = others[Math.floor(Math.random() * others.length)];
    window.location.href = `${pick}/`;
  });
}

/* ---- Anchor links on headings, for sharing a section ---- */
function addHeadingLinks() {
  const headings = document.querySelectorAll<HTMLHeadingElement>(
    "#article h2[id], #article h3[id], #article h4[id]"
  );
  for (const heading of headings) {
    const link = document.createElement("a");
    link.className = "heading-link";
    link.href = `#${heading.id}`;
    link.setAttribute(
      "aria-label",
      `Link to section: ${heading.textContent ?? ""}`
    );
    const mark = document.createElement("span");
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = "#";
    link.appendChild(mark);
    heading.appendChild(link);
  }
}

/* ---- Copy buttons on code blocks ---- */
function attachCopyButtons() {
  const label = "Copy";
  for (const block of document.querySelectorAll<HTMLPreElement>(
    "#article pre"
  )) {
    const wrapper = document.createElement("div");
    wrapper.className = "code-wrap";
    block.setAttribute("tabindex", "0");
    block.parentNode?.insertBefore(wrapper, block);
    wrapper.appendChild(block);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-code";
    button.textContent = label;
    wrapper.appendChild(button);

    button.addEventListener("click", async () => {
      const text = block.querySelector("code")?.innerText ?? "";
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = "Copied";
        setTimeout(() => (button.textContent = label), 1200);
      } catch {
        /* clipboard unavailable */
      }
    });
  }
}

setUpShare();
setUpSkip();
addHeadingLinks();
attachCopyButtons();
