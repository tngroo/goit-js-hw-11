import{a as u,S as d,i}from"./assets/vendor-BGqwtSVv.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function t(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(e){if(e.ep)return;e.ep=!0;const o=t(e);fetch(e.href,o)}})();const f="56848306-65d97f1df0ff327414a7d8037";function p(s){return u("https://pixabay.com/api/",{params:{key:f,q:s,image_type:"photo",orientation:"horizontal",safesearch:!0}}).then(r=>r.data.hits).catch(r=>{throw r})}const l=document.querySelector(".gallery"),c=document.querySelector(".loader"),m=new d(".gallery-link",{captionsData:"alt",captionDelay:250,captionPosition:"bottom"});function y(s){const r=s.map(t=>`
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
</li>`).join("");l.insertAdjacentHTML("beforeend",r),m.refresh()}function h(){l.innerHTML=""}function g(){c.classList.remove("hidden")}function L(){c.classList.add("hidden")}const b=document.querySelector(".form"),v=document.querySelector('input[type="text"]');b.addEventListener("submit",w);function w(s){s.preventDefault();const r=v.value.trim().toLowerCase();r&&(g(),Promise.resolve().then(()=>{h(),p(r).then(t=>{t.length>0?y(t):i.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!"})}).catch(t=>i.error({title:"Error",message:"Please try again!"})).finally(()=>L())}))}
//# sourceMappingURL=index.js.map
