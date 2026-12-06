const d=window.__RF_SEAM__;d?.onStaticTier&&(async()=>{const l=await d.me();if(!l||l?.user?.role!=="admin")return;const a=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),f=e=>{const t=e?new Date(e):null;return t&&!isNaN(t.getTime())?t.toLocaleDateString():""},E={edu_student:"Student",edu_instructor:"Instructor",edu_mentor:"Mentor",edu_challenge_organizer:"Challenge Organizer",edu_moderator:"Moderator",edu_admin:"Edu Admin"},v=e=>E[String(e??"")]||String(e??"");let s=[];try{const e=await d.api("/data/edu_roles/query",{method:"POST",body:{sort:"created_at:desc",limit:100}});s=(Array.isArray(e?.data)?e.data:[]).filter(t=>!t?.revoked_at)}catch(e){console.error("[rf-hydrate]","data/edu_roles/query:",e?.message??e)}const h=[...new Set(s.map(e=>String(e?.user_id??"")).filter(Boolean))],y=new Map;if(h.length>0)try{const e=await d.api("/data/researchful_users/query",{method:"POST",body:{filter:{field:"id",op:"in",value:h},limit:200}});(Array.isArray(e?.data)?e.data:[]).forEach(t=>{t?.id&&y.set(String(t.id),t)})}catch(e){console.error("[rf-hydrate]","data/researchful_users/query:",e?.message??e)}let n=[];try{const e=await d.api("/api/admin/users?limit=100&offset=0");n=(Array.isArray(e?.users)?e.users:[]).slice().sort((t,o)=>String(t?.name||"").localeCompare(String(o?.name||"")))}catch(e){console.error("[rf-hydrate]","edu/admin/users:",e?.message??e)}const c=new Map;for(const e of s)c.has(String(e?.user_id??""))||c.set(String(e?.user_id??""),[]),c.get(String(e?.user_id??"")).push(e);const u=document.querySelector(".edu-tabs"),p=Array.from(u?.querySelectorAll("a.edu-tab-item")??[]),g=e=>{const t=(e.getAttribute("href")||"").match(/[?&]tab=([^&]+)/);return t?decodeURIComponent(t[1]):""};p.forEach(e=>{const t=g(e);t==="roles"&&(e.textContent="Edu roles ("+s.length+")"),t==="all"&&(e.textContent="All users ("+n.length+")")});const b=document.querySelector(".edu-page-subtitle");b&&(b.textContent=n.length+" users · "+s.length+" edu role assignments");const w=["all","roles"],x=(()=>{const e=location.search.match(/[?&]tab=([^&]+)/),t=e?decodeURIComponent(e[1]):"all";return w.includes(t)?t:"all"})(),S=u?.nextElementSibling||null,m=document.createElement("div");m.setAttribute("data-rf-tab-panel","all"),m.innerHTML=n.length===0?'<div class="edu-empty"><p class="edu-empty-text">No users found.</p></div>':`
      <div class="edu-card" style="overflow:hidden;">
        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:var(--fs-sm);">
            <thead>
              <tr style="background:var(--color-bg-sunken);border-bottom:1px solid var(--color-border);">
                <th style="text-align:left;padding:var(--space-3);font-weight:var(--fw-semibold);color:var(--color-text);">Name</th>
                <th style="text-align:left;padding:var(--space-3);font-weight:var(--fw-semibold);color:var(--color-text);">Email</th>
                <th style="text-align:left;padding:var(--space-3);font-weight:var(--fw-semibold);color:var(--color-text);">Core role</th>
                <th style="text-align:left;padding:var(--space-3);font-weight:var(--fw-semibold);color:var(--color-text);">Edu roles</th>
                <th style="text-align:left;padding:var(--space-3);font-weight:var(--fw-semibold);color:var(--color-text);">Status</th>
              </tr>
            </thead>
            <tbody>
              ${n.map(e=>{const t=c.get(String(e?.id??""))||[];return`
                <tr style="border-bottom:1px solid var(--color-border);">
                  <td style="padding:var(--space-3);color:var(--color-text);font-weight:var(--fw-medium);">${a(e?.name||"—")}</td>
                  <td style="padding:var(--space-3);color:var(--color-text-secondary);">${a(e?.email||"")}</td>
                  <td style="padding:var(--space-3);"><span class="edu-pill">${a(e?.role||"")}</span></td>
                  <td style="padding:var(--space-3);">
                    ${t.length===0?'<span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">Student (default)</span>':`<div style="display:flex;flex-wrap:wrap;gap:4px;">${t.map(o=>`<span class="edu-pill edu-pill-primary" style="font-size:10px;">${a(v(o.role))}</span>`).join("")}</div>`}
                  </td>
                  <td style="padding:var(--space-3);"><span class="edu-pill ${e?.status==="active"?"edu-pill-success":"edu-pill-danger"}">${a(e?.status||"")}</span></td>
                </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>`;const i=document.createElement("div");i.setAttribute("data-rf-tab-panel","roles"),i.style.cssText="display:flex;flex-direction:column;gap:var(--space-2);",i.innerHTML=s.length===0?'<div class="edu-empty"><p class="edu-empty-text">No edu roles assigned yet.</p></div>':s.map(e=>{const t=y.get(String(e?.user_id??"")),o=t?.name||t?.email||e?.user_id||"—",r=e?.granted_at||e?.created_at,A=r&&f(r)?" · Granted "+f(r):"";return`
        <div class="edu-list-item">
          <div class="item-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
          <div class="item-body">
            <div class="item-title">${a(o)}</div>
            <div class="item-meta">${a(e.reason||"No reason given")}${a(A)}</div>
          </div>
          <span class="edu-pill edu-pill-primary">${a(v(e.role))}</span>
        </div>`}).join("");const _=e=>{S&&(S.style.display="none"),m.remove(),i.remove(),u&&u.insertAdjacentElement("afterend",e==="roles"?i:m)};p.forEach(e=>{const t=g(e);w.includes(t)&&e.addEventListener("click",o=>{o.preventDefault(),p.forEach(r=>r.classList.toggle("active",g(r)===t));try{const r=new URL(location.href);r.searchParams.set("tab",t),history.replaceState({},"",r.toString())}catch{}_(t)})}),_(x),p.forEach(e=>e.classList.toggle("active",g(e)===x))})().catch(l=>console.error("[rf-hydrate]",l?.message??l));
