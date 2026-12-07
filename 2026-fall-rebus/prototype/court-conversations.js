/* Six conversations grounded in Team Rebus Build 2, with specific details from accessible Build 3 texts.
   This is interpretive exhibit dialogue, not verbatim quotation or a claim of speaker-authored words. */
(() => {
  const order = ["danielle", "theadora", "maya", "lilly", "faizan", "catherine"];
  const voices = {
    danielle: {
      title: "The Relational Self",
      lead: "The self does not begin as an isolated thing.",
      question: "If your closest relationships changed tonight, would you still be the same person?",
      reply: "In her Build 3, Danielle examines Elias's image of the person as a vector of relationships. Our sense of continuity may come from how we reinterpret those changing ties, rather than from an unchanging inner core.",
      source: "Build 3 and Team Build 2"
    },
    theadora: {
      title: "The Inner World",
      lead: "Distance from others may help produce the feeling of being 'me.'",
      question: "Could the very restraints that separate you from others create your private inner world?",
      reply: "Theadora's Build 3 connects Elias's courtly masks and social distance to phenomenality: the feeling that one's experiences belong to a distinct 'me.' The private self may arise through social relations, not apart from them.",
      source: "Build 3 and Team Build 2"
    },
    maya: {
      title: "The Safe Thrill",
      lead: "Even our moments of escape have rules.",
      question: "If the court offered you a thrilling game with no real danger, would you call it freedom?",
      reply: "Maya's Build 3 reads Elias's 'mimetic' leisure emotions as socially created experiences. Games and Westworld's park can feel liberating precisely because their rules make powerful feelings safer to explore. Felt freedom is not the same as having no constraints.",
      source: "Build 3 and Team Build 2"
    },
    lilly: {
      title: "The Fashioned Self",
      lead: "A practiced mask may no longer be removable.",
      question: "When you have performed a role for years, which part is the mask and which part is you?",
      reply: "Lilly's Build 3 explores reflexivity: noticing ourselves suppressing a reaction. Elias's mask becoming part of the face complicates the idea of a true self hidden beneath conformity. Becoming aware of restraint also does not guarantee knowing where it came from.",
      source: "Build 3 and Team Build 2"
    },
    faizan: {
      title: "The Programmed Self",
      lead: "Our biographies, too, are made through other people.",
      question: "Bernard discovers that his identity was made for him. Is that enough to make his self unreal?",
      reply: "The team's Build 2 places the hosts alongside human lives shaped by family, culture, and social expectation. If both humans and hosts develop through outside forces, external origins alone cannot tell us whether their experience of self is genuine.",
      source: "Team Build 2 · Faizan's section"
    },
    catherine: {
      title: "The Deliberating Self",
      lead: "Reflection may be both learned and powerful.",
      question: "If the court taught you to restrain your impulses, can your resulting choices still be your own?",
      reply: "In the team's Build 2, repeated social pressures make reflection intervene 'more or less automatically' between impulse and action. A host's growing awareness can resemble resistance to a loop, yet even that power to resist may depend on the forces that first shaped the self.",
      source: "Team Build 2 · Catherine's section"
    }
  };

  const dialog = document.querySelector(".host-profile-dialog");
  if (!dialog) return;
  const name = dialog.querySelector("[data-profile-name]");
  const story = dialog.querySelector("[data-court-dialogue]");
  const question = dialog.querySelector("[data-court-question]");
  const insight = dialog.querySelector("[data-court-insight]");
  const lead = dialog.querySelector("[data-court-lead]");
  const citation = dialog.querySelector("[data-court-source]");
  const expand = dialog.querySelector("[data-court-expand]");
  const next = dialog.querySelector("[data-court-next]");
  const stage = document.querySelector(".hosts-stage");
  let selectedId = order[0];

  function selectHost(id) {
    const host = voices[id];
    if (!host) return;
    selectedId = id;
    story.querySelector("[data-court-role]").textContent = host.title;
    story.querySelector("[data-court-position]").textContent =
      String(order.indexOf(id) + 1).padStart(2, "0") + " / 06";
    lead.textContent = host.lead;
    question.textContent = host.question;
    insight.textContent = host.reply;
    insight.hidden = true;
    expand.hidden = false;
    expand.textContent = "Hear the reasoning";
    citation.textContent = "Inspired by " + host.source + " · Interpretive dialogue, not a direct quotation";
    const nextId = order[(order.indexOf(id) + 1) % order.length];
    next.textContent = (nextId === order[0] ? "Return to " : "Next: ") +
      ({ danielle: "Danielle", theadora: "Theadora", maya: "Maya",
        lilly: "Lilly", faizan: "Faizan", catherine: "Catherine" })[nextId];
  }

  document.querySelectorAll("[data-host]").forEach(button => {
    button.addEventListener("click", () => selectHost(button.dataset.host));
  });
  expand?.addEventListener("click", () => {
    insight.hidden = false;
    expand.hidden = true;
  });
  next?.addEventListener("click", () => {
    const nextId = order[(order.indexOf(selectedId) + 1) % order.length];
    dialog.close();
    // The existing host button opens the original profile and document links.
    const target = stage.querySelector('.host-card[data-host="' + nextId + '"]');
    if (target) target.click();
    if (name) name.focus?.();
  });

  const track = document.querySelector("[data-court-trail]");
  const trailButtons = [...(track?.querySelectorAll("[data-trail-host]") || [])];
  trailButtons.forEach(button => {
    button.addEventListener("click", () => {
      const id = button.dataset.trailHost;
      if (!voices[id]) return;
      const target = stage.querySelector('.host-card[data-host="' + id + '"]');
      if (target) target.click();
    });
  });

  // Help visitors track their place in the optional, non-linear argument.
  dialog.addEventListener("close", () => {
    trailButtons.forEach(b => b.removeAttribute("aria-current"));
  });
  document.querySelectorAll("[data-host]").forEach(button => {
    button.addEventListener("click", () => {
      trailButtons.forEach(b => {
        if (b.dataset.trailHost === button.dataset.host) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
      });
    });
  });

  // Deep-link a homepage theme directly to the associated conversation.
  function openLinkedHost() {
    const id=window.location.hash.slice(1).toLowerCase();
    if(!Object.prototype.hasOwnProperty.call(voices,id)) return;
    const target=stage.querySelector('.host-card[data-host="' + id + '"]');
    if(target && !dialog.open) target.click();
  }
  const dismiss=dialog.querySelector("[data-close-profile]");
  dismiss?.addEventListener("click",()=>dialog.close());
  window.addEventListener("hashchange",openLinkedHost);
  if(window.location.hash) window.requestAnimationFrame(openLinkedHost);
})();
