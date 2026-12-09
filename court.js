(() => {
  const dialog = document.querySelector(".court-dialog");
  if (!dialog) return;

  const courtiers = {
    faizan: {
      name: "Faizan",
      topic: "Explore Faizan’s individual archive",
      speech: "Read Faizan’s builds and Personal Journal for his own writing.",
      builds: "people.html#faizan", journal: "journals/faizan.html"
    },
    theadora: {
      name: "Theadora",
      topic: "Explore Theadora’s individual archive",
      speech: "Read Theadora’s builds and Personal Journal for her own writing.",
      builds: "people.html#theadora", journal: "journals/theadora.html"
    },
    catherine: {
      name: "Catherine",
      topic: "Self-constraint, deliberation, and choosing between responses",
      speech: "This conversation prompt invites reflection on self-constraint, deliberation, and the possibility of choosing between different responses. It is a thematic prompt, not a quotation.",
      builds: "people.html#catherine", journal: "journals/catherine.html"
    },
    danielle: {
      name: "Danielle",
      topic: "Explore Danielle’s individual archive",
      speech: "Read Danielle’s builds and Personal Journal for her own writing.",
      builds: "people.html#danielle", journal: "journals/danielle.html"
    },
    maya: {
      name: "Maya",
      topic: "Explore Maya’s individual archive",
      speech: "Read Maya’s builds and Personal Journal for her own writing.",
      builds: "people.html#maya", journal: "journals/maya.html"
    },
    lilly: {
      name: "Lilly",
      topic: "Masks and socially constructed identity",
      speech: "This conversation prompt invites reflection on masks and how social expectations can shape identity. It is a thematic prompt, not a quotation.",
      builds: "people.html#lilly", journal: "journals/lilly.html"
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
