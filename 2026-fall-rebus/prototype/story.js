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
    theadora: { name: "Theadora", major: "Chemistry", role: "Team moderator", quote: "“See, now that's why I never learned to read” — Lawrence", build: "https://docs.google.com/document/d/1tWon0lkCHi3dVEFFladzLJ9e9LutvH9kKa2gtLjrY3c/edit?usp=sharing", reflection: "How much of what feels like a private, personal experience depends on our position in a social world?", journal: "https://docs.google.com/document/d/1iKgw9mtrwHA9p2k4oGt4eKFx571m5s0biTG6TsViSkw/edit?usp=sharing" },
    faizan: { name: "Faizan", major: "Biopsychology, Cognitive, Neuroscience", role: "Team spokesperson", quote: "“Evolution forged the entirety of sentient life on this planet using only one tool, the mistake.” — Dr. Robert Ford", build: "https://docs.google.com/document/d/1ngfUIuj0_3xTJlaN9BeUuewwcrp4eDsW7whYupvkqVQ/edit?tab=t.z32hnyhbhiux", reflection: "If our identity takes shape through experience and repeated responses, how different is a host's programming from social conditioning?", journal: "https://docs.google.com/document/d/1oYjbVAAFVXImqBa2bT6o7uLRIbDoye0SaHYbj00kp8Q/edit?tab=t.0" },
    lilly: { name: "Lilly", major: "Neuroscience", role: "Team devil’s advocate", quote: "“67”", build: "https://docs.google.com/document/d/1glEahD9Wod-vS_drFq3k4mchTWurOyZHQNnQwGqAFuM/edit?usp=sharing", reflection: "If the mask we wear for others becomes part of our own face, where does performance end and identity begin?", journal: "https://docs.google.com/document/d/11I1XPa47NblwA5X5CjHIWXy7VnYgZSj51Rj6EtwQ9tc/edit?usp=sharing" },
    catherine: { name: "Catherine", major: "Political Science", role: "Team designer", quote: "Favorite quote not provided.", build: "https://docs.google.com/document/d/1AdnxgzNE5WlvDndQpyjeh_A2Xv8bR5Dhx1Vw8MuaUII/edit?tab=t.0", reflection: "Does restraint limit freedom, or does it give consciousness time to consider what it might do instead?", journal: "https://docs.google.com/document/d/1ffEJQ7aI4YWvv5UB8mRQDu5MQ1T_vuR2S1Yboy3tu8U/edit?tab=t.0#heading=h.84y5y3d8yuc1" },
    danielle: { name: "Danielle", major: "Biology, Health & Society", role: "Team checker", quote: "“Some people choose to see the ugliness in this world. The disarray. I choose to see the beauty.” — Dolores, Westworld", build: "https://docs.google.com/document/d/1xQu1JRMr9cb4MMnrSFX-1ONo76Dt_1aYBn0mghbgr34/edit?usp=sharing", reflection: "Can we understand who we are without understanding the relationships through which we become ourselves?", journal: "https://docs.google.com/document/d/1BkOPBftrwHjVAYYk64LMDXCBYHwq2EvRjBgWfVdxVBo/edit?usp=sharing" },
    maya: { name: "Maya", major: "Economics", role: "Team recorder", quote: "“It doesn’t look like anything to me.” — Bernard", build: "https://docs.google.com/document/d/1J7KRlijpNXGWo4sgJlFLgTOGF5zv9ggqhLYJkv6WmLY/edit?tab=t.0", reflection: "When leisure seems like freedom, how might social expectations still shape what we want and enjoy?", journal: "https://docs.google.com/document/d/1RnPP_4Y_ADJ8x8AGRLIrcqD5G_GwEkU229q34gq5zo4/edit?tab=t.0" }
  };
  const name = dialog.querySelector("[data-profile-name]");
  const details = dialog.querySelector("[data-profile-details]");
  const quote = dialog.querySelector("[data-profile-quote]");
  const buildButton = dialog.querySelector("[data-profile-build]");
  const journalButton = dialog.querySelector("[data-profile-journal-button]");
  const documentBox = dialog.querySelector("[data-profile-document]");
  const source = dialog.querySelector("[data-profile-source]");
  const reflectionText = dialog.querySelector("[data-profile-reflection]");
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
      frame.title = `${activeProfile.name} ${isJournal ? "Personal Journal" : "Build 5"} document preview`;
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer";
      documentBox.append(frame);
      source.hidden = false;
      source.href = url;
    } else {
      const message = document.createElement("p");
      message.className = "profile-placeholder";
      message.textContent = isJournal ? "No Personal Journal document was supplied for this host." : `Build 5 is not available yet for ${activeProfile.name}.`;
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
      reflectionText.textContent = activeProfile.reflection;
      archiveLink.href = "../../people.html#" + button.dataset.host;
      details.textContent = `Majoring in ${activeProfile.major}, class of 2030 · ${activeProfile.role}`;
      quote.textContent = activeProfile.quote;
      showWriting("build");
      dialog.showModal();
    });
  });
})();