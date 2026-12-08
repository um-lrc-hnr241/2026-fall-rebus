/* Rebus — one final essay per host, displayed as native website text.
 * Authors paste their own approved writing into /final-builds/<id>.txt.
 */
(() => {
  const hosts = [
    {id:"danielle",name:"Danielle",major:"Biology, Health & Society"},
    {id:"faizan",name:"Faizan",major:"Biopsychology, Cognitive, Neuroscience"},
    {id:"theadora",name:"Theadora",major:"Chemistry"},
    {id:"catherine",name:"Catherine",major:"Political Science"},
    {id:"lilly",name:"Lilly",major:"Neuroscience"},
    {id:"maya",name:"Maya",major:"Economics"}
  ];
  const app = document.querySelector("#people-app");
  if (!app) return;
  function el(tag, cls, txt) {
    const node=document.createElement(tag);
    if(cls) node.className=cls;
    if(txt!==undefined) node.textContent=txt;
    return node;
  }
  const introduction=el("header","final-builds-intro");
  const eyebrow=el("p","final-builds-eyebrow","THE COURT AT DELOS · SIX PERSPECTIVES");
  const title=el("h1",undefined,"The Final Builds");
  title.id="page-title";
  const desc=el("p","final-builds-summary","Each courtier's final Build 7 brings their earlier arguments together. Read the writing here on Rebus—no outside documents or permissions required.");
  introduction.append(eyebrow,title,desc);
  const layout=el("div","final-builds-layout");
  const sidebar=el("nav","final-builds-nav");
  sidebar.setAttribute("aria-label","Jump to a host's Final Build 7");
  sidebar.append(el("h2",undefined,"Choose a courtier"));
  const links=el("ol","final-builds-nav-list");
  const content=el("div","final-builds-content");
  hosts.forEach((host,index)=>{
    const li=el("li");
    const a=el("a",undefined,host.name);
    a.href="#"+host.id;
    li.append(a);
    links.append(li);
    const section=el("section","final-build-card");
    section.id=host.id;
    section.setAttribute("aria-labelledby",host.id+"-title");
    const step=el("p","final-builds-eyebrow",`COURTIER ${String(index+1).padStart(2,"0")} / 06`);
    const h2=el("h2",undefined,host.name);
    h2.id=host.id+"-title";
    const major=el("p","final-build-major",host.major);
    const heading=el("h3",undefined,"Final Build 7");
    const body=el("div","final-build-body");
    body.setAttribute("aria-live","polite");
    body.append(el("p","final-build-note","Loading Final Build 7…"));
    section.append(step,h2,major,heading,body);
    const back=el("a","final-build-back","Back to the courtiers ↑");
    back.href="#page-title";
    section.append(back);
    content.append(section);
    window.RebusFinalBuilds.load(host.id).then(data=>{
      window.RebusFinalBuilds.render(body,data,host.name);
    });
  });
  sidebar.append(links);
  layout.append(sidebar,content);
  app.replaceChildren(introduction,layout);
})();
