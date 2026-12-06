const o=window.__RF_SEAM__;o?.onStaticTier&&(async()=>{try{const t=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),c=e=>{if(!e||typeof e!="object")return e;const{_checksum:a,_created_at:s,_deleted:u,_revision:b,_updated_at:_,...$}=e;return $},p=e=>{const a=Math.max(0,Number(e)||0),s=Math.floor(a/60),u=Math.floor(s/60);return u>0?`${u}h ${s%60}m`:`${s}m`},n=document.getElementById("edu-main");if(!n)return;const m=e=>Array.from(n.querySelectorAll("section")).find(a=>(a.querySelector(".edu-section-title")?.textContent||"").trim()===e)||null,l=m("Browse by type"),i=m("Recently added"),[v,h,g]=await Promise.all([o.api("/api/edu/talks").catch(e=>(console.error("[rf-hydrate]","edu/talks:",e?.message??e),null)),o.api("/api/edu/webinars").catch(e=>(console.error("[rf-hydrate]","edu/webinars:",e?.message??e),null)),o.api("/api/edu/speakers").catch(e=>(console.error("[rf-hydrate]","edu/speakers:",e?.message??e),null))]),d=Array.isArray(v?.talks)?v.talks.map(c):[],k=Array.isArray(h?.webinars)?h.webinars.map(c):[],f=Array.isArray(g?.speakers)?g.speakers.map(c):[],r=d[0]||null;if(r&&l&&l.parentNode){const e=r.thumbnail_url?`<img src="${t(r.thumbnail_url)}" alt="${t(r.title)}" />`:'<div class="edu-card-media-placeholder"><svg width="48" height="48" viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="14" height="12" rx="2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 10l6-3v10l-6-3" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/></svg></div>',a=document.createElement("section");a.style.cssText="margin-bottom:var(--space-5);",a.innerHTML=`
            <a href="/edu/talk/${t(r.slug||r.id)}" class="edu-card" style="display:flex;flex-direction:column;">
              <div class="edu-card-media" style="aspect-ratio:16/9;">
                ${e}
                <span class="edu-card-badge badge-live">Featured</span>
                <span class="edu-card-duration">${t(p(r.duration_seconds||0))}</span>
              </div>
              <div class="edu-card-body">
                <h2 style="font-size:var(--fs-lg);font-weight:var(--fw-bold);color:var(--color-text);letter-spacing:-0.02em;margin-bottom:var(--space-2);">${t(r.title)}</h2>
                <p style="font-size:var(--fs-sm);color:var(--color-text-secondary);line-height:var(--lh-relaxed);">${t(r.subtitle||(r.description||"").slice(0,150))}</p>
                <div class="edu-card-meta" style="margin-top:var(--space-3);">
                  <span class="edu-card-meta-item">${t(r.talk_type||"talk")}</span>
                  <span class="edu-card-meta-item">${t(r.view_count??0)} views</span>
                </div>
              </div>
            </a>`,l.parentNode.insertBefore(a,l)}if(i){const e=i.querySelector(".edu-empty");if(d.length>0){e&&(e.style.display="none");const a=document.createElement("div");a.className="edu-row-scroll",a.innerHTML=d.slice(0,8).map(s=>`
              <a href="/edu/talk/${t(s.slug||s.id)}" class="edu-card">
                <div class="edu-card-media">
                  ${s.thumbnail_url?`<img src="${t(s.thumbnail_url)}" alt="${t(s.title)}" loading="lazy" />`:`<div class="edu-card-media-placeholder">${t(String(s.title||"T").charAt(0))}</div>`}
                  <span class="edu-card-duration">${t(p(s.duration_seconds||0))}</span>
                </div>
                <div class="edu-card-body">
                  <h3 class="edu-card-title">${t(s.title)}</h3>
                  <div class="edu-card-meta">
                    <span class="edu-card-meta-item">${t(s.talk_type||"talk")}</span>
                    <span class="edu-card-meta-item">${t(s.view_count??0)} views</span>
                  </div>
                </div>
              </a>`).join(""),i.appendChild(a)}}const w=Date.now(),y=k.filter(e=>e?.start_time&&new Date(e.start_time).getTime()>=w).sort((e,a)=>new Date(e.start_time).getTime()-new Date(a.start_time).getTime()).slice(0,3);if(y.length>0){const e=document.createElement("section");e.style.cssText="margin-bottom:var(--space-5);",e.innerHTML=`
            <div class="edu-section-header">
              <h2 class="edu-section-title">Upcoming webinars</h2>
              <a href="/edu/talk/webinars" class="edu-section-link">View all <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></a>
            </div>
            <div style="display:flex;flex-direction:column;gap:var(--space-2);">
              ${y.map(a=>{const s=new Date(a.start_time);return`
                <a href="/edu/talk/webinars" class="edu-list-item">
                  <div class="item-icon" style="background:var(--color-danger-soft);color:var(--color-danger);"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg></div>
                  <div class="item-body">
                    <div class="item-title">${t(a.title)}</div>
                    <div class="item-meta">${t(s.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"}))} at ${t(s.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}))} · ${t(a.duration_minutes??"")} min</div>
                  </div>
                  <span class="edu-pill edu-pill-danger">${t(a.registered_count??0)}/${t(a.capacity??0)} registered</span>
                </a>`}).join("")}
            </div>`,i&&i.parentNode?i.parentNode.insertBefore(e,i.nextSibling):n.appendChild(e)}if(f.length>0){const e=document.createElement("section");e.innerHTML=`
            <div class="edu-section-header">
              <h2 class="edu-section-title">Featured speakers</h2>
              <a href="/edu/talk/speakers" class="edu-section-link">View all <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></a>
            </div>
            <div class="edu-row-scroll">
              ${f.slice(0,6).map(a=>`
                <a href="/edu/talk/speakers/${t(a.id)}" class="edu-card" style="padding:var(--space-4);text-align:center;">
                  <div class="edu-avatar edu-avatar-lg" style="margin:0 auto var(--space-2);">${t(String(a.name||"S").charAt(0))}</div>
                  <h3 style="font-size:var(--fs-sm);font-weight:var(--fw-bold);color:var(--color-text);">${t(a.name)}</h3>
                  <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-top:2px;">${t(a.title||"")}</p>
                  <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-top:4px;">${t(a.talk_count??0)} talks</p>
                </a>`).join("")}
            </div>`,n.appendChild(e)}}catch(t){console.error("[rf-hydrate]","edu/talk:",t?.message??t)}})();
