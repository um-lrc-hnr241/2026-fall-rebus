(() => {
  const dialog = document.querySelector(".court-dialog");
  if (!dialog) return;

  const courtiers = {
    lilly: {
      name: "Lilly",
      topic: "Masks and socially constructed identity",
      introduction: "Lilly’s lens for this conversation is masks and socially constructed identity: how roles and expectations shape the selves others encounter. This is a thematic introduction, not a quotation from her writing.",
      builds: "people.html#lilly",
      journal: "https://docs.google.com/document/d/11I1XPa47NblwA5X5CjHIWXy7VnYgZSj51Rj6EtwQ9tc/edit?usp=sharing"
    },
    catherine: {
      name: "Catherine",
      topic: "Self-constraint, deliberation, and choosing between responses",
      introduction: "Catherine’s lens for this conversation is self-constraint and deliberation: considering how a person might choose among different responses. This is a thematic introduction, not a quotation from her writing.",
      builds: "people.html#catherine",
      journal: "https://docs.google.com/document/d/1ffEJQ7aI4YWvv5UB8mRQDu5MQ1T_vuR2S1Yboy3tu8U/edit?tab=t.0#heading=h.84y5y3d8yuc1"
    }
  };

  const name = dialog.querySelector("#dialog-name");
  const topic = dialog.querySelector("#dialog-topic");
  const speech = dialog.querySelector("#dialog-speech");
  const builds = dialog.querySelector('[data-action="builds"]');
  const journal = dialog.querySelector('[data-action="journal"]');

  document.querySelectorAll("[data-courtier]").forEach((button) => {
    button.addEventListener("click", () => {
      const courtier = courtiers[button.dataset.courtier];
      if (!courtier) return;
      name.textContent = courtier.name;
      topic.textContent = courtier.topic;
      speech.textContent = "Choose Speak for a brief thematic introduction, or follow a link to the host’s writing.";
      speech.dataset.introduction = courtier.introduction;
      builds.href = courtier.builds;
      journal.href = courtier.journal;
      dialog.showModal();
    });
  });

  dialog.querySelector('[data-action="speak"]').addEventListener("click", () => {
    speech.textContent = speech.dataset.introduction || "Select a courtier to begin.";
  });
})();
