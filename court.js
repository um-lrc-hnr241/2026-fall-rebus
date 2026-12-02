(() => {
  const dialog = document.querySelector(".court-dialog");
  if (!dialog) return;

  const courtiers = {
    faizan: {
      name: "Faizan",
      topic: "Explore Faizan’s individual archive",
      speech: "No host-specific conversation summary was supplied. Read Faizan’s builds and Personal Journal for his own writing.",
      builds: "people.html#faizan", journal: "https://docs.google.com/document/d/1oYjbVAAFVXImqBa2bT6o7uLRIbDoye0SaHYbj00kp8Q/edit?tab=t.0"
    },
    theadora: {
      name: "Theadora",
      topic: "Explore Theadora’s individual archive",
      speech: "No host-specific conversation summary was supplied. Read Theadora’s builds and Personal Journal for her own writing.",
      builds: "people.html#theadora", journal: "https://docs.google.com/document/d/1iKgw9mtrwHA9p2k4oGt4eKFx571m5s0biTG6TsViSkw/edit?usp=sharing"
    },
    catherine: {
      name: "Catherine",
      topic: "Self-constraint, deliberation, and choosing between responses",
      speech: "This conversation prompt invites reflection on self-constraint, deliberation, and the possibility of choosing between different responses. It is a thematic prompt, not a quotation.",
      builds: "people.html#catherine", journal: "https://docs.google.com/document/d/1ffEJQ7aI4YWvv5UB8mRQDu5MQ1T_vuR2S1Yboy3tu8U/edit?tab=t.0#heading=h.84y5y3d8yuc1"
    },
    danielle: {
      name: "Danielle",
      topic: "Explore Danielle’s individual archive",
      speech: "No host-specific conversation summary was supplied. Read Danielle’s builds and Personal Journal for her own writing.",
      builds: "people.html#danielle", journal: "https://docs.google.com/document/d/1BkOPBftrwHjVAYYk64LMDXCBYHwq2EvRjBgWfVdxVBo/edit?usp=sharing"
    },
    maya: {
      name: "Maya",
      topic: "Explore Maya’s individual archive",
      speech: "No host-specific conversation summary was supplied. Read Maya’s builds and Personal Journal for her own writing.",
      builds: "people.html#maya", journal: "https://docs.google.com/document/d/1RnPP_4Y_ADJ8x8AGRLIrcqD5G_GwEkU229q34gq5zo4/edit?tab=t.0"
    },
    lilly: {
      name: "Lilly",
      topic: "Masks and socially constructed identity",
      speech: "This conversation prompt invites reflection on masks and how social expectations can shape identity. It is a thematic prompt, not a quotation.",
      builds: "people.html#lilly", journal: "https://docs.google.com/document/d/11I1XPa47NblwA5X5CjHIWXy7VnYgZSj51Rj6EtwQ9tc/edit?usp=sharing"
    }
  };

  const name = dialog.querySelector("#dialog-name");
  const topic = dialog.querySelector("#dialog-topic");
  const speech = dialog.querySelector("#dialog-speech");
  const speak = dialog.querySelector('[data-action="speak"]');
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
      topic.textContent = courtier.topic;
      speech.textContent = "";
      builds.href = courtier.builds;
      journal.href = courtier.journal;
      speak.onclick = () => { speech.textContent = courtier.speech; };
      dialog.showModal();
    });
  });

  dialog.addEventListener("close", clearSelection);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
