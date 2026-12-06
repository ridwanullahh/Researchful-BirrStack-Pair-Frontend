import"./hoisted.LiG4zCey.js";const n=window.__RF_SEAM__;n?.onStaticTier&&(async()=>{if(await n.me())try{const t=a=>String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),r=(a,i)=>i?a+(a.includes("?")?"&":"?")+"project="+encodeURIComponent(i):a,u=new URLSearchParams(location.search);let o=[];try{const a=await n.api("/api/projects");o=Array.isArray(a?.projects)?a.projects:[]}catch(a){console.error("[rf-hydrate]","data: projects fetch failed",a?.message??a)}const y=u.get("project")||"",h=o.find(a=>a.id===y)||o[0]||null,d=document.querySelector("main")||document.body;if(!h)return;const s=String(h.id||"");try{document.body.dataset.projectId=s}catch{}try{localStorage.setItem("rf-current-project",s)}catch{}let c=[],l=[],p=[];try{const a=await n.api("/api/datasets?projectId="+encodeURIComponent(s));c=Array.isArray(a?.datasets)?a.datasets:[]}catch(a){console.error("[rf-hydrate]","data: datasets fetch failed",a?.message??a)}try{const a=await n.api("/api/analyses?projectId="+encodeURIComponent(s));l=Array.isArray(a?.analyses)?a.analyses:[]}catch(a){console.error("[rf-hydrate]","data: analyses fetch failed",a?.message??a)}try{const a=await n.api("/api/instruments?projectId="+encodeURIComponent(s));p=Array.isArray(a?.instruments)?a.instruments:[]}catch(a){console.error("[rf-hydrate]","data: instruments fetch failed",a?.message??a)}const m=d.querySelector(".empty-state");if(!d.querySelector(".data-content")){const a=c.length===0?'<div class="card empty-mini"><p>No datasets imported. Import a CSV or XLS file to begin analysis.</p></div>':`<div class="data-list">${c.map(e=>`
                <a href="/app/data/${t(e.id)}" class="data-card">
                  <div class="data-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                  </div>
                  <div class="data-info">
                    <span class="data-name">${t(e.name)}</span>
                    <span class="data-meta">${t(Number(e.row_count)||0)} rows</span>
                  </div>
                </a>`).join("")}</div>`,i=l.length===0?'<div class="card empty-mini"><p>No analyses yet. The Analysis Agent recommends tests based on your research questions and data profile.</p></div>':`<div class="data-list">${l.map(e=>`
                <a href="/app/data/analysis/${t(e.id)}" class="data-card">
                  <div class="data-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 19V5M4 19h16M8 15l3-4 3 2 4-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </div>
                  <div class="data-info">
                    <span class="data-name">${t(e.name)}</span>
                    <span class="data-meta">${t(e.kind)} - ${t(e.status)}</span>
                  </div>
                </a>`).join("")}</div>`,f=p.length===0?'<div class="card empty-mini"><p>Build surveys and data collection instruments with logic and validation.</p></div>':`<div class="data-list">${p.map(e=>`
                <a href="/app/data/instrument/${t(e.id)}" class="data-card">
                  <div class="data-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </div>
                  <div class="data-info">
                    <span class="data-name">${t(e.title)}</span>
                  </div>
                </a>`).join("")}</div>`,v=`
            <div class="data-content">
              <section>
                <div class="section-header">
                  <h2>Datasets</h2>
                  <a href="${t(r("/app/data/new",s))}">Import</a>
                </div>
                ${a}
              </section>
              <section>
                <div class="section-header">
                  <h2>Recent analyses</h2>
                  <a href="${t(r("/app/data/analyze",s))}">Run analysis</a>
                </div>
                ${i}
              </section>
              <section>
                <div class="section-header">
                  <h2>Instruments</h2>
                  <a href="${t(r("/app/data/instrument",s))}">Create</a>
                </div>
                ${f}
              </section>
              <div class="notice-card">
                <div class="notice-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
                </div>
                <div>
                  <h4>Student interpretation required</h4>
                  <p>The Analysis Agent runs analyses and produces outputs, but you write the interpretation before results enter your chapters.</p>
                </div>
              </div>
            </div>`;m?m.outerHTML=v:d.insertAdjacentHTML("afterbegin",v)}}catch(t){console.error("[rf-hydrate]",t?.message??t)}})();
