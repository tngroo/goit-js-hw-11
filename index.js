import{a as c,S as d,i as u}from"./assets/vendor-BGqwtSVv.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(e){if(e.ep)return;e.ep=!0;const r=t(e);fetch(e.href,r)}})();const f="56848306-65d97f1df0ff327414a7d8037";function m(s){return c("https://pixabay.com/api/",{params:{key:f,q:s}}).then(o=>o.data.hits).catch(o=>o)}const i=document.querySelector(".gallery"),l=document.querySelector(".loader");function p(s){const o=s.map(t=>`
<li class="gallery-item">
<a class="gallery-link" href=${t.largeImageURL}>
<img 
class="gallery-image"
src="${t.webformatURL}"
data-source="${t.largeImageURL}"
alt="${t.tags}"/>
</a>
<div class="info-box">
<p class="info">Likes: ${t.likes}</p>
<p class="info">Views: ${t.views}</p>
<p class="info">Comments: ${t.comments}</p>
<p class="info">Downloads: ${t.downloads}</p>
</div>
</li>`).join("");i.insertAdjacentHTML("beforeend",o)}function y(){i.innerHTML=""}function h(){l.classList.remove("hidden")}function g(){l.classList.add("hidden")}const L=document.querySelector(".form"),b=document.querySelector('input[type="text"]');L.addEventListener("submit",w);function w(s){s.preventDefault();const o=b.value.trim().toLowerCase();m(o).then(t=>{const n=t.filter(e=>e.name.toLowerCase().includes(o));console.log(n),n.length>0?(h(),p(n),new d(".gallery-link",{captionsData:"alt",captionDelay:250,captionPosition:"bottom"}).refresh()):u.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!"})}).catch(t=>console.log(t)).finally(()=>g()),y()}
//# sourceMappingURL=index.js.map
