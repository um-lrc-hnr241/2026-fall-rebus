/* Six conversations grounded in Team Rebus Build 2 and the published Build 7 manuscripts.
   This is interpretive exhibit dialogue, not verbatim quotation or a claim of speaker-authored words. */
(() => {
  const order = ["danielle", "theadora", "maya", "lilly", "faizan", "catherine"];
  const voices = {
    danielle: {
      title: "The Relational Self",
      lead: "The self does not begin as an isolated thing.",
      question: "If your closest relationships changed tonight, would you still be the same person?",
      reply: "Danielle’s Build 7 examines Elias’s vector of relationships and compares the self to a knot formed by the crossing of rope. The relationships are not possessions of an already finished self; they constitute it. What might a changing set of relations make conscious?",
      source: "Build 7 · Team Build 2"
    },
    theadora: {
      title: "The Inner World",
      lead: "Distance from others may help produce the feeling of being 'me.'",
      question: "Could the very restraints that separate you from others create your private inner world?",
      reply: "Theadora’s Build 7 examines how ingrained self-control feels like an actual wall between the individual and the world. She connects that apparent separation to doubts about reality and Descartes’s certainty of thought. Could the feeling of a private world be a social achievement?",
      source: "Build 7 · Team Build 2"
    },
    maya: {
      title: "The Safe Thrill",
      lead: "Even our moments of escape have rules.",
      question: "If the court offered you a thrilling game with no real danger, would you call it freedom?",
      reply: "Maya’s Build 7 considers boxing and roller coasters: thrills made possible by rules, referees, tracks, and harnesses. Leisure may relocate constraint rather than abolish it. Does feeling free require a structure that makes the experience possible?",
      source: "Build 7 · Team Build 2"
    },
    lilly: {
      title: "The Fashioned Self",
      lead: "A practiced mask may no longer be removable.",
      question: "When you have performed a role for years, which part is the mask and which part is you?",
      reply: "Lilly’s earlier writing considers reflexivity and identity; in Build 7, she explores how separation from nature helps people recognize it as a symbol of freedom. Both invite us to ask whether distance changes what we can notice about ourselves and our world.",
      source: "Build 7 · Team Build 2"
    },
    faizan: {
      title: "The Programmed Self",
      lead: "Our biographies, too, are made through other people.",
      question: "Bernard discovers that his identity was made for him. Is that enough to make his self unreal?",
      reply: "Faizan’s Build 7 follows the mask and armor: a courtier filters expressions to survive, until that restraint feels like personality. If learned filters shape even what a person feels and notices, the distinction between an authentic self and a socially shaped one becomes difficult to draw.",
      source: "Build 7 · Faizan’s writing"
    },
    catherine: {
      title: "The Deliberating Self",
      lead: "Reflection may be both learned and powerful.",
      question: "If the court taught you to restrain your impulses, can your resulting choices still be your own?",
      reply: "Catherine’s Build 7 takes seriously Elias’s qualification that reflection intervenes more or less automatically between impulse and action. The pause can permit a different response, yet it is itself learned through repeated social pressure. Can a socially formed capacity for reflection still make a choice meaningful?",
      source: "Build 7 · Catherine’s writing"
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
  const gardens = dialog.querySelector("[data-court-gardens]");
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
    expand.setAttribute("aria-expanded", "false");
    expand.textContent = "Hear the reasoning";
    citation.textContent = "Inspired by " + host.source + " · Interpretive dialogue, not a direct quotation";
    const nextId = order[(order.indexOf(id) + 1) % order.length];
    next.hidden = nextId === order[0];
    if (gardens) gardens.hidden = nextId !== order[0];
    next.textContent = "Next: " +
      ({ danielle: "Danielle", theadora: "Theadora", maya: "Maya",
        lilly: "Lilly", faizan: "Faizan", catherine: "Catherine" })[nextId];
  }

  document.querySelectorAll("[data-host]").forEach(button => {
    button.addEventListener("click", () => selectHost(button.dataset.host));
  });
  expand?.addEventListener("click", () => {
    const opening = insight.hidden;
    insight.hidden = !opening;
    expand.setAttribute("aria-expanded", String(opening));
    expand.textContent = opening ? "Hide the reasoning" : "Hear the reasoning";
  });
  next?.addEventListener("click", () => {
    const nextId = order[(order.indexOf(selectedId) + 1) % order.length];
    // Keeping the dialog open avoids focus loss and stale close events.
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
    if(target) target.click();
  }
  const dismiss=dialog.querySelector("[data-close-profile]");
  dismiss?.addEventListener("click",()=>dialog.close());
  window.addEventListener("hashchange",openLinkedHost);
  if(window.location.hash) window.requestAnimationFrame(openLinkedHost);
})();
