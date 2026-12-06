const l=window.__RF_SEAM__;l?.onStaticTier&&(async()=>{const a=await l.me();if(!a||a?.user?.role!=="admin")return;const n=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),h=t=>{if(!t||typeof t!="object")return t;const{_checksum:e,_created_at:r,_deleted:u,_revision:v,_updated_at:g,..._}=t;return _};let c=[];try{const t=await l.api("/api/edu/admin/mentors");c=Array.isArray(t?.mentors)?t.mentors.map(h):[]}catch(t){console.error("[rf-hydrate]","edu/admin/mentors:",t?.message??t);return}const s=c.filter(t=>t?.status==="pending"),i=c.filter(t=>t?.status==="approved"),f=document.querySelector(".edu-page-subtitle");f&&(f.textContent=`${s.length} pending · ${i.length} approved`),document.querySelectorAll("a.edu-tab-item").forEach(t=>{const e=t.getAttribute("href")||"";e.includes("tab=pending")&&(t.textContent=`Pending (${s.length})`),e.includes("tab=approved")&&(t.textContent=`Approved (${i.length})`)});const y=document.getElementById("edu-admin-main");if(!y)return;const o=y.querySelector(".edu-tabs"),d=o?.nextElementSibling||null,x=t=>`
        <div class="edu-card" style="padding:var(--space-3);" data-mentor-id="${n(t.id)}">
          <div style="display:flex;align-items:flex-start;gap:var(--space-3);">
            <div class="edu-avatar edu-avatar-md">${n(String(t.title||"M").charAt(0))}</div>
            <div style="flex:1;">
              <div style="font-size:var(--fs-sm);font-weight:var(--fw-bold);color:var(--color-text);">${n(t.title)}</div>
              <div style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">${n(t.affiliation||"")}</div>
              ${t.bio?`<p style="font-size:var(--fs-xs);color:var(--color-text-secondary);margin-top:var(--space-2);">${n(String(t.bio).slice(0,200))}${String(t.bio).length>200?"...":""}</p>`:""}
            </div>
            <div style="display:flex;flex-direction:column;gap:var(--space-1);">
              <button class="edu-btn edu-btn-primary edu-btn-sm">Approve</button>
              <button class="edu-btn edu-btn-ghost edu-btn-sm">Decline</button>
            </div>
          </div>
        </div>`,w=t=>`
        <div class="edu-card" style="overflow:hidden;">
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:var(--fs-xs);">
              <thead><tr style="background:var(--color-bg-sunken);border-bottom:1px solid var(--color-border);">
                <th style="text-align:left;padding:var(--space-2);">Mentor</th>
                <th style="text-align:left;padding:var(--space-2);">Affiliation</th>
                <th style="text-align:right;padding:var(--space-2);">Sessions</th>
                <th style="text-align:right;padding:var(--space-2);">Rating</th>
                <th style="text-align:left;padding:var(--space-2);">Type</th>
              </tr></thead>
              <tbody>
                ${t.map(e=>`
                <tr style="border-bottom:1px solid var(--color-border);">
                  <td style="padding:var(--space-2);color:var(--color-text);font-weight:var(--fw-medium);">${n(e.title)}</td>
                  <td style="padding:var(--space-2);color:var(--color-text-secondary);">${n(e.affiliation||"")}</td>
                  <td style="padding:var(--space-2);text-align:right;color:var(--color-text-secondary);">${n(e.session_count??0)}</td>
                  <td style="padding:var(--space-2);text-align:right;color:var(--color-text-secondary);">${Number(e.rating_avg||0).toFixed(1)}</td>
                  <td style="padding:var(--space-2);"><span class="edu-pill ${e.is_volunteer?"edu-pill-success":"edu-pill-accent"}">${e.is_volunteer?"Volunteer":"Paid"}</span></td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`,m=(()=>{const t=location.search.match(/[?&]tab=([^&]+)/);return(t?decodeURIComponent(t[1]):"pending")==="approved"?"approved":"pending"})();if(m==="pending"&&s.length>0&&o){d&&(d.style.display="none");const t=document.createElement("div");t.style.cssText="display:flex;flex-direction:column;gap:var(--space-2);",t.innerHTML=s.map(x).join(""),o.insertAdjacentElement("afterend",t)}if(m==="approved"&&i.length>0&&o){d&&(d.style.display="none");const t=document.createElement("div");t.innerHTML=w(i),o.insertAdjacentElement("afterend",t)}const p=(t,e)=>{try{typeof window.eduToast=="function"?window.eduToast(t,e):window.rf?.toast?.(t,e)}catch{}},b=async(t,e)=>{try{const r=await l.api("/api/edu/admin/mentors/"+encodeURIComponent(t),{method:"PATCH",body:{action:e}});r?.ok?(p("Mentor "+e+"ed","success"),setTimeout(()=>location.reload(),800)):p(r?.error||"Failed","error")}catch(r){p(r?.message||"Network error","error")}};window.rfEduMentorAction=b;const $=t=>{const e=(t.textContent||"").trim().toLowerCase();return e.startsWith("approve")?"approve":e.startsWith("decline")||e.startsWith("reject")?"reject":e.startsWith("suspend")?"suspend":""};document.addEventListener("click",t=>{const r=t.target?.closest?.("button.edu-btn");if(!r)return;const u=r.closest(".edu-card");if(!u)return;const v=u.getAttribute("data-mentor-id")||"";if(!v)return;const g=$(r);g&&(t.preventDefault(),b(v,g))})})().catch(a=>console.error("[rf-hydrate]",a?.message??a));
