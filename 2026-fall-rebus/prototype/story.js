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

  const dialog = document.querySelector(".story-dialog");
  if (!dialog) return;
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  const profiles = {
    theadora: { name: "Theadora", major: "Chemistry", role: "Team moderator", quote: "“See, now that's why I never learned to read” — Lawrence", build: "", journal: "https://docs.google.com/document/d/1iKgw9mtrwHA9p2k4oGt4eKFx571m5s0biTG6TsViSkw/edit?usp=sharing" },
    faizan: { name: "Faizan", major: "Biopsychology, Cognitive, Neuroscience", role: "Team spokesperson", quote: "“Evolution forged the entirety of sentient life on this planet using only one tool, the mistake.” — Dr. Robert Ford", build: "", journal: "https://docs.google.com/document/d/1oYjbVAAFVXImqBa2bT6o7uLRIbDoye0SaHYbj00kp8Q/edit?tab=t.0" },
    lilly: { name: "Lilly", major: "Neuroscience", role: "Team devil’s advocate", quote: "“67”", build: "", journal: "https://docs.google.com/document/d/11I1XPa47NblwA5X5CjHIWXy7VnYgZSj51Rj6EtwQ9tc/edit?usp=sharing" },
    catherine: { name: "Catherine", major: "Political Science", role: "Team designer", quote: "Favorite quote not provided.", build: "", journal: "https://docs.google.com/document/d/1ffEJQ7aI4YWvv5UB8mRQDu5MQ1T_vuR2S1Yboy3tu8U/edit?tab=t.0#heading=h.84y5y3d8yuc1" },
    danielle: { name: "Danielle", major: "Biology, Health & Society", role: "Team checker", quote: "“Some people choose to see the ugliness in this world. The disarray. I choose to see the beauty.” — Dolores, Westworld", build: "", journal: "https://docs.google.com/document/d/1BkOPBftrwHjVAYYk64LMDXCBYHwq2EvRjBgWfVdxVBo/edit?usp=sharing" },
    maya: { name: "Maya", major: "Economics", role: "Team recorder", quote: "“It doesn’t look like anything to me.” — Bernard", build: "", journal: "https://docs.google.com/document/d/1RnPP_4Y_ADJ8x8AGRLIrcqD5G_GwEkU229q34gq5zo4/edit?tab=t.0" }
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
  function showWriting(kind) {
    if (!activeProfile) return;
    const isJournal = kind === "journal";
    const url = isJournal ? activeProfile.journal : activeProfile.build;
    buildButton.setAttribute("aria-pressed", String(!isJournal));
    journalButton.setAttribute("aria-pressed", String(isJournal));
    documentBox.replaceChildren();
    if (url) {
      const frame = document.createElement("iframe");
      frame.className = "profile-iframe";
      frame.src = url.replace(/\/edit(?:\?.*)?(?:#.*)?$/, "/preview");
      frame.title = `${activeProfile.name} ${isJournal ? "Personal Journal" : "Build 7"} document preview`;
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer";
      documentBox.append(frame);
      source.hidden = false;
      source.href = url;
    } else {
      const message = document.createElement("p");
      message.className = "profile-placeholder";
      message.textContent = isJournal ? "No Personal Journal document was supplied for this host." : `Build 7 has not been uploaded yet for ${activeProfile.name}.`;
      documentBox.append(message);
      source.hidden = true;
      source.removeAttribute("href");
    }
  }
  buildButton.addEventListener("click", () => showWriting("build"));
  journalButton.addEventListener("click", () => showWriting("journal"));
  document.querySelectorAll("[data-host]").forEach((button) => {
    button.addEventListener("click", () => {
      activeProfile = profiles[button.dataset.host];
      if (!activeProfile) return;
      name.textContent = activeProfile.name;
      archiveLink.href = "../../people.html#" + button.dataset.host;
      details.textContent = `Majoring in ${activeProfile.major}, class of 2030 · ${activeProfile.role}`;
      quote.textContent = activeProfile.quote;
      showWriting("build");
      dialog.showModal();
    });
  });
})();