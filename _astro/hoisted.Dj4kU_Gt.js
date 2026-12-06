import"./hoisted.LiG4zCey.js";(async function(){const P=window.__RF_SEAM__;function W(){try{if(P&&typeof P.shellParams=="function"){const t=P.shellParams();if(t&&(t.param||Object.keys(t||{}).length))return t}}catch{}try{const e=String(window.__SHELL_PATTERN__||"/app/steps/:param").split("/").filter(Boolean),s=location.pathname.split("/").filter(Boolean),r={};if(e.length===s.length)for(let a=0;a<e.length;a++)e[a].charAt(0)===":"&&(r[e[a].slice(1)]=decodeURIComponent(s[a]||""));else{const a=Math.min(e.length,s.length);for(let i=0;i<a;i++){const c=e[e.length-1-i],m=s[s.length-1-i];c&&c.charAt(0)===":"&&(r[c.slice(1)]=decodeURIComponent(m||""))}}return r}catch{return{}}}const Q=["topic","research","data","writing","submission"],_={proposal:"topic",analysis:"data",editing:"writing"},u=[{key:"topic",label:"Topic"},{key:"research",label:"Research"},{key:"data",label:"Data"},{key:"writing",label:"Writing"},{key:"submission",label:"Submit"}],V={topic:{title:"Topic Shaping",description:"Define and refine your research topic",icon:"M12 2L2 7l10 5 10-5-10-5z"},proposal:{title:"Proposal",description:"Build your research proposal",icon:"M9 12l2 2 4-4M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z"},research:{title:"Research",description:"Deep literature review with AI",icon:"M4 6h16M4 12h16M4 18h10"},data:{title:"Data Collection",description:"Gather and manage your data",icon:"M4 6h16M4 12h16M4 18h16"},analysis:{title:"Analysis",description:"Statistical tools and visualizations",icon:"M4 19V5M4 19h16M8 15l3-4 3 2 4-6"},writing:{title:"Writing",description:"Draft your chapters",icon:"M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z"},editing:{title:"Editing & Formatting",description:"Refine and format your work",icon:"M9 11l3 3L22 4"},submission:{title:"Submission",description:"Final checks and submit",icon:"M5 12l5 5L20 7"}},o=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),l=(t,e)=>e?t+(t.includes("?")?"&":"?")+"project="+encodeURIComponent(e):t,D=new URLSearchParams(location.search),p=String(W().param||D.get("step")||location.pathname.split("/").filter(Boolean).pop()||"topic").toLowerCase(),j=document.getElementById("tab-content");if(j&&j.querySelectorAll("section, .card").length>0)return;if(p&&_[p]){location.replace("/app/steps/"+_[p]+"?project="+encodeURIComponent(D.get("project")||""));return}if(!p||Q.indexOf(p)===-1){console.error("[rf-hydrate]",'steps: unknown step "'+p+'" — redirecting to /app'),location.replace("/app");return}const C=V[p]||V.topic,X={proposal:"topic",analysis:"data",editing:"writing"}[p]||p,d=Math.max(0,u.findIndex(t=>t.key===X));let H=[];try{const t=await fetch("/api/projects",{headers:{accept:"application/json"}});if(!t.ok)throw new Error("HTTP "+t.status);const e=await t.json();H=Array.isArray(e?.projects)?e.projects:[]}catch(t){console.error("[rf-hydrate]","steps: projects fetch failed",t)}const S=H.find(t=>t.id===D.get("project"))||H[0]||null;if(!S){location.replace("/app/projects/new");return}const n=String(S.id||"");let f=S;try{const t=await fetch("/api/projects/"+encodeURIComponent(n),{headers:{accept:"application/json"}});if(t.ok){const e=await t.json();e?.project&&(f=e.project)}else console.error("[rf-hydrate]","steps: project fetch failed","HTTP "+t.status)}catch(t){console.error("[rf-hydrate]","steps: project fetch failed",t)}const y=String(f.topic||""),q=(()=>{try{const t=typeof f.objectives=="string"?JSON.parse(f.objectives):f.objectives;return Array.isArray(t)?t.map(String):[]}catch{return[]}})(),E=String(f.problem_statement||""),L=String(f.scope||""),B=String(f.significance||"");document.body.dataset.projectId=n,document.querySelectorAll("[data-project-id]").forEach(t=>{t.getAttribute("data-project-id")||t.setAttribute("data-project-id",n)});const O=document.getElementById("generate-todos-btn");O&&O.setAttribute("data-step",p);const I=document.querySelector(".step-header");if(I){const t=I.querySelector("h2");t&&(t.textContent=C.title);const e=I.querySelector(".step-desc");e&&(e.textContent=C.description);const s=I.querySelector(".step-icon svg path");s&&s.setAttribute("d",C.icon)}document.title=C.title+" — Researchful",document.querySelectorAll(".step-nav .step-nav-item").forEach(t=>{const e=((t.getAttribute("href")||"").match(/\/app\/steps\/([a-z]+)/)||[])[1]||"",s=u.findIndex(i=>i.key===e);if(s===-1)return;t.setAttribute("href",l("/app/steps/"+e,n)),t.classList.toggle("current",s===d),t.classList.toggle("done",s<d);const r=t.querySelector(".step-nav-num"),a=t.querySelector(".step-nav-check");r&&(r.textContent=s<d?"":String(s+1),r.style.display=s<d?"none":""),s<d&&!a&&t.insertAdjacentHTML("beforeend",'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" class="step-nav-check"><path d="M5 12l5 5L20 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>')});const b=document.querySelector(".step-progress");if(b){b.setAttribute("data-project-id",n),b.setAttribute("data-current-step",p),b.setAttribute("data-current-idx",String(d));const t=b.querySelector(".sp-fill");t&&(t.style.width=(d+1)/u.length*100+"%"),b.querySelectorAll(".sp-marker").forEach(c=>{const m=c.getAttribute("data-step")||"",v=u.findIndex(M=>M.key===m);c.setAttribute("href",l("/app/steps/"+m,n)),c.classList.toggle("current",v===d),c.classList.toggle("done",v<d);const w=c.querySelector(".sp-marker-dot");w&&(w.textContent=v<d?"✓":String(v+1))});const e=d>0?u[d-1]:null,s=d<u.length-1?u[d+1]:null,r=b.querySelector(".sp-placeholder");if(e&&r&&r.parentNode){const c=document.createElement("a");c.setAttribute("href",l("/app/steps/"+e.key,n)),c.className="btn btn-ghost btn-sm sp-prev",c.setAttribute("data-target-step",e.key),c.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> Previous: '+o(e.label),r.parentNode.replaceChild(c,r)}const a=b.querySelector("a.sp-next");a&&(s?(a.setAttribute("href",l("/app/steps/"+s.key,n)),a.setAttribute("data-target-step",s.key),a.innerHTML="Next: "+o(s.label)+' <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'):(a.setAttribute("href",l("/app/review/submit",n)),a.removeAttribute("data-target-step"),a.innerHTML='Submit Project <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'));const i=b.querySelector(".sp-step-count");i&&(i.textContent="Step "+(d+1)+" of "+u.length),fetch("/api/projects/"+encodeURIComponent(n)+"/stage",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({stage:p,currentStepIndex:d})}).catch(()=>{})}const $=document.getElementById("floating-step-nav");if($){const t=$.querySelector(".fsn-label");t&&(t.textContent="Step "+(d+1)+"/"+u.length);const e=d>0?u[d-1]:null,s=d<u.length-1?u[d+1]:null,r=$.querySelector("span.fsn-btn.fsn-disabled");if(e&&r&&r.parentNode){const c=document.createElement("a");c.setAttribute("href",l("/app/steps/"+e.key,n)),c.className="fsn-btn fsn-prev",c.setAttribute("aria-label","Previous: "+e.label),c.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',r.parentNode.replaceChild(c,r)}const a=$.querySelector("a.fsn-prev");a&&e&&a.setAttribute("href",l("/app/steps/"+e.key,n));const i=$.querySelector("a.fsn-next");i&&(s?(i.setAttribute("href",l("/app/steps/"+s.key,n)),i.setAttribute("aria-label","Next: "+s.label)):(i.setAttribute("href",l("/app/review/submit",n)),i.setAttribute("aria-label","Submit Project")))}function U(t){return`
<div class="agent-trace" id="${t}" data-height="auto" hidden>
  <!-- Phase overview -->
  <div class="at-phases" id="${t}-phases">
    <div class="at-phase" data-phase="plan">
      <div class="at-phase-icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <div class="at-phase-info">
        <span class="at-phase-name">Plan</span>
        <span class="at-phase-status" data-status="pending">Pending</span>
      </div>
    </div>
    <div class="at-phase-connector"></div>
    <div class="at-phase" data-phase="search">
      <div class="at-phase-icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="M21 21l-4.3-4.3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </div>
      <div class="at-phase-info">
        <span class="at-phase-name">Search</span>
        <span class="at-phase-status" data-status="pending">Pending</span>
      </div>
    </div>
    <div class="at-phase-connector"></div>
    <div class="at-phase" data-phase="fetch">
      <div class="at-phase-icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" stroke-width="2"/></svg>
      </div>
      <div class="at-phase-info">
        <span class="at-phase-name">Browse</span>
        <span class="at-phase-status" data-status="pending">Pending</span>
      </div>
    </div>
    <div class="at-phase-connector"></div>
    <div class="at-phase" data-phase="extract">
      <div class="at-phase-icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="currentColor" stroke-width="2"/><path d="M14 2v6h6M8 13h8M8 17h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </div>
      <div class="at-phase-info">
        <span class="at-phase-name">Extract</span>
        <span class="at-phase-status" data-status="pending">Pending</span>
      </div>
    </div>
    <div class="at-phase-connector"></div>
    <div class="at-phase" data-phase="synthesize">
      <div class="at-phase-icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>
      </div>
      <div class="at-phase-info">
        <span class="at-phase-name">Synthesize</span>
        <span class="at-phase-status" data-status="pending">Pending</span>
      </div>
    </div>
    <div class="at-phase-connector"></div>
    <div class="at-phase" data-phase="save">
      <div class="at-phase-icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 6v6c0 5 3.5 9.4 8 10 4.5-.6 8-5 8-10V6l-8-4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <div class="at-phase-info">
        <span class="at-phase-name">Verify &amp; Save</span>
        <span class="at-phase-status" data-status="pending">Pending</span>
      </div>
    </div>
  </div>

  <!-- Progress bar -->
  <div class="at-progress-section">
    <div class="at-progress-bar"><div class="at-progress-fill" id="${t}-progress"></div></div>
    <span class="at-progress-text" id="${t}-progress-text">0%</span>
  </div>

  <!-- Activity log (collapsible) -->
  <details class="at-activity-details" open>
    <summary>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      <span>Activity Log</span>
      <span class="at-activity-count" id="${t}-activity-count">0</span>
    </summary>
    <div class="at-timeline" id="${t}-timeline"></div>
  </details>

  <!-- Output panel -->
  <div class="at-output" id="${t}-output" hidden></div>
</div>
    `}let k="";p==="topic"&&(k+=`
        <section class="card">
          <h3>Topic Details</h3>
          <div class="topic-details">
            <div class="detail-row"><span class="detail-label">Title</span><span class="detail-value">${o(S.title)}</span></div>
            ${y?`<div class="detail-row"><span class="detail-label">Topic</span><span class="detail-value">${o(y)}</span></div>`:""}
            ${E?`<div class="detail-row"><span class="detail-label">Problem</span><span class="detail-value">${o(E)}</span></div>`:""}
            ${q.length>0?`<div class="detail-row"><span class="detail-label">Objectives</span><div class="detail-list">${q.map((t,e)=>`<span>${e+1}. ${o(t)}</span>`).join("")}</div></div>`:""}
            ${L?`<div class="detail-row"><span class="detail-label">Scope</span><span class="detail-value">${o(L)}</span></div>`:""}
            ${B?`<div class="detail-row"><span class="detail-label">Significance</span><span class="detail-value">${o(B)}</span></div>`:""}
          </div>
          <div class="step-actions">
            <a href="/app/projects/new" class="btn btn-ghost btn-sm">Edit Topic</a>
            <a href="/app/topic-shaping" class="btn btn-secondary btn-sm">Brainstorm with AI</a>
          </div>
        </section>
        <section class="card">
          <h3>Proposal Builder</h3>
          <p class="step-text">Your proposal is built from your topic details. Review and refine below.</p>
          <div class="proposal-preview">
            <h4>${o(S.title)}</h4>
            ${E?`<p><strong>Problem:</strong> ${o(E)}</p>`:""}
            ${q.length>0?`<div><strong>Objectives:</strong><ol>${q.map(t=>`<li>${o(t)}</li>`).join("")}</ol></div>`:""}
            ${L?`<p><strong>Scope:</strong> ${o(L)}</p>`:""}
            ${B?`<p><strong>Significance:</strong> ${o(B)}</p>`:""}
          </div>
          <div class="step-actions">
            <a href="${l("/app/steps/research",n)}" class="btn btn-primary">Continue to Research</a>
            <button class="btn btn-ghost" id="share-proposal-btn">Share with Instructor</button>
          </div>
        </section>`),p==="research"&&(k+=`
        <section class="card research-card">
          <div class="research-header-row">
            <h3>Deep Research Agent</h3>
            <a href="${l("/app/sources",n)}" class="btn btn-primary btn-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
              Manage Sources
            </a>
          </div>
          <p class="step-text">The Research Agent runs a multi-step pipeline: plans search queries, searches the web (including Google Scholar, ResearchGate, arXiv), fetches real content, extracts key facts and direct quotes, synthesizes a structured literature review, and auto-saves sources to your library.</p>

          <div class="research-form">
            <button class="btn btn-primary" id="run-research-btn" data-project-id="${o(n)}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
              Run Deep Research
            </button>
            <a href="${l("/app/research-sessions",n)}" class="btn btn-ghost">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5"/><path d="M12 6v6l4 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              View Sessions
            </a>
          </div>

          <div class="research-run-modal" id="research-run-modal" hidden>
            <div class="rrm-overlay" id="rrm-overlay"></div>
            <div class="rrm-content" role="dialog" aria-modal="true" aria-labelledby="rrm-title-heading">
              <div class="rrm-header">
                <h3 id="rrm-title-heading">Run Deep Research</h3>
                <button class="rrm-close" id="rrm-close" type="button" aria-label="Close">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                </button>
              </div>
              <div class="rrm-body">
                <label class="rrm-field">
                  <span class="rrm-label">Research title</span>
                  <input type="text" id="rrm-title" placeholder="e.g., Literature on Islamic Environmentalism" autocomplete="off" />
                </label>
                <label class="rrm-field">
                  <span class="rrm-label">Research query</span>
                  <textarea id="rrm-query" rows="3" placeholder="e.g., Find recent academic sources on &quot;${o(y||"your research topic")}&quot;">${o(y)}</textarea>
                </label>

                <div class="rrm-field">
                  <span class="rrm-label">Search depth</span>
                  <div class="rrm-depth-row" role="radiogroup" aria-label="Search depth">
                    <button type="button" class="rrm-depth" data-depth="quick" role="radio" aria-checked="false">
                      <span class="rrm-depth-name">Quick</span>
                      <span class="rrm-depth-meta">3 queries</span>
                    </button>
                    <button type="button" class="rrm-depth active" data-depth="standard" role="radio" aria-checked="true">
                      <span class="rrm-depth-name">Standard</span>
                      <span class="rrm-depth-meta">5 queries</span>
                    </button>
                    <button type="button" class="rrm-depth" data-depth="deep" role="radio" aria-checked="false">
                      <span class="rrm-depth-name">Deep</span>
                      <span class="rrm-depth-meta">8 queries</span>
                    </button>
                  </div>
                </div>

                <div class="rrm-field">
                  <span class="rrm-label">Source platforms</span>
                  <div class="rrm-platforms">
                    <label class="rrm-checkbox"><input type="checkbox" class="rrm-platform" value="scholar" checked /> <span>Google Scholar</span></label>
                    <label class="rrm-checkbox"><input type="checkbox" class="rrm-platform" value="researchgate" checked /> <span>ResearchGate</span></label>
                    <label class="rrm-checkbox"><input type="checkbox" class="rrm-platform" value="arxiv" checked /> <span>arXiv</span></label>
                    <label class="rrm-checkbox"><input type="checkbox" class="rrm-platform" value="pubmed" checked /> <span>PubMed</span></label>
                    <label class="rrm-checkbox"><input type="checkbox" class="rrm-platform" value="eric" checked /> <span>ERIC</span></label>
                  </div>
                </div>

                <label class="rrm-field rrm-field-row">
                  <span class="rrm-label">Max sources to fetch</span>
                  <input type="number" id="rrm-max-sources" min="1" max="30" value="10" class="rrm-number-input" />
                </label>

                <div class="rrm-toggles">
                  <label class="rrm-checkbox"><input type="checkbox" id="rrm-include-lib" checked /> <span>Include ResearchLib papers</span></label>
                  <label class="rrm-checkbox"><input type="checkbox" id="rrm-extract-facts" checked /> <span>Auto-extract facts and quotes</span></label>
                  <label class="rrm-checkbox"><input type="checkbox" id="rrm-generate-keypoints" checked /> <span>Auto-generate key points</span></label>
                </div>
              </div>
              <div class="rrm-footer">
                <button class="btn btn-ghost btn-sm" id="rrm-cancel" type="button">Cancel</button>
                <button class="btn btn-primary btn-sm" id="rrm-start" type="button">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 3l14 9-14 9V3z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
                  Start Research
                </button>
              </div>
            </div>
          </div>

          <div id="resume-banner" class="resume-banner" hidden>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 3v5h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span>Resuming session: <strong id="resume-title"></strong></span>
          </div>

          ${U("research-trace")}

          <div class="research-links">
            <a href="${l("/app/sources",n)}" class="btn btn-ghost btn-sm">Manage sources</a>
            <a href="${l("/app/research-sessions",n)}" class="btn btn-ghost btn-sm">View all sessions</a>
          </div>
        </section>
        <section class="card curator-card">
          <div class="curator-header">
            <div class="curator-header-info">
              <h3>Sources Curator</h3>
              <p class="step-text curator-tagline">Quickly populate your source library. Searches the web for academic sources and saves them directly — no content extraction, no synthesis. Fast and lightweight.</p>
            </div>
            <a href="${l("/app/sources",n)}" class="btn btn-ghost btn-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
              View Library
            </a>
          </div>

          <div class="curator-form">
            <input
              type="text"
              id="curator-query"
              class="curator-input"
              placeholder="e.g., Find academic sources on &quot;${o(y?y.slice(0,60):"your research topic")}&quot;"
              autocomplete="off"
              value="${o(y)}"
            />
            <button class="btn btn-secondary" id="curate-sources-btn" data-project-id="${o(n)}" type="button">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M21 21l-4.3-4.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              Curate Sources
            </button>
          </div>

          <div class="curator-options">
            <label class="curator-option">
              <span class="curator-option-label">Max sources</span>
              <input type="number" id="curator-max-sources" min="1" max="30" value="15" class="curator-number-input" />
            </label>
            <label class="curator-option curator-checkbox">
              <input type="checkbox" id="curator-include-lib" checked />
              <span>Include ResearchLib</span>
            </label>
          </div>

          <div id="curator-summary" class="curator-summary" hidden></div>
          ${U("curator-trace")}
        </section>`),p==="data"&&(k+=`
        <section class="card">
          <h3>Data Collection</h3>
          <p class="step-text">Import datasets, build surveys, and collect data for your research.</p>
          <div class="step-actions">
            <a href="${l("/app/data/new",n)}" class="btn btn-primary">Import Dataset</a>
            <a href="${l("/app/data/instrument",n)}" class="btn btn-secondary">Build Survey</a>
            <a href="${l("/app/data",n)}" class="btn btn-ghost">View All Data</a>
          </div>
        </section>
        <section class="card">
          <h3>Analysis</h3>
          <p class="step-text">Run statistical analyses on your datasets with AI guidance. 14 test types available including descriptive, inferential, and non-parametric tests. Chat with your data, build custom visualizations, and export results.</p>
          <div class="step-actions">
            <a href="${l("/app/data/new-session",n)}" class="btn btn-primary">Run Analysis</a>
            <a href="${l("/app/data/visualize",n)}" class="btn btn-secondary">Visualization Builder</a>
            <a href="${l("/app/data",n)}" class="btn btn-ghost">View Results</a>
          </div>
        </section>`),p==="writing"&&(k+=`
        <section class="card">
          <h3>Writing</h3>
          <p class="step-text">Draft your chapters with AI assistance, effort locks, and one-click source insertion.</p>
          <a href="${l("/app/write",n)}" class="btn btn-primary">Open Writing Editor</a>
        </section>
        <section class="card">
          <h3>Editing & Formatting</h3>
          <p class="step-text">Review grammar, style, citations, and formatting.</p>
          <div class="step-actions">
            <button class="btn btn-primary" id="run-editing-btn" data-project-id="${o(n)}">Run Editing Agent</button>
            <a href="${l("/app/review",n)}" class="btn btn-ghost">Open Review</a>
          </div>
        </section>`),p==="submission"&&(k+=`
        <section class="card">
          <h3>Submission</h3>
          <p class="step-text">Run pre-submission checks, review your project, and submit.</p>
          <div class="step-actions">
            <a href="${l("/app/review",n)}" class="btn btn-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Review
            </a>
            <a href="${l("/app/review/checklist",n)}" class="btn btn-secondary">Pre-Submission Checklist</a>
            <a href="${l("/app/review/submit",n)}" class="btn btn-secondary">Submit Project</a>
          </div>
        </section>`),j&&k&&(j.innerHTML=k);try{document.dispatchEvent(new CustomEvent("rf:step-refresh"))}catch{}const h=document.getElementById("todo-list");if(!h||h.querySelector(".todo-item"))return;let F=[];try{const t=await fetch("/api/milestones?projectId="+encodeURIComponent(n),{headers:{accept:"application/json"}});if(!t.ok)throw new Error("HTTP "+t.status);const e=await t.json();F=Array.isArray(e?.milestones)?e.milestones:[]}catch(t){console.error("[rf-hydrate]","steps: milestones fetch failed",t)}const x=F.filter(t=>!t.step_key||t.step_key===p);if(x.length===0)return;const Y=t=>{const e=String(t.status||"pending"),s=t.due_date?new Date(t.due_date):null,r=!!(s&&s<new Date),a=i=>e===i?" selected":"";return`
      <div class="todo-item status-${o(e)}" data-todo-id="${o(t.id)}">
        <button type="button" class="todo-checkbox" data-todo-id="${o(t.id)}" data-current-status="${o(e)}">
          ${e==="done"?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>':""}
          ${e==="in_progress"?'<span class="todo-spinner"></span>':""}
        </button>
        <div class="todo-content">
          <span class="todo-title${e==="done"?" done":""}" contenteditable="true" data-todo-id="${o(t.id)}" data-field="title" spellcheck="false">${o(t.title)}</span>
          ${t.description?`<span class="todo-desc">${o(t.description)}</span>`:""}
          ${s?`<span class="todo-due${r?" overdue":""}">Due: ${s.toLocaleDateString()}</span>`:""}
          <div class="todo-notes-section">
            <button type="button" class="todo-notes-toggle" data-todo-id="${o(t.id)}">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>Notes</span>
            </button>
            <div class="todo-notes-content" data-todo-id="${o(t.id)}" hidden>
              <textarea class="todo-notes-input" data-todo-id="${o(t.id)}" placeholder="Add notes..." rows="2">${o(t.description||"")}</textarea>
              <label class="todo-deadline-row">
                <span>Deadline:</span>
                <input type="date" class="todo-deadline-input" data-todo-id="${o(t.id)}" value="${s?s.toISOString().slice(0,10):""}" />
              </label>
              <button type="button" class="btn btn-primary btn-sm todo-save-notes" data-todo-id="${o(t.id)}">Save Notes</button>
            </div>
          </div>
        </div>
        <div class="todo-actions">
          <select class="todo-status-select" data-todo-id="${o(t.id)}">
            <option value="pending"${a("pending")}>Pending</option>
            <option value="in_progress"${a("in_progress")}>In Progress</option>
            <option value="done"${a("done")}>Done</option>
            <option value="blocked"${a("blocked")}>Blocked</option>
          </select>
          <button class="todo-edit-btn" data-todo-id="${o(t.id)}" aria-label="Edit">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button class="todo-delete-btn" data-todo-id="${o(t.id)}" aria-label="Delete">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </div>`};h.innerHTML=x.map(Y).join("");const J=x.filter(t=>t.status==="done").length,G=x.filter(t=>t.status!=="done").length;document.querySelector(".todo-progress-bar")||h.insertAdjacentHTML("beforebegin",'<div class="todo-progress-bar"><div class="todo-progress-fill" style="width: '+J/x.length*100+'%"></div></div>');const N=document.querySelector('.step-tab[data-tab="todos"]');if(N&&G>0&&!N.querySelector(".tab-badge")){const t=document.createElement("span");t.className="tab-badge",t.textContent=String(G),N.appendChild(t)}const z=document.querySelector(".step-progress .sp-progress-info");if(z&&!z.querySelector(".sp-milestone-count")){const t=document.createElement("span");t.className="sp-milestone-count",t.textContent=J+"/"+x.length+" milestones done",z.appendChild(t)}const g=(t,e)=>window.rf?.toast(t,e),T=()=>window.updateTodoStats?.();h.querySelectorAll(".todo-checkbox").forEach(t=>{t.addEventListener("click",async()=>{const e=t.getAttribute("data-todo-id"),r=t.getAttribute("data-current-status")==="done"?"pending":"done";try{if((await fetch("/api/milestones?id="+e,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({status:r})})).ok){g(r==="done"?"Todo completed!":"Todo reopened","success");const i=t.closest(".todo-item");if(i){i.className="todo-item status-"+r,t.setAttribute("data-current-status",r);const c=i.querySelector(".todo-checkbox");c&&(c.innerHTML=r==="done"?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>':r==="in_progress"?'<span class="todo-spinner"></span>':"");const m=i.querySelector(".todo-title");m&&(m.className="todo-title "+(r==="done"?"done":""));const v=i.querySelector(".todo-status-select");v&&(v.value=r)}T()}}catch{g("Failed to update todo","error")}})}),h.querySelectorAll(".todo-status-select").forEach(t=>{t.addEventListener("change",async()=>{const e=t.getAttribute("data-todo-id"),s=t.value;try{if((await fetch("/api/milestones?id="+e,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({status:s})})).ok){g("Status updated","success");const a=t.closest(".todo-item");if(a){a.className="todo-item status-"+s;const i=a.querySelector(".todo-checkbox");i&&(i.setAttribute("data-current-status",s),i.innerHTML=s==="done"?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>':s==="in_progress"?'<span class="todo-spinner"></span>':"");const c=a.querySelector(".todo-title");c&&(c.className="todo-title "+(s==="done"?"done":""))}T()}}catch{g("Failed to update status","error")}})});let A=null;const R=document.getElementById("delete-todo-modal");h.querySelectorAll(".todo-delete-btn").forEach(t=>{t.addEventListener("click",()=>{A=t.getAttribute("data-todo-id"),R&&(R.hidden=!1)})}),document.getElementById("delete-todo-confirm")?.addEventListener("click",async()=>{if(A)try{if((await fetch("/api/milestones?id="+A,{method:"DELETE"})).ok){g("Todo deleted","success");const e=document.querySelector('.todo-item[data-todo-id="'+A+'"]');e&&e.remove(),T(),R&&(R.hidden=!0),A=null}}catch{g("Failed to delete","error")}}),h.querySelectorAll(".todo-title[contenteditable]").forEach(t=>{let e=t.textContent||"";t.addEventListener("blur",async()=>{const s=(t.textContent||"").trim();if(s===e)return;if(!s){t.textContent=e;return}const r=t.getAttribute("data-todo-id");try{(await fetch("/api/milestones?id="+r,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({title:s})})).ok?(g("Title updated","success"),e=s):t.textContent=e}catch{t.textContent=e}}),t.addEventListener("keydown",s=>{s.key==="Enter"&&(s.preventDefault(),t.blur()),s.key==="Escape"&&(t.textContent=e,t.blur())})}),h.querySelectorAll(".todo-notes-toggle").forEach(t=>{t.addEventListener("click",()=>{const e=t.getAttribute("data-todo-id"),s=document.querySelector('.todo-notes-content[data-todo-id="'+e+'"]');s&&(s.hidden=!s.hidden)})}),h.querySelectorAll(".todo-save-notes").forEach(t=>{t.addEventListener("click",async()=>{const e=t.getAttribute("data-todo-id"),s=document.querySelector('.todo-notes-input[data-todo-id="'+e+'"]'),r=document.querySelector('.todo-deadline-input[data-todo-id="'+e+'"]'),a=s?s.value.trim():"",i=r?r.value:"",c={};a&&(c.description=a),i&&(c.dueDate=new Date(i).toISOString()),t.setAttribute("disabled","true"),t.textContent="Saving...";try{if((await fetch("/api/milestones?id="+e,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(c)})).ok){g("Notes saved","success");const v=document.querySelector('.todo-notes-content[data-todo-id="'+e+'"]');v&&(v.hidden=!0);const w=document.querySelector('.todo-item[data-todo-id="'+e+'"] .todo-desc');w&&(a?(w.textContent=a,w.style.display=""):w.style.display="none");const M=document.querySelector('.todo-item[data-todo-id="'+e+'"] .todo-due');M&&i&&(M.textContent="Due: "+new Date(i).toLocaleDateString(),M.style.display="")}}catch{g("Failed to save","error")}t.removeAttribute("disabled"),t.textContent="Save Notes"})}),h.querySelectorAll(".todo-edit-btn").forEach(t=>{t.addEventListener("click",()=>{const e=t.getAttribute("data-todo-id"),s=document.querySelector('.todo-title[data-todo-id="'+e+'"]');s&&(s.focus(),document.execCommand("selectAll",!1,null))})}),T()})();
