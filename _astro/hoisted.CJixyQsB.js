import"./hoisted.LiG4zCey.js";const s=window.__RF_SEAM__;s?.onStaticTier&&(async()=>{if(await s.me())try{const t=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),j=new URLSearchParams(location.search);let i=[];try{const e=await s.api("/api/projects");i=Array.isArray(e?.projects)?e.projects:[]}catch(e){console.error("[rf-hydrate]","review: projects fetch failed",e?.message??e)}const I=j.get("project")||"",v=i.find(e=>e.id===I)||i[0]||null;if(!v)return;const a=String(v.id||"");try{document.body.dataset.projectId=a}catch{}try{localStorage.setItem("rf-current-project",a)}catch{}let l=[],n=[],m=[],y=[];try{const e=await s.api("/api/comments?projectId="+encodeURIComponent(a));l=Array.isArray(e?.comments)?e.comments:[]}catch(e){console.error("[rf-hydrate]","review: comments fetch failed",e?.message??e)}try{const e=await s.api("/api/shares?projectId="+encodeURIComponent(a));n=Array.isArray(e?.shares)?e.shares:[]}catch(e){console.error("[rf-hydrate]","review: shares fetch failed",e?.message??e)}try{const e=await s.api("/api/analyses?projectId="+encodeURIComponent(a));m=Array.isArray(e?.analyses)?e.analyses:[]}catch(e){console.error("[rf-hydrate]","review: analyses fetch failed",e?.message??e)}try{const e=await s.api("/api/sources?projectId="+encodeURIComponent(a));y=Array.isArray(e?.sources)?e.sources:[]}catch(e){console.error("[rf-hydrate]","review: sources fetch failed",e?.message??e)}let u=0;try{const e=await s.api("/api/chapters?projectId="+encodeURIComponent(a)),o=Array.isArray(e?.chapters)?e.chapters:[];for(const r of o.slice(0,20)){const c=await s.api("/api/sections?chapterId="+encodeURIComponent(String(r.id||""))),p=Array.isArray(c?.sections)?c.sections:[];for(const h of p.slice(0,20)){const A=await s.api("/api/versions?sectionId="+encodeURIComponent(String(h.id||"")));u+=(Array.isArray(A?.versions)?A.versions:[]).length}}}catch(e){console.error("[rf-hydrate]","review: versions count failed",e?.message??e)}const f=l.filter(e=>e.resolved!==!0).length,k=l.filter(e=>e.resolved===!0).length,w=[{label:"At least one source added",done:y.length>0},{label:"Draft content written (100+ words)",done:!1},{label:"Analysis completed",done:m.some(e=>e.status==="done")},{label:"All comments resolved",done:f===0},{label:"Integrity report passed",done:!1}];try{const e=await s.api("/api/chapters?projectId="+encodeURIComponent(a)),o=Array.isArray(e?.chapters)?e.chapters:[];e:for(const r of o.slice(0,20)){const c=await s.api("/api/sections?chapterId="+encodeURIComponent(String(r.id||""))),p=Array.isArray(c?.sections)?c.sections:[];for(const h of p)if(String(h.content||"").split(/\s+/).filter(Boolean).length>0){w[1].done=!0;break e}}}catch{}const d=document.querySelector("main")||document.body,g=d.querySelector(".empty-state");if(!d.querySelector(".review-content")){const e=n.map(r=>`
            <div class="reviewer-item">
              <div class="reviewer-avatar">${t(String(r.recipient_email||"?")[0]?.toUpperCase())}</div>
              <div class="reviewer-info">
                <span class="reviewer-email">${t(r.recipient_email||"Anonymous link")}</span>
                <span class="reviewer-role">${t(r.role)}</span>
              </div>
            </div>`).join(""),o=`
            <div class="review-content">
              <div class="summary-grid">
                <div class="summary-card"><span class="summary-val">${f}</span><span class="summary-lbl">Open comments</span></div>
                <div class="summary-card"><span class="summary-val">${k}</span><span class="summary-lbl">Resolved</span></div>
                <div class="summary-card"><span class="summary-val">${u}</span><span class="summary-lbl">Versions</span></div>
                <div class="summary-card"><span class="summary-val">${n.length}</span><span class="summary-lbl">Reviewers</span></div>
              </div>
              <section>
                <div class="section-header">
                  <h2>Pre-submission checklist</h2>
                  <a href="/app/review/checklist">Run checks</a>
                </div>
                <div class="checklist card">
                  ${w.map(r=>`
                    <div class="check-item ${r.done?"done":"pending"}">
                      <div class="check-box">
                        ${r.done?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>':""}
                      </div>
                      <span>${t(r.label)}</span>
                    </div>`).join("")}
                </div>
              </section>
              <section>
                <div class="section-header">
                  <h2>Shared with</h2>
                  <a href="/app/review/share">Share</a>
                </div>
                ${n.length===0?'<div class="card empty-mini"><p>Not shared yet. Share a read-only or comment link with your supervisor.</p></div>':`<div class="reviewer-list">${e}</div>`}
              </section>
              <section>
                <div class="section-header">
                  <h2>Export and submit</h2>
                </div>
                <div class="export-grid">
                  <a href="/app/review/export?project=${t(a)}" class="export-card">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    <div>
                      <span class="export-label">Export</span>
                      <span class="export-desc">Download as PDF, DOCX, or bibliography</span>
                    </div>
                  </a>
                  <a href="/app/review/integrity?project=${t(a)}" class="export-card">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
                    <div>
                      <span class="export-label">Integrity report</span>
                      <span class="export-desc">Compliance checks, source verification</span>
                    </div>
                  </a>
                </div>
              </section>
            </div>`;g?g.outerHTML=o:d.insertAdjacentHTML("afterbegin",o)}}catch(t){console.error("[rf-hydrate]",t?.message??t)}})();
