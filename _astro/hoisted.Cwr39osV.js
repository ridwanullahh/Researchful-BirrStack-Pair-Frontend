const m=window.__RF_SEAM__;m?.onStaticTier&&(async()=>{try{const i=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),v=t=>{if(!t||typeof t!="object")return t;const{_checksum:n,_created_at:l,_deleted:s,_revision:c,_updated_at:r,...a}=t;return a},f=t=>String(t||"").replace(/\r\n/g,`
`).split(`

`).map(l=>{const s=l.trim();return s?s.startsWith("## ")?`<h2>${s.slice(3)}</h2>`:s.startsWith("### ")?`<h3>${s.slice(4)}</h3>`:s.startsWith("> ")?`<blockquote>${s.slice(2).replace(/\n/g,"<br />")}</blockquote>`:s.startsWith("- ")||s.startsWith("* ")?`<ul>${s.split(`
`).map(a=>a.replace(/^[-*]\s*/,"")).map(a=>`<li>${a}</li>`).join("")}</ul>`:`<p>${s.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/`(.+?)`/g,"<code>$1</code>").replace(/\n/g,"<br />")}</p>`:""}).join(`
`),y=location.pathname.split("/").filter(Boolean),g=decodeURIComponent(y[3]||"");if(!g)return;const d=document.getElementById("edu-main");if(!d)return;let e=null,u=[];try{e=(await m.api("/api/edu/wiki/"+encodeURIComponent(g)))?.article??null}catch(t){t?.status!==404&&console.error("[rf-hydrate]","edu/wiki article:",t?.message??t)}try{const t=await m.api("/api/edu/wiki");u=Array.isArray(t?.articles)?t.articles.map(v):[]}catch(t){console.error("[rf-hydrate]","edu/wiki list:",t?.message??t)}if(e||(e=u.find(t=>String(t?.slug||"")===g)||null),!e)return;e=v(e);const p=d.querySelector("nav")?.querySelectorAll("span");p&&p.length>0&&(p[p.length-1].textContent=e.title||""),document.title=(e.title||"Article")+" — ResearchEdu";const o=d.querySelector("article");if(o){const t=o.querySelector("header");t&&(t.innerHTML=`
              <h1 style="font-size:var(--fs-2xl);font-weight:var(--fw-extrabold);color:var(--color-text);letter-spacing:-0.03em;line-height:var(--lh-tight);margin-bottom:var(--space-2);">${i(e.title)}</h1>
              ${e.subtitle?`<p style="font-size:var(--fs-md);color:var(--color-text-secondary);line-height:var(--lh-normal);">${i(e.subtitle)}</p>`:""}
              <div style="display:flex;align-items:center;gap:var(--space-3);font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-top:var(--space-3);">
                <span style="display:inline-flex;align-items:center;gap:4px;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>
                  ${i(e.reading_time_minutes??0)} min read
                </span>
                <span style="display:inline-flex;align-items:center;gap:4px;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>
                  ${i(e.view_count??0)} views
                </span>
                <span>·</span>
                <span>Updated ${i(new Date(e.last_edited_at||e.updated_at||Date.now()).toLocaleDateString())}</span>
              </div>`);const n=o.querySelector(".edu-article");if(n&&(n.innerHTML=f(String(e.body||""))),e.video_url){const r=document.createElement("div");r.style.cssText="margin-top:var(--space-5);";const a=e.video_source==="youtube"?`<iframe src="${i(String(e.video_url).replace("watch?v=","embed/"))}" style="width:100%;height:100%;border:0;" allowfullscreen></iframe>`:e.video_source==="vimeo"?`<iframe src="${i(e.video_url)}" style="width:100%;height:100%;border:0;" allowfullscreen></iframe>`:`<video src="${i(e.video_url)}" controls style="width:100%;height:100%;"></video>`;r.innerHTML=`
              <div class="edu-label">Video</div>
              <div style="aspect-ratio:16/9;border-radius:var(--radius-md);overflow:hidden;background:var(--color-dark);">${a}</div>`,o.appendChild(r)}if(e.infographic_url){const r=document.createElement("img");r.src=String(e.infographic_url),r.alt=`${e.title||"Article"} infographic`,r.loading="lazy",r.style.cssText="width:100%;border-radius:var(--radius-md);border:1px solid var(--color-border);";const a=document.createElement("div");a.style.cssText="margin-top:var(--space-5);",a.innerHTML='<div class="edu-label">Diagram / Infographic</div>',a.appendChild(r),o.appendChild(a)}let l=[];try{const r=typeof e.code_examples_json=="string"?JSON.parse(e.code_examples_json):e.code_examples_json;Array.isArray(r)&&(l=r)}catch{}if(l.length>0){const r=document.createElement("div");r.style.cssText="margin-top:var(--space-5);",r.innerHTML=`
              <div class="edu-label">Code Examples</div>
              ${l.map(a=>`
                <div style="margin-bottom:var(--space-3);">
                  ${a?.caption?`<p style="font-size:var(--fs-sm);color:var(--color-text-secondary);margin-bottom:var(--space-1);">${i(a.caption)}</p>`:""}
                  <pre style="background:var(--color-dark);color:#e8f0ec;padding:var(--space-4);border-radius:var(--radius-sm);overflow-x:auto;font-size:var(--fs-xs);"><code>${i(a?.code??"")}</code></pre>
                  ${a?.language?`<span class="edu-pill" style="font-size:9px;margin-top:4px;display:inline-block;">${i(a.language)}</span>`:""}
                </div>`).join("")}`,o.appendChild(r)}let s=[];try{const r=typeof e.references_json=="string"?JSON.parse(e.references_json):e.references_json;Array.isArray(r)&&(s=r)}catch{}if(s.length>0){const r=document.createElement("div");r.style.cssText="margin-top:var(--space-5);",r.innerHTML=`
              <div class="edu-label">References</div>
              <ol style="margin:0;padding-left:var(--space-5);font-size:var(--fs-sm);color:var(--color-text-secondary);line-height:var(--lh-relaxed);">
                ${s.map(a=>`
                  <li style="margin-bottom:var(--space-1);">
                    ${a?.authors?`<span>${i(a.authors)} </span>`:""}
                    ${a?.year?`<span>(${i(a.year)}). </span>`:""}
                    ${a?.title?`<strong>${i(a.title)}. </strong>`:""}
                    ${a?.url?`<a href="${i(a.url)}" target="_blank" rel="noopener" style="color:var(--color-primary);">${i(a.url)}</a>`:""}
                  </li>`).join("")}
              </ol>`,o.appendChild(r)}let c=[];try{const r=typeof e.tags_json=="string"?JSON.parse(e.tags_json):e.tags_json;Array.isArray(r)&&(c=r.map(String))}catch{}if(c.length>0){const r=document.createElement("div");r.style.cssText="margin-top:var(--space-6);padding-top:var(--space-4);border-top:1px solid var(--color-border);",r.innerHTML=`
              <div class="edu-label">Tags</div>
              <div style="display:flex;flex-wrap:wrap;gap:var(--space-2);">
                ${c.map(a=>`<span class="edu-chip">${i(a)}</span>`).join("")}
              </div>`,o.appendChild(r)}}const h=u.filter(t=>t?.id!==e.id).filter(t=>{if(e.category_id&&String(t?.category_id||"")===String(e.category_id))return!0;let n=[];try{const l=typeof t?.tags_json=="string"?JSON.parse(t.tags_json):t?.tags_json;Array.isArray(l)&&(n=l.map(String))}catch{}return tags.length>0&&n.some(l=>tags.includes(l))}).slice(0,3);if(h.length>0){const t=document.createElement("section");t.innerHTML=`
            <div class="edu-section-header">
              <h2 class="edu-section-title">Related articles</h2>
            </div>
            <div class="edu-grid edu-grid-2">
              ${h.map(n=>`
                <a href="/edu/wiki/articles/${i(n.slug||n.id)}" class="edu-card">
                  <div class="edu-card-body">
                    <h3 class="edu-card-title">${i(n.title)}</h3>
                    <p class="edu-card-subtitle">${i(n.summary||"")}</p>
                    <div class="edu-card-meta">
                      <span class="edu-card-meta-item">${i(n.reading_time_minutes??0)} min</span>
                    </div>
                  </div>
                </a>`).join("")}
            </div>`,d.appendChild(t)}}catch(i){console.error("[rf-hydrate]","edu/wiki/articles/[slug]:",i?.message??i)}})();
