(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll("[data-story-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const destination = link.href;
      if (reduceMotion.matches) {
        window.location.assign(destination);
        return;
      }
      document.body.classList.add(link.dataset.direction === "back" ? "leaving-back" : "leaving-forward");
      window.setTimeout(() => window.location.assign(destination), 280);
    });
  });

  // Progress belongs only to this browser tab. The journey works without storage.
  const progressKey = "rebus-court-visited-v1";
  const hostIds = ["danielle", "theadora", "maya", "lilly", "faizan", "catherine"];
  let visited = new Set();
  try {
    const saved = JSON.parse(sessionStorage.getItem(progressKey) || "[]");
    if (Array.isArray(saved)) visited = new Set(saved.filter(id => hostIds.includes(id)));
  } catch {}
  function renderProgress() {
    const count = document.querySelector("[data-court-progress]");
    if (count) count.textContent = visited.size + " of 6 hosts visited";
    document.querySelectorAll("[data-host], [data-trail-host]").forEach(button => {
      button.dataset.visited = String(visited.has(button.dataset.host || button.dataset.trailHost));
    });
    const gardenCount = document.querySelector("[data-garden-visited]");
    if (gardenCount) gardenCount.textContent = visited.size
      ? "You visited " + visited.size + " of the six courtiers. The other perspectives remain available whenever you return."
      : "You can explore this reflection now or return to meet the six courtiers.";
  }
  renderProgress();
  const gardenReplies = {
    release: "Leaving the court may remove its immediate pressures. But Lilly’s Build 7 asks whether the very idea of nature as freedom comes from our earlier separation from it. Why does the garden feel different?",
    habit: "Faizan’s Build 7 examines how repeated restraint comes to feel like personality. The garden may change the setting without removing the court’s influence on the individual.",
    question: "Catherine’s Build 7 explores the space between impulse and action. Recognizing a learned habit may let us reconsider a response, without proving that our choices are independent of society."
  };
  document.querySelectorAll("[data-garden-choice]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-garden-choice]").forEach(other =>
        other.setAttribute("aria-pressed", String(other === button)));
      document.querySelector("[data-garden-response]").textContent = gardenReplies[button.dataset.gardenChoice];
    });
  });

  const dialog = document.querySelector(".story-dialog");
  if (!dialog) return;
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  const profiles = {
    theadora: { name: "Theadora", major: "Chemistry", role: "Team moderator", quote: "“See, now that's why I never learned to read” — Lawrence", build: "../../builds/build-7/theadora.html", journal: "https://docs.google.com/document/d/1iKgw9mtrwHA9p2k4oGt4eKFx571m5s0biTG6TsViSkw/edit?usp=sharing" },
    faizan: { name: "Faizan", major: "Biopsychology, Cognitive, Neuroscience", role: "Team spokesperson", quote: "“Evolution forged the entirety of sentient life on this planet using only one tool, the mistake.” — Dr. Robert Ford", build: "../../builds/build-7/faizan.html", journal: "https://docs.google.com/document/d/1oYjbVAAFVXImqBa2bT6o7uLRIbDoye0SaHYbj00kp8Q/edit?tab=t.0" },
    lilly: { name: "Lilly", major: "Neuroscience", role: "Team devil’s advocate", quote: "“67”", build: "../../builds/build-7/lilly.html", journal: "https://docs.google.com/document/d/11I1XPa47NblwA5X5CjHIWXy7VnYgZSj51Rj6EtwQ9tc/edit?usp=sharing" },
    catherine: { name: "Catherine", major: "Political Science", role: "Team designer", quote: "Favorite quote not provided.", build: "../../builds/build-7/catherine.html", journal: "https://docs.google.com/document/d/1ffEJQ7aI4YWvv5UB8mRQDu5MQ1T_vuR2S1Yboy3tu8U/edit?tab=t.0#heading=h.84y5y3d8yuc1" },
    danielle: { name: "Danielle", major: "Biology, Health & Society", role: "Team checker", quote: "“Some people choose to see the ugliness in this world. The disarray. I choose to see the beauty.” — Dolores, Westworld", build: "../../builds/build-7/danielle.html", journal: "https://docs.google.com/document/d/1BkOPBftrwHjVAYYk64LMDXCBYHwq2EvRjBgWfVdxVBo/edit?usp=sharing" },
    maya: { name: "Maya", major: "Economics", role: "Team recorder", quote: "“It doesn’t look like anything to me.” — Bernard", build: "../../builds/build-7/maya.html", journal: "https://docs.google.com/document/d/1RnPP_4Y_ADJ8x8AGRLIrcqD5G_GwEkU229q34gq5zo4/edit?tab=t.0" }
  };
  const name = dialog.querySelector("[data-profile-name]");
  const details = dialog.querySelector("[data-profile-details]");
  const quote = dialog.querySelector("[data-profile-quote]");
  const buildButton = dialog.querySelector("[data-profile-build]");
  const journalButton = dialog.querySelector("[data-profile-journal-button]");
  const documentBox = dialog.querySelector("[data-profile-document]");
  const source = dialog.querySelector("[data-profile-source]");
  const archiveLink = dialog.querySelector("[data-profile-archive]");
  let activeProfile;
  let opener;
  let readingToken = 0;
  function showWriting(kind) {
    if (!activeProfile) return;
    const token = ++readingToken;
    const isJournal = kind === "journal";
    const url = isJournal ? activeProfile.journal : activeProfile.build;
    const localBuild = !isJournal && url && url.startsWith("../../builds/build-7/");
    buildButton.setAttribute("aria-pressed", String(!isJournal));
    journalButton.setAttribute("aria-pressed", String(isJournal));
    documentBox.replaceChildren();
    source.hidden = !url;

    if (localBuild) {
      // Manuscripts are hosted on this very website, not in an embedded Google Doc.
      const reader = document.createElement("div");
      reader.className = "profile-manuscript";
      reader.textContent = "Opening the complete Build 7 text…";
      documentBox.append(reader);
      source.href = url;
      source.textContent = "Read this full Build 7 as a standalone page ↗";
      source.removeAttribute("target");
      source.removeAttribute("rel");
      fetch(url).then((response) => {
        if (!response.ok) throw new Error("Could not retrieve manuscript");
        return response.text();
      }).then((markup) => {
        if (token !== readingToken) return;
        const parsed = new DOMParser().parseFromString(markup, "text/html");
        const article = parsed.querySelector("article.essay-text");
        if (!article) throw new Error("Manuscript body missing");
        reader.replaceChildren(article.cloneNode(true));
      }).catch(() => {
        if (token === readingToken) reader.textContent =
          "The manuscript could not load in this panel. Use the full-page link below.";
      });
    } else if (url) {
      const frame = document.createElement("iframe");
      frame.className = "profile-iframe";
      frame.src = url.replace(/\/edit(?:\?.*)?(?:#.*)?$/, "/preview");
      frame.title = `${activeProfile.name} Personal Journal document preview`;
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer";
      documentBox.append(frame);
      source.href = url;
      source.textContent = "Not displaying right? Open the source file in a new tab ↗";
      source.target = "_blank";
      source.rel = "noopener noreferrer";
    } else {
      const message = document.createElement("p");
      message.className = "profile-placeholder";
      message.textContent = isJournal
        ? "No Personal Journal document was supplied for this host."
        : `Build 7 has not been uploaded yet for ${activeProfile.name}.`;
      documentBox.append(message);
      source.removeAttribute("href");
    }
  }
  buildButton.addEventListener("click", () => showWriting("build"));
  journalButton.addEventListener("click", () => showWriting("journal"));
  document.querySelectorAll("[data-host]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.host;
      activeProfile = profiles[id];
      if (!activeProfile) return;
      name.textContent = activeProfile.name;
      archiveLink.href = "../../people.html#" + button.dataset.host;
      details.textContent = `Majoring in ${activeProfile.major}, class of 2030 · ${activeProfile.role}`;
      quote.textContent = activeProfile.quote;
      showWriting("build");
      visited.add(id);
      try { sessionStorage.setItem(progressKey, JSON.stringify([...visited])); } catch {}
      renderProgress();
      if (!dialog.open) {
        opener = document.activeElement;
        dialog.showModal();
      }
      dialog.scrollTop = 0;
      name.focus({ preventScroll: true });
    });
  });
  dialog.addEventListener("close", () => {
    readingToken++;
    documentBox.replaceChildren();
    if (opener instanceof HTMLElement && opener !== document.body && opener.isConnected) {
      opener.focus({ preventScroll: true });
    }
  });
})();