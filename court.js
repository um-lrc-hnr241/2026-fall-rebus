(() => {
  const dialog = document.querySelector(".court-dialog");
  if (!dialog) return;

  const courtiers = {
    faizan: {
      name: "Faizan", topic: "Individuals, society, and social expectations",
      introduction: "This conversation takes up the group’s reading of Elias: how relationships and social expectations shape individuals. It is a thematic introduction, not a quotation from Faizan’s writing.",
      builds: "people.html#faizan", journal: "https://docs.google.com/document/d/1oYjbVAAFVXImqBa2bT6o7uLRIbDoye0SaHYbj00kp8Q/edit?tab=t.0"
    },
    theadora: {
      name: "Theadora", topic: "Social environments and the formation of the self",
      introduction: "This conversation reflects the group’s reading of how social environments and relationships shape our understanding of ourselves and others. It is a thematic introduction, not a quotation from Theadora’s writing.",
      builds: "people.html#theadora", journal: "https://docs.google.com/document/d/1iKgw9mtrwHA9p2k4oGt4eKFx571m5s0biTG6TsViSkw/edit?usp=sharing"
    },
    catherine: {
      name: "Catherine", topic: "Self-constraint, deliberation, and choosing between responses",
      introduction: "Catherine’s lens for this conversation is self-constraint and deliberation: considering how a person might choose among different responses. This is a thematic introduction, not a quotation from her writing.",
      builds: "people.html#catherine", journal: "https://docs.google.com/document/d/1ffEJQ7aI4YWvv5UB8mRQDu5MQ1T_vuR2S1Yboy3tu8U/edit?tab=t.0#heading=h.84y5y3d8yuc1"
    },
    danielle: {
      name: "Danielle", topic: "Social experience and how we understand ourselves and others",
      introduction: "This conversation draws on the group’s reading of how relationships and social experiences shape people and their understanding of one another. It is a thematic introduction, not a quotation from Danielle’s writing.",
      builds: "people.html#danielle", journal: "https://docs.google.com/document/d/1BkOPBftrwHjVAYYk64LMDXCBYHwq2EvRjBgWfVdxVBo/edit?usp=sharing"
    },
    maya: {
      name: "Maya", topic: "Individuals, relationships, and society",
      introduction: "This conversation reflects the group’s reading of the connection between individuals and society, and the influence of relationships and expectations. It is a thematic introduction, not a quotation from Maya’s writing.",
      builds: "people.html#maya", journal: "https://docs.google.com/document/d/1RnPP_4Y_ADJ8x8AGRLIrcqD5G_GwEkU229q34gq5zo4/edit?tab=t.0"
    },
    lilly: {
      name: "Lilly", topic: "Masks and socially constructed identity",
      introduction: "Lilly’s lens for this conversation is masks and socially constructed identity: how roles and expectations shape the selves others encounter. This is a thematic introduction, not a quotation from her writing.",
      builds: "people.html#lilly", journal: "https://docs.google.com/document/d/11I1XPa47NblwA5X5CjHIWXy7VnYgZSj51Rj6EtwQ9tc/edit?usp=sharing"
    }
  };

  const name = dialog.querySelector("#dialog-name");
  const topic = dialog.querySelector("#dialog-topic");
  const speech = dialog.querySelector("#dialog-speech");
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

  dialog.addEventListener("close", clearSelection);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
