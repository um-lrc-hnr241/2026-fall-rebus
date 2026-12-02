(() => {
  const dialog = document.querySelector(".court-dialog");
  if (!dialog) return;

  const courtiers = {
    faizan: {
      name: "Faizan",
      builds: "people.html#faizan", journal: "https://docs.google.com/document/d/1oYjbVAAFVXImqBa2bT6o7uLRIbDoye0SaHYbj00kp8Q/edit?tab=t.0"
    },
    theadora: {
      name: "Theadora",
      builds: "people.html#theadora", journal: "https://docs.google.com/document/d/1iKgw9mtrwHA9p2k4oGt4eKFx571m5s0biTG6TsViSkw/edit?usp=sharing"
    },
    catherine: {
      name: "Catherine",
      builds: "people.html#catherine", journal: "https://docs.google.com/document/d/1ffEJQ7aI4YWvv5UB8mRQDu5MQ1T_vuR2S1Yboy3tu8U/edit?tab=t.0#heading=h.84y5y3d8yuc1"
    },
    danielle: {
      name: "Danielle",
      builds: "people.html#danielle", journal: "https://docs.google.com/document/d/1BkOPBftrwHjVAYYk64LMDXCBYHwq2EvRjBgWfVdxVBo/edit?usp=sharing"
    },
    maya: {
      name: "Maya",
      builds: "people.html#maya", journal: "https://docs.google.com/document/d/1RnPP_4Y_ADJ8x8AGRLIrcqD5G_GwEkU229q34gq5zo4/edit?tab=t.0"
    },
    lilly: {
      name: "Lilly",
      builds: "people.html#lilly", journal: "https://docs.google.com/document/d/11I1XPa47NblwA5X5CjHIWXy7VnYgZSj51Rj6EtwQ9tc/edit?usp=sharing"
    }
  };

  const name = dialog.querySelector("#dialog-name");
  const builds = dialog.querySelector('[data-action="builds"]');
  const journal = dialog.querySelector('[data-action="journal"]');

  const courtierButtons = [...document.querySelectorAll("[data-courtier]")];

  function clearSelection() {
    courtierButtons.forEach((button) => {
      button.classList.remove("is-selected", "is-dimmed");
      button.setAttribute("aria-pressed", "false");
    });
  }

  courtierButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const courtier = courtiers[button.dataset.courtier];
      if (!courtier) return;
      courtierButtons.forEach((other) => {
        other.classList.toggle("is-selected", other === button);
        other.classList.toggle("is-dimmed", other !== button);
        other.setAttribute("aria-pressed", String(other === button));
      });
      name.textContent = courtier.name;
      builds.href = courtier.builds;
      journal.href = courtier.journal;
      dialog.showModal();
    });
  });

  dialog.addEventListener("close", clearSelection);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
