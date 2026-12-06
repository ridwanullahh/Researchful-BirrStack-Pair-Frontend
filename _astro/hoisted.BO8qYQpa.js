const d=window.__RF_SEAM__;d?.onStaticTier&&(async()=>{try{const s=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),h=e=>{if(!e||typeof e!="object")return e;const{_checksum:o,_created_at:a,_deleted:n,_revision:m,_updated_at:g,...r}=e;return r},y=location.pathname.split("/").filter(Boolean),i=decodeURIComponent(y[3]||"");if(!i)return;const c=document.getElementById("edu-main");if(!c)return;let t=null;try{const e=await d.api("/api/edu/mentorship/mentors/"+encodeURIComponent(i));t=e?.mentor?h(e.mentor):null}catch(e){e?.status!==404&&console.error("[rf-hydrate]","mentor fetch:",e?.message??e)}if(!t){location.replace("/edu/404");return}const v=c.querySelector("section.edu-card");if(v){let e=[];try{const n=typeof t.languages_json=="string"?JSON.parse(t.languages_json):t.languages_json;Array.isArray(n)&&(e=n.map(String))}catch{}const o=String(t.title||"Mentor");v.innerHTML=`
            <div style="display:flex;align-items:flex-start;gap:var(--space-4);">
              <div class="edu-avatar edu-avatar-xl">${s(o.charAt(0)||"M")}</div>
              <div style="flex:1;min-width:0;">
                <h1 style="font-size:var(--fs-xl);font-weight:var(--fw-bold);color:var(--color-text);letter-spacing:-0.02em;">${s(o)}</h1>
                <p style="font-size:var(--fs-sm);color:var(--color-text-secondary);margin-top:4px;">${s(t.affiliation||"")}</p>
                <div style="display:flex;gap:var(--space-3);margin-top:var(--space-3);font-size:var(--fs-xs);color:var(--color-text-secondary);flex-wrap:wrap;">
                  <span style="display:inline-flex;align-items:center;gap:4px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="color:var(--color-accent);"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="currentColor"/></svg> ${Number(t.rating_avg||0).toFixed(1)} (${s(t.review_count??0)} reviews)</span>
                  <span>·</span>
                  <span>${s(t.session_count??0)} sessions</span>
                  <span>·</span>
                  <span>Responds in ${s(t.response_time_hours??"")}h</span>
                  ${t.timezone?"<span>·</span>":""}
                  ${t.timezone?`<span>${s(t.timezone)}</span>`:""}
                </div>
                <div style="margin-top:var(--space-3);">
                  <span class="edu-pill ${t.is_volunteer?"edu-pill-success":"edu-pill-accent"}">${t.is_volunteer?"Volunteer (Free)":"$"+s(t.hourly_rate??0)+"/hr"}</span>
                </div>
              </div>
            </div>
            ${t.bio?`
            <div style="margin-top:var(--space-4);padding-top:var(--space-4);border-top:1px solid var(--color-border);">
              <div class="edu-label">About</div>
              <p style="font-size:var(--fs-sm);color:var(--color-text-secondary);line-height:var(--lh-relaxed);">${s(t.bio)}</p>
            </div>`:""}
            ${e.length>0?`
            <div style="margin-top:var(--space-3);">
              <div class="edu-label">Languages</div>
              <div style="display:flex;flex-wrap:wrap;gap:var(--space-2);">
                ${e.map(n=>`<span class="edu-pill">${s(n)}</span>`).join("")}
              </div>
            </div>`:""}`,document.title=`${t.title||"Mentor"} — ResearchEdu`;const a=c.querySelector("nav")?.querySelectorAll("span");a&&a.length>0&&(a[a.length-1].textContent=t.title||"Profile")}const p=Array.from(c.querySelectorAll("section.edu-card")).find(e=>e.querySelector('a[href*="/edu/mentorship/mentors/"]')?.textContent?.includes("Sign in to book"));if(!await d.me()||!p){const e=p?.querySelector("a");e&&i&&(e.href=`/signin?redirect=/edu/mentorship/mentors/${encodeURIComponent(i)}`);return}const u=[];for(let e=1;e<=7;e++){const o=new Date(Date.now()+e*86400*1e3);o.setHours(10,0,0,0),u.push({label:`${o.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})} at 10:00`,value:o.toISOString()}),o.setHours(14,0,0,0),u.push({label:`${o.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})} at 14:00`,value:o.toISOString()})}const l=document.createElement("section");l.className="edu-card",l.setAttribute("data-rf-booking",""),l.style.padding="var(--space-5);",l.innerHTML=`
          <h2 style="font-size:var(--fs-lg);font-weight:var(--fw-bold);color:var(--color-text);margin-bottom:var(--space-4);">Book a session</h2>
          <form method="POST" action="/api/edu/mentorship/book" style="display:flex;flex-direction:column;gap:var(--space-4);">
            <input type="hidden" name="mentorId" value="${s(i)}" />
            <div class="edu-field">
              <label class="edu-label" for="sessionType">Session type</label>
              <select id="sessionType" name="sessionType" class="edu-select">
                <option value="30-min">30 minutes — Quick question</option>
                <option value="60-min" selected>60 minutes — Standard session</option>
                <option value="90-min">90 minutes — Deep dive</option>
              </select>
            </div>
            <div class="edu-field">
              <label class="edu-label" for="startTime">Choose a time (next 7 days)</label>
              <select id="startTime" name="startTime" class="edu-select">
                ${u.map(e=>`<option value="${s(e.value)}">${s(e.label)}</option>`).join("")}
              </select>
              <div class="edu-help-text">All times shown in your local timezone. The mentor will confirm by email.</div>
            </div>
            <div class="edu-field">
              <label class="edu-label" for="topics">What do you want to discuss?</label>
              <textarea id="topics" name="topics" class="edu-textarea" placeholder="e.g., I'm designing my first survey study and need help with sampling strategy. I have about 200 potential participants..."></textarea>
            </div>
            <div class="edu-field">
              <label class="edu-label" for="context">Context (optional)</label>
              <textarea id="context" name="context" class="edu-textarea" placeholder="Any background the mentor should know — your current stage, what you've tried, etc." style="min-height:60px;"></textarea>
            </div>
            <button type="submit" class="edu-btn edu-btn-primary edu-btn-block">Request session</button>
            <p class="edu-help-text" style="text-align:center;">You can cancel up to 24 hours before the session at no charge.</p>
          </form>`,p.replaceWith(l),l.querySelector("form").addEventListener("submit",async e=>{e.preventDefault();const o=e.target,a=o.querySelector('button[type="submit"]'),n=String(o.querySelector('[name="topics"]')?.value||"").trim(),m=String(o.querySelector('[name="context"]')?.value||"").trim(),g=String(o.querySelector('[name="startTime"]')?.value||"");try{a&&(a.disabled=!0);const r=[n,m?"Context: "+m:""].filter(Boolean).join(" | "),f=await d.api("/api/edu/mentorship/book",{method:"POST",body:{mentorId:i,topic:r,scheduledAt:g}});window.eduToast?.(f?.detail||"Session requested","success")}catch(r){console.error("[rf-hydrate]","mentorship book:",r?.message??r),window.eduToast?.(r?.message||"Booking failed","error")}finally{a&&(a.disabled=!1)}})}catch(s){console.error("[rf-hydrate]","edu/mentorship/mentors/[id]:",s?.message??s)}})();
