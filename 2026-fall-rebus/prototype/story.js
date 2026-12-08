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
  // Profiles give context only. Published writing lives in /final-builds/*.txt.
  const profiles = {
    theadora: { name:"Theadora", major:"Chemistry", role:"Team moderator", quote:"“See, now that's why I never learned to read” — Lawrence" },
    faizan: { name:"Faizan", major:"Biopsychology, Cognitive, Neuroscience", role:"Team spokesperson", quote:"“Evolution forged the entirety of sentient life on this planet using only one tool, the mistake.” — Dr. Robert Ford" },
    lilly: { name:"Lilly", major:"Neuroscience", role:"Team devil’s advocate", quote:"“67”" },
    catherine: { name:"Catherine", major:"Political Science", role:"Team designer", quote:"" },
    danielle: { name:"Danielle", major:"Biology, Health & Society", role:"Team checker", quote:"“Some people choose to see the ugliness in this world. The disarray. I choose to see the beauty.” — Dolores, Westworld" },
    maya: { name:"Maya", major:"Economics", role:"Team recorder", quote:"“It doesn’t look like anything to me.” — Bernard" }
  };
  const name = dialog.querySelector("[data-profile-name]");
  const details = dialog.querySelector("[data-profile-details]");
  const quote = dialog.querySelector("[data-profile-quote]");
  const documentBox = dialog.querySelector("[data-profile-build-text]");
  const finalLink = dialog.querySelector("[data-profile-final-link]");
  if (!name || !details || !documentBox || !finalLink) return;

  let currentId = "";
  document.querySelectorAll("[data-host]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.host;
      const profile = profiles[id];
      if (!profile) return;
      currentId = id;
      name.textContent = profile.name;
      details.textContent = `Majoring in ${profile.major}, class of 2030 · ${profile.role}`;
      quote.textContent = profile.quote || "";
      quote.hidden = !profile.quote;
      finalLink.href = "../../people.html#" + id;
      documentBox.replaceChildren();
      const loading = document.createElement("p");
      loading.className = "final-build-note";
      loading.textContent = "Loading Final Build 7…";
      documentBox.append(loading);
      dialog.showModal();

      window.RebusFinalBuilds.load(id).then((result) => {
        if (currentId !== id) return;
        window.RebusFinalBuilds.render(documentBox, result, profile.name);
      });
    });
  });
})();
