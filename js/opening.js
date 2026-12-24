/* The app opening, start to finish: tap the app icon, the Otter Bay Labs load-in video plays with sound, then Home (Ken, Dec 23: "I want to see how it will run from the get go").
   Preview only: runs when the link ends in ?opening. Every other link opens straight to Home, as before.
   Rules from flutterflow/video-screen-sizes.md: pick the file by screen shape, fill the screen, keep controls inside the safe area. */
(() => {
  if (!new URLSearchParams(location.search).has("opening")) return;
  const ROOT = ((document.querySelector('link[href*="home.css"]') || {}).href || "").replace(/css\/home\.css.*$/, "");
  const NAME = { RRT: "CRT/RRT Ready", SDS: "SDS Ready", RPSGT: "RPSGT Ready", CNA: "CNA Ready" }[window.EXAM] || "Otter Bay";
  const ICON = (document.querySelector('link[rel="apple-touch-icon"]') || {}).href;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = document.createElement("style");
  css.textContent = `#opening{position:fixed;inset:0;z-index:9999;background:#0b2036;color:#fff;font-family:var(--font,sans-serif);transition:opacity .5s}
#opening.bye{opacity:0;pointer-events:none}
#opening .desk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:url(${ROOT}images/worlds/harborsong-map.webp) 60% 50%/cover}
#opening .desk::before{content:"";position:absolute;inset:0;background:#0b203666}
#opening .ico{position:relative;border:0;background:none;color:#fff;font:700 18px/1.3 var(--font,sans-serif);cursor:pointer;display:grid;gap:10px;justify-items:center;text-shadow:0 1px 5px #0b2036}
#opening .ico img{width:112px;height:112px;border-radius:26px;box-shadow:0 8px 24px #0b203699}
#opening .hint{position:relative;color:#fff;margin:0;background:#0b2036d9;border-radius:12px;padding:9px 16px;font-size:16px}
#opening video,#opening .end{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#0d8fa8}
#opening .skip{position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(22px,env(safe-area-inset-bottom));min-width:76px;min-height:46px;border-radius:23px;border:2px solid #fff;background:#0b2036b3;color:#fff;font:700 16px var(--font,sans-serif);cursor:pointer}
#opening :focus-visible{outline:3px solid #ffd873;outline-offset:3px}`;
  document.head.appendChild(css);
  const box = document.createElement("div"); box.id = "opening"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", NAME + " opening");
  box.innerHTML = `<div class="desk"><button type="button" class="ico">${ICON ? `<img src="${ICON}" alt="">` : ""}<span>${NAME}</span></button><p class="hint">Tap the icon to open the app</p></div>`;
  document.body.appendChild(box);
  let gone = false;
  const home = () => { if (gone) return; gone = true; const v = box.querySelector("video"); if (v) v.pause(); box.classList.add("bye"); setTimeout(() => box.remove(), still ? 0 : 520); if (window.OB_DEMOS) OB_DEMOS.tour(); };   // then the feature tour
  box.querySelector(".ico").onclick = () => {
    const shape = innerWidth > innerHeight ? "wide" : "tall", src = `${ROOT}images/brand/opening-${shape}`;
    box.innerHTML = still ? `<img class="end" src="${src}.jpg" alt="Otter Bay Labs">` : `<video src="${src}.mp4" playsinline aria-label="An otter swims in, dives, and comes up as the Otter Bay Labs badge"></video><button type="button" class="skip">Skip</button>`;
    if (still) return setTimeout(home, 1500);
    const v = box.querySelector("video"); box.querySelector(".skip").onclick = home;
    v.onended = home; v.onerror = home;
    v.play().catch(() => { v.muted = true; v.play().catch(home); });   // if the browser blocks sound, play it silently
  };
})();
