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
    theadora: { name: "Theadora", major: "Chemistry", role: "Team moderator", quote: "“See, now that's why I never learned to read” — Lawrence", journal: "https://docs.google.com/document/d/1iKgw9mtrwHA9p2k4oGt4eKFx571m5s0biTG6TsViSkw/edit?usp=sharing" },
    faizan: { name: "Faizan", major: "Biopsychology, Cognitive, Neuroscience", role: "Team spokesperson", quote: "“Evolution forged the entirety of sentient life on this planet using only one tool, the mistake.” — Dr. Robert Ford", journal: "https://docs.google.com/document/d/1oYjbVAAFVXImqBa2bT6o7uLRIbDoye0SaHYbj00kp8Q/edit?tab=t.0" },
    lilly: { name: "Lilly", major: "Neuroscience", role: "Team devil’s advocate", quote: "“67”", journal: "https://docs.google.com/document/d/11I1XPa47NblwA5X5CjHIWXy7VnYgZSj51Rj6EtwQ9tc/edit?usp=sharing" },
    catherine: { name: "Catherine", major: "Political Science", role: "Team designer", quote: "Favorite quote not provided.", journal: "https://docs.google.com/document/d/1ffEJQ7aI4YWvv5UB8mRQDu5MQ1T_vuR2S1Yboy3tu8U/edit?tab=t.0#heading=h.84y5y3d8yuc1" },
    danielle: { name: "Danielle", major: "Biology, Health & Society", role: "Team checker", quote: "“Some people choose to see the ugliness in this world. The disarray. I choose to see the beauty.” — Dolores, Westworld", journal: "https://docs.google.com/document/d/1BkOPBftrwHjVAYYk64LMDXCBYHwq2EvRjBgWfVdxVBo/edit?usp=sharing" },
    maya: { name: "Maya", major: "Economics", role: "Team recorder", quote: "“It doesn’t look like anything to me.” — Bernard", journal: "https://docs.google.com/document/d/1RnPP_4Y_ADJ8x8AGRLIrcqD5G_GwEkU229q34gq5zo4/edit?tab=t.0" }
  };
  const name = dialog.querySelector("[data-profile-name]");
  const details = dialog.querySelector("[data-profile-details]");
  const quote = dialog.querySelector("[data-profile-quote]");
  const journal = dialog.querySelector("[data-profile-journal]");
  document.querySelectorAll("[data-host]").forEach((button) => {
    button.addEventListener("click", () => {
      const profile = profiles[button.dataset.host];
      if (!profile) return;
      name.textContent = profile.name;
      details.textContent = `Majoring in ${profile.major}, class of 2030 · ${profile.role}`;
      quote.textContent = profile.quote;
      journal.href = profile.journal;
      dialog.querySelector("[data-profile-archive]").href = `../../people.html#${button.dataset.host}`;
      dialog.showModal();
    });
  });
})();