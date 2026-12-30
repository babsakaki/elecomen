(() => {
 const cfg=window.ELECOMEN_CONFIG||{};
 const path=location.pathname.split("/").pop()||"index.html";
 const pageMap={"index.html":"home","products.html":"products","services.html":"services","irancode.html":"irancode","about.html":"about","contact.html":"contact"};
 document.querySelectorAll("#mainNav a").forEach(a=>{if(a.dataset.page===pageMap[path])a.classList.add("active");});
 const menu=document.getElementById("menuBtn"),nav=document.getElementById("mainNav");
 if(menu&&nav)menu.addEventListener("click",()=>nav.classList.toggle("open"));
 document.getElementById("year")?.replaceChildren(String(new Date().getFullYear()));
 const email=cfg.contactEmail||"info@example.com";
 ["contactEmail","footerEmail"].forEach(id=>{const el=document.getElementById(id);if(el){el.textContent=email;if(el.tagName==="A")el.href="mailto:"+email;}});
 document.querySelectorAll("[data-social]").forEach(a=>{const key=a.dataset.social;const url=cfg.socials?.[key];if(url&&url!=="#"){a.href=url;}else{a.href="#";a.addEventListener("click",e=>{e.preventDefault();alert("لینک این شبکه را در فایل js/config.js وارد کنید.");});}});
 const wa=String(cfg.whatsappNumber||"").replace(/\D/g,"");
 const waUrl=cfg.socials?.whatsapp||(wa&&wa!=="989000000000"?"https://wa.me/"+wa:"#");
 const float=document.getElementById("floatWa");if(float)float.href=waUrl;
 window.contactWhatsApp=(message)=>{if(!wa||wa==="989000000000"){alert("شماره واتساپ واقعی را در js/config.js وارد کنید.");return;}window.open("https://wa.me/"+wa+"?text="+encodeURIComponent(message),"_blank","noopener");};
 const form=document.getElementById("contactForm");
 if(form)form.addEventListener("submit",e=>{e.preventDefault();const name=document.getElementById("customerName").value.trim(),phone=document.getElementById("customerPhone").value.trim(),topic=document.getElementById("customerTopic").value,msg=document.getElementById("customerMessage").value.trim();window.contactWhatsApp(`سلام، درخواست ارتباط از وب‌سایت ELECOMEN دارم.\nنام: ${name}\nشماره تماس: ${phone}\nموضوع: ${topic}\nتوضیحات: ${msg}`);});
})();