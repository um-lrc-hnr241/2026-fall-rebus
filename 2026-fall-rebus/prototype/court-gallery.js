/* Portrait gallery enhancement. Existing six host cards stay as the mobile/asset fallback. */
(() => {
 const stage=document.querySelector(".hosts-stage"), frame=document.querySelector(".court-tableau");
 if (!stage || !frame) return;
 const image=frame.querySelector("img");
 const toggle=document.querySelector(".court-mode-toggle");
 const modeDescription=document.querySelector("[data-mode-description]");
 let artworkReady=false;
 const ready=()=>{artworkReady=true;frame.hidden=false;stage.classList.add("art-ready");};
 const unavailable=()=>{artworkReady=false;frame.hidden=true;stage.classList.remove("art-ready");if(toggle)toggle.hidden=true;};
 image.addEventListener("load",ready);
 image.addEventListener("error", () => {
   if (!image.dataset.fallbackAttempted && image.dataset.fallbackSrc) {
     image.dataset.fallbackAttempted = "true";
     image.src = image.dataset.fallbackSrc;
     return;
   }
   unavailable();
 });
 if(image.complete){if(image.naturalWidth>0)ready();else if(image.dataset.fallbackSrc){image.dataset.fallbackAttempted="true";image.src=image.dataset.fallbackSrc;}else unavailable();}
 if(toggle) toggle.addEventListener("click",()=>{
   if(!artworkReady)return;
   const lab=frame.dataset.mode!=="delos";
   frame.dataset.mode=lab?"delos":"court";
   toggle.textContent=lab?"Return to Versailles":"View through Delos";
   toggle.setAttribute("aria-pressed",String(lab));
   if(modeDescription) modeDescription.textContent=lab
     ? "DELOS VIEW · Like the hosts, courtiers live within patterns that shape their sense of self."
     : "An evening at court · Discover how social life shapes the self.";
 });
 const dialog=document.querySelector(".host-profile-dialog");
 const featured=dialog?.querySelector("[data-featured-image]");
 if(featured) {
   document.querySelectorAll("[data-host]").forEach(btn=>btn.addEventListener("click",()=>{
     const id=btn.dataset.host;
     if(!/^(theadora|faizan|lilly|catherine|danielle|maya)$/.test(id))return;
     featured.src="../../images/"+id+"_character.png";
   }));
 }
})();
