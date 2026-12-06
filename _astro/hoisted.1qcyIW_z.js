const k=window.__RF_SEAM__;k?.onStaticTier&&(async()=>{try{if(!await k.me())return;const r=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),b=e=>{if(!e||typeof e!="object")return e;const{_checksum:t,_created_at:s,_deleted:o,_revision:L,_updated_at:N,...B}=e;return B},l=e=>{const t=e?new Date(e):null;return t&&!isNaN(t.getTime())?t.toLocaleDateString():""},i=await k.api("/api/edu/academy/my").catch(e=>(console.error("[rf-hydrate]","edu/academy/my:",e?.message??e),null));if(!i)return;const M=Array.isArray(i?.enrollments)?i.enrollments.map(b):[],d=(Array.isArray(i?.certificates)?i.certificates.map(b):[]).filter(e=>!e?.is_revoked),_=Array.isArray(i?.quizAttempts)?i.quizAttempts.map(b):[],$=new Map;try{const e=await k.api("/api/edu/academy/courses");for(const t of Array.isArray(e?.courses)?e.courses:[])t?.id&&$.set(String(t.id),t)}catch(e){console.error("[rf-hydrate]","edu/academy/courses:",e?.message??e)}const c=M.filter(e=>Number(e?.progress_percent??0)>=100),u=M.filter(e=>!c.includes(e)),A=(e,t="")=>{const s=$.get(String(e?.course_id||"")),o=String(s?.slug||e?.course_id||"");return"/edu/academy/courses/"+encodeURIComponent(o)+t},a=e=>String(e?.course_title||$.get(String(e?.course_id||""))?.title||"Course"),p=document.createElement("div");p.setAttribute("data-rf-tab-panel","active"),p.style.cssText="display:flex;flex-direction:column;gap:var(--space-3);",p.innerHTML=u.length===0?`<div class="edu-empty">
              <div class="edu-empty-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M22 10L12 5 2 10l10 5 10-5zM6 12v5c0 1 2.5 3 6 3s6-2 6-3v-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
              <p class="edu-empty-title">No active courses</p>
              <p class="edu-empty-text">Browse the Academy catalog and enroll in your first course to start learning.</p>
              <a href="/edu/academy" class="edu-btn edu-btn-primary">Browse Academy</a>
            </div>`:u.map(e=>{const t=l(e?.last_accessed_at||e?.updated_at||e?.enrolled_at),s=e?.lessons_completed!=null&&e?.total_lessons!=null?`${r(e.lessons_completed)} / ${r(e.total_lessons)} lessons · `:"";return`
              <a href="${r(A(e,"/learn"))}" class="edu-card" style="padding:var(--space-4);">
                <div style="display:flex;gap:var(--space-3);">
                  <div style="width:80px;height:60px;border-radius:var(--radius-sm);background:var(--color-primary-soft);display:flex;align-items:center;justify-content:center;font-size:var(--fs-lg);font-weight:var(--fw-bold);color:var(--color-primary);flex-shrink:0;">
                    ${r(String(a(e)).charAt(0)||"R")}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <h3 style="font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--color-text);margin-bottom:4px;">${r(a(e))}</h3>
                    <div style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:var(--space-2);">${s}${t?"Last accessed "+r(t):""}</div>
                    <div class="edu-progress"><div class="edu-progress-bar" style="width:${r(Number(e?.progress_percent??0))}%;"></div></div>
                  </div>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="color:var(--color-text-tertiary);flex-shrink:0;"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
                </div>
              </a>`}).join("");const v=document.createElement("div");v.setAttribute("data-rf-tab-panel","completed"),v.className="edu-grid edu-grid-2",v.innerHTML=c.length===0?`<div class="edu-empty">
              <div class="edu-empty-icon"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
              <p class="edu-empty-title">No completed courses yet</p>
              <p class="edu-empty-text">Finish a course to see it here and earn a certificate.</p>
            </div>`:c.map(e=>{const t=l(e?.completed_at||e?.updated_at||e?.enrolled_at);return`
              <a href="${r(A(e))}" class="edu-card" style="padding:var(--space-4);">
                <div style="display:flex;gap:var(--space-3);">
                  <div style="width:56px;height:56px;border-radius:var(--radius-sm);background:var(--color-success-soft);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:var(--color-success);"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
                  </div>
                  <div style="flex:1;min-width:0;">
                    <h3 style="font-size:var(--fs-sm);font-weight:var(--fw-bold);color:var(--color-text);">${r(a(e))}</h3>
                    ${t?`<p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-top:4px;">Completed ${r(t)}</p>`:""}
                  </div>
                </div>
              </a>`}).join("");const f=document.createElement("div");f.setAttribute("data-rf-tab-panel","certificates"),f.className="edu-grid edu-grid-2",f.innerHTML=d.length===0?`<div class="edu-empty">
              <div class="edu-empty-icon"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="6" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M9 14l-2 7 5-3 5 3-2-7" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/></svg></div>
              <p class="edu-empty-title">No certificates yet</p>
              <p class="edu-empty-text">Complete a certificate-eligible course to earn your first certificate.</p>
            </div>`:d.map(e=>{const t=String(e?.verification_code||e?.serial||e?.code||""),s=l(e?.issued_at||e?.created_at);return`
              <div class="edu-card" style="padding:var(--space-4);">
                <a href="/edu/academy/verify/${r(t)}" style="text-decoration:none;color:inherit;">
                  <div style="display:flex;align-items:flex-start;gap:var(--space-3);">
                    <div class="edu-stat-icon gold" style="width:48px;height:48px;flex-shrink:0;">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="6" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M9 14l-2 7 5-3 5 3-2-7" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/></svg>
                    </div>
                    <div style="flex:1;min-width:0;">
                      <h3 style="font-size:var(--fs-sm);font-weight:var(--fw-bold);color:var(--color-text);">${r(a(e))}</h3>
                      ${s?`<p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-top:4px;">Issued ${r(s)}</p>`:""}
                      <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-top:2px;">${r(e?.hours_completed??"")} hours · Code: ${r(t)}</p>
                    </div>
                  </div>
                </a>
                <div style="display:flex;gap:var(--space-2);margin-top:var(--space-3);padding-top:var(--space-3);border-top:1px solid var(--color-border);">
                  <a href="/api/edu/academy/certificate/${r(e?.id||"")}/download" class="edu-btn edu-btn-primary edu-btn-sm" style="flex:1;">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
                    Download PDF
                  </a>
                  <a href="/edu/academy/verify/${r(t)}" class="edu-btn edu-btn-secondary edu-btn-sm">View</a>
                </div>
              </div>`}).join("");const m=document.createElement("div");m.setAttribute("data-rf-tab-panel","quizzes"),m.style.cssText="display:flex;flex-direction:column;gap:var(--space-2);",m.innerHTML=_.length===0?`<div class="edu-empty">
              <div class="edu-empty-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M9 11l3 3 8-8M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
              <p class="edu-empty-title">No quiz attempts yet</p>
              <p class="edu-empty-text">Take a quiz in a course lesson to see your results here.</p>
            </div>`:_.slice(0,10).map(e=>{const t=l(e?.submitted_at||e?.created_at);return`
              <div class="edu-list-item">
                <div class="item-icon" style="${e?.passed?"background:var(--color-success-soft);color:var(--color-success);":"background:var(--color-danger-soft);color:var(--color-danger);"}">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">${e?.passed?'<path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/>':'<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}</svg>
                </div>
                <div class="item-body">
                  <div class="item-title">${r(e?.quiz_title||"Quiz")}</div>
                  <div class="item-meta">Scored ${r(e?.score??0)} / ${r(e?.max_score??0)}${t?" · "+r(t):""}</div>
                </div>
                <span class="edu-pill ${e?.passed?"edu-pill-success":"edu-pill-danger"}">${e?.passed?"Passed":"Failed"}</span>
              </div>`}).join("");const n=[];for(const e of[...u,...c])n.push({type:"enrollment",title:a(e),detail:Number(e?.progress_percent??0)>=100?"Course completed":"Enrolled",date:e?.enrolled_at,icon:"course"});for(const e of d)n.push({type:"certificate",title:a(e),detail:"Certificate earned",date:e?.issued_at||e?.created_at,icon:"cert"});for(const e of _)n.push({type:"quiz",title:e?.quiz_title||"Quiz",detail:e?.passed?`Passed (${e?.score}/${e?.max_score})`:`Failed (${e?.score}/${e?.max_score})`,date:e?.submitted_at||e?.created_at,icon:"quiz"});n.sort((e,t)=>new Date(t?.date||0).getTime()-new Date(e?.date||0).getTime());const y=document.createElement("div");y.setAttribute("data-rf-tab-panel","activity"),y.style.cssText="display:flex;flex-direction:column;gap:var(--space-2);",y.innerHTML=n.length===0?'<div class="edu-empty"><p class="edu-empty-text">No activity yet. Start learning to see your progress here.</p></div>':n.slice(0,20).map(e=>{const t=l(e.date);return`
              <div class="edu-list-item">
                <div class="item-icon" style="${e.type==="certificate"?"background:var(--color-accent-soft);color:var(--color-accent-hover);":e.type==="quiz"?"background:var(--color-info-soft);color:var(--color-info);":""}">
                  ${e.icon==="cert"?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="6" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M9 14l-2 7 5-3 5 3-2-7" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/></svg>':e.icon==="quiz"?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 11l3 3 8-8M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M22 10L12 5 2 10l10 5 10-5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/></svg>'}
                </div>
                <div class="item-body">
                  <div class="item-title">${r(e.title)}</div>
                  <div class="item-meta">${r(e.detail)}${t?" · "+r(t):""}</div>
                </div>
                <span class="edu-pill ${e.type==="certificate"?"edu-pill-accent":e.type==="quiz"?String(e.detail).includes("Passed")?"edu-pill-success":"edu-pill-danger":"edu-pill-primary"}">${r(e.type)}</span>
              </div>`}).join("");const j=document.getElementById("edu-main");if(!j)return;const h=j.querySelector(".edu-tabs"),g=Array.from(h?.querySelectorAll("a.edu-tab-item")??[]),x=e=>{const t=(e.getAttribute("href")||"").match(/[?&]tab=([^&]+)/);return t?decodeURIComponent(t[1]):""};g.forEach(e=>{const t=x(e);t==="active"&&(e.textContent=`In progress (${u.length})`),t==="completed"&&(e.textContent=`Completed (${c.length})`),t==="certificates"&&(e.textContent=`Certificates (${d.length})`)});const C={active:p,completed:v,certificates:f,quizzes:m,activity:y},z=Object.keys(C),E=h?.nextElementSibling||null;E&&(E.style.display="none");const S=e=>{for(const t of z)C[t].remove();h&&h.insertAdjacentElement("afterend",C[e])},T=(()=>{const e=location.search.match(/[?&]tab=([^&]+)/),t=e?decodeURIComponent(e[1]):"active";return z.includes(t)?t:"active"})();g.forEach(e=>{const t=x(e);z.includes(t)&&e.addEventListener("click",s=>{s.preventDefault(),g.forEach(o=>o.classList.toggle("active",x(o)===t));try{const o=new URL(location.href);o.searchParams.set("tab",t),history.replaceState({},"",o.toString())}catch{}S(t)})}),S(T),g.forEach(e=>e.classList.toggle("active",x(e)===T))}catch(w){console.error("[rf-hydrate]","edu/academy/my:",w?.message??w)}})();
