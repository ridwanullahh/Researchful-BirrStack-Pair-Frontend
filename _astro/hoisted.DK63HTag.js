const d=window.__RF_SEAM__;d?.onStaticTier&&(async()=>{try{const t=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),u=e=>{if(!e||typeof e!="object")return e;const{_checksum:i,_created_at:o,_deleted:_,_revision:$,_updated_at:C,...k}=e;return k},n=document.getElementById("edu-main");if(!n)return;const[m,p]=await Promise.all([d.api("/api/edu/wiki").catch(e=>(console.error("[rf-hydrate]","edu/wiki:",e?.message??e),null)),d.api("/api/edu/glossary").catch(e=>(console.error("[rf-hydrate]","edu/glossary:",e?.message??e),null))]),s=Array.isArray(m?.articles)?m.articles.map(u):[],f=Array.isArray(p?.terms)?p.terms.map(u):[],w=s.filter(e=>String(e?.category_id||"")==="citations").length,x=s.filter(e=>String(e?.category_id||"")==="methodology").length,r=s[0]||null,a=n.querySelector('form[action="/edu/wiki/search"]');if(r&&a&&a.parentNode){const e=document.createElement("section");e.style.cssText="margin-bottom:var(--space-6);",e.innerHTML=`
            <a href="/edu/wiki/articles/${t(r.slug||r.id)}" class="edu-card" style="display:flex;flex-direction:row;padding:var(--space-5);background:var(--gradient-hero);">
              <div style="flex:1;min-width:0;">
                <div class="edu-hero-eyebrow">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="currentColor"/></svg>
                  Featured Article
                </div>
                <h2 style="font-size:var(--fs-xl);font-weight:var(--fw-extrabold);color:var(--color-text);letter-spacing:-0.02em;line-height:var(--lh-tight);margin-bottom:var(--space-2);">${t(r.title)}</h2>
                <p style="font-size:var(--fs-sm);color:var(--color-text-secondary);line-height:var(--lh-relaxed);margin-bottom:var(--space-3);">${t(r.summary||"")}</p>
                <div style="display:flex;gap:var(--space-3);font-size:var(--fs-xs);color:var(--color-text-tertiary);">
                  <span>${t(r.reading_time_minutes??0)} min read</span>
                  <span>·</span>
                  <span>${t(r.view_count??0)} views</span>
                </div>
              </div>
            </a>`,a.parentNode.insertBefore(e,a.nextSibling)}const l=e=>Array.from(n.querySelectorAll("section a.edu-card")).find(i=>(i.querySelector("h3")?.textContent||"").trim()===e)||null,h=l("Glossary");if(h){const e=h.querySelectorAll("p")[0];e&&(e.textContent=`${f.length}+ terms`)}const g=l("Citation Guides");if(g){const e=g.querySelectorAll("p")[0];e&&(e.textContent=`${w} styles`)}const v=l("Methodology");if(v){const e=v.querySelectorAll("p")[0];e&&(e.textContent=`${x} articles`)}const c=Array.from(n.querySelectorAll("section")).find(e=>(e.querySelector(".edu-section-title")?.textContent||"").trim()==="Recently updated");if(c&&s.length>0){const e=c.querySelector(".edu-empty");e&&(e.style.display="none");const i=document.createElement("div");i.style.cssText="display:flex;flex-direction:column;gap:var(--space-2);",i.innerHTML=s.slice(0,6).map(o=>`
            <a href="/edu/wiki/articles/${t(o.slug||o.id)}" class="edu-list-item">
              <div class="item-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 4h12a4 4 0 014 4v12a0 0 0 010 0H8a4 4 0 01-4-4V4zM4 16h12M8 4v12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
              <div class="item-body">
                <div class="item-title">${t(o.title)}</div>
                <div class="item-meta">${t(o.summary||"")} · ${t(o.reading_time_minutes??0)} min read</div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="color:var(--color-text-tertiary);"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
            </a>`).join(""),e?e.parentNode?.insertBefore(i,e):c.appendChild(i)}const y=[...s].sort((e,i)=>(Number(i?.view_count)||0)-(Number(e?.view_count)||0)).slice(0,4);if(y.length>0){const e=document.createElement("section");e.innerHTML=`
            <div class="edu-section-header">
              <h2 class="edu-section-title">Most viewed</h2>
            </div>
            <div class="edu-grid edu-grid-2">
              ${y.map(i=>`
                <a href="/edu/wiki/articles/${t(i.slug||i.id)}" class="edu-card">
                  <div class="edu-card-body">
                    <h3 class="edu-card-title">${t(i.title)}</h3>
                    <p class="edu-card-subtitle">${t(i.summary||"")}</p>
                    <div class="edu-card-meta">
                      <span class="edu-card-meta-item">${t(i.reading_time_minutes??0)} min</span>
                      <span class="edu-card-meta-item">${t(i.view_count??0)} views</span>
                    </div>
                  </div>
                </a>`).join("")}
            </div>`,n.appendChild(e)}}catch(t){console.error("[rf-hydrate]","edu/wiki:",t?.message??t)}})();
