/* Accessible navigation and optional image-upgrade for the Rebus landing page.
   The original crowd image remains visible until the team's selected WebP is uploaded. */
(() => {
  const body=document.body;
  if (!body.classList.contains("home-page")) return;
  body.classList.add("has-experience-js");
  const menu=document.querySelector(".mobile-menu-toggle");
  const nav=document.querySelector(".site-main-nav");
  if (menu && nav) {
    menu.hidden=false;
    const setOpen=(open)=>{
      nav.classList.toggle("nav-open",open);
      menu.setAttribute("aria-expanded",String(open));
      menu.textContent=open?"Close ✕":"Menu ☰";
    };
    menu.addEventListener("click",()=>setOpen(menu.getAttribute("aria-expanded")!=="true"));
    nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setOpen(false)));
    document.addEventListener("keydown",event=>{
      if(event.key==="Escape" && menu.getAttribute("aria-expanded")==="true"){
        setOpen(false);menu.focus();
      }
    });
    window.matchMedia("(min-width: 691px)").addEventListener("change",event=>{
      if(event.matches) setOpen(false);
    });
  }
  document.querySelectorAll("img[data-upgrade-image]").forEach(img=>{
    const candidate=new Image();
    candidate.onload=()=>{
      if(candidate.naturalWidth && candidate.naturalHeight) img.src=candidate.src;
    };
    candidate.src=img.dataset.upgradeImage;
  });
})();
