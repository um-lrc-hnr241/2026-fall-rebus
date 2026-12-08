/* Single source of truth for the six Final Build 7 pieces.
 * Edit final-builds/<host>.txt directly; no Docs, iframes, or HTML editing required.
 * The same text is used by the ballroom and the individual reading page.
 */
(() => {
  const scriptUrl = new URL(document.currentScript.src);
  const baseUrl = new URL("final-builds/", scriptUrl);
  const known = new Set(["danielle","faizan","theadora","catherine","lilly","maya"]);
  const requests = new Map();
  function load(id) {
    if (!known.has(id)) return Promise.resolve({status:"unavailable"});
    if (!requests.has(id)) {
      const url = new URL(id + ".txt", baseUrl);
      requests.set(id, fetch(url, {cache:"no-cache"})
        .then(response => {
          if (!response.ok) throw new Error("Could not load final-builds/" + id + ".txt");
          return response.text();
        })
        .then(text => {
          const clean = text.replace(/\r\n?/g,"\n").trim();
          return clean ? {status:"ready",text:clean} : {status:"pending"};
        })
        .catch(() => ({status:"unavailable"})));
    }
    return requests.get(id);
  }
  function render(target, data, displayName) {
    target.replaceChildren();
    if (data.status !== "ready") {
      const p = document.createElement("p");
      p.className = "final-build-note";
      p.textContent = data.status === "pending"
        ? (displayName || "This host") + "’s Final Build 7 will appear here once the text is ready."
        : "This Final Build 7 is temporarily unavailable.";
      target.append(p);
      return;
    }
    const article = document.createElement("article");
    article.className = "final-build-prose";
    article.setAttribute("aria-label", (displayName || "Host") + " — Final Build 7");
    data.text.split(/\n\s*\n/).forEach(paragraph => {
      const p = document.createElement("p");
      p.textContent = paragraph.trim();
      article.append(p);
    });
    target.append(article);
  }
  window.RebusFinalBuilds = {load,render};
})();
