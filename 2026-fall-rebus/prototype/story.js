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
    question: "Cate’s Build 7 explores the space between impulse and action. Recognizing a learned habit may let us reconsider a response, without proving that our choices are independent of society."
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
    theadora: { name: "Theadora", major: "Chemistry", role: "Team moderator", quote: "“See, now that's why I never learned to read” — Lawrence", build: "https://docs.google.com/document/d/1wUVgQZsAX47-jJ3W52s4t4QkfjGpgIKs1pkmNE9YwS4/edit?usp=sharing", journal: "../../journals/theadora.html" },
    faizan: { name: "Faizan", major: "Biopsychology, Cognitive, Neuroscience", role: "Team spokesperson", quote: "“Evolution forged the entirety of sentient life on this planet using only one tool, the mistake.” — Dr. Robert Ford", build: "https://docs.google.com/document/d/1oEBHkQ8UfEckarDOBcgPNBZnd3GUXyzHcbHx8my1ye0/edit?usp=sharing", journal: "../../journals/faizan.html" },
    lilly: { name: "Lilly", major: "Neuroscience", role: "Team devil’s advocate", quote: "“67”", build: "../../builds/build-7/lilly.html", journal: "../../journals/lilly.html" },
    catherine: { name: "Cate", major: "Political Science", role: "Team designer", quote: "“Well, if you can’t tell, does it matter?” — Angela", build: "../../builds/build-7/catherine.html", journal: "../../journals/catherine.html" },
    danielle: { name: "Danielle", major: "Biology, Health & Society", role: "Team checker", quote: "“Some people choose to see the ugliness in this world. The disarray. I choose to see the beauty.” — Dolores, Westworld", build: "../../builds/build-7/danielle.html", journal: "../../journals/danielle.html" },
    maya: { name: "Maya", major: "Economics", role: "Team recorder", quote: "“It doesn’t look like anything to me.” — Bernard", build: "https://docs.google.com/document/d/13a2G9Whk61yvArFWstbnvDZN_laG3JZkAJlQhkf0ryc/edit?tab=t.0", journal: "../../journals/maya.html" }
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
    const localReading = url && (url.startsWith("../../builds/build-7/") || url.startsWith("../../journals/"));
    buildButton.setAttribute("aria-pressed", String(!isJournal));
    journalButton.setAttribute("aria-pressed", String(isJournal));
    documentBox.replaceChildren();
    source.hidden = !url;

    if (localReading) {
      // Manuscripts are hosted on this very website, not in an embedded Google Doc.
      const reader = document.createElement("div");
      reader.className = "profile-manuscript";
      reader.textContent = isJournal ? "Opening the personal journal…" : (activeProfile.name === "Cate" ? "Opening the complete Build 8 essay…" : "Opening the complete Build 7 text…");
      documentBox.append(reader);
      source.href = url;
      source.textContent = isJournal ? "Open the personal journal page ↗" : (activeProfile.name === "Cate" ? "Read this full Build 8 as a standalone page ↗" : "Read this full Build 7 as a standalone page ↗");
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
        const manuscript = article.cloneNode(true);
        const manuscriptURL = new URL(url, document.baseURI);
        manuscript.querySelectorAll("img[src]").forEach(img => {
          img.src = new URL(img.getAttribute("src"), manuscriptURL).href;
        });
        reader.replaceChildren(manuscript);
      }).catch(() => {
        if (token === readingToken) reader.textContent =
          "The reading could not load in this panel. Use the full-page link below.";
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
      source.textContent = "Open original document ↗";
      source.target = "_blank";
      source.rel = "noopener noreferrer";
    } else {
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
      quote.hidden = !activeProfile.quote;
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