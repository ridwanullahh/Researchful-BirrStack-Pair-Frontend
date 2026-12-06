import"./hoisted.LiG4zCey.js";const c=window.__RF_SEAM__;c?.onStaticTier&&(async()=>{const w=await c.me();if(w)try{const s=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),d=(e,a)=>a?e+(e.includes("?")?"&":"?")+"project="+encodeURIComponent(a):e,j=[{key:"topic",label:"Topic"},{key:"research",label:"Research"},{key:"data",label:"Data"},{key:"writing",label:"Writing"},{key:"submission",label:"Submit"}],k={proposal:"topic",analysis:"data",editing:"writing"},$=e=>{const a=k[e]||e;return j.find(t=>t.key===a)?.label||a||"Topic"},n=(e,a)=>`${e} ${a}${e!==1?"s":""}`,g=w.user||{};try{document.body.dataset.userId=String(g.id||"")}catch{}const q=document.querySelector(".hd-welcome h1");q&&(q.textContent="Welcome back, "+String(g.name||"Guest").split(" ")[0]+"!");let p=[];try{const e=await c.api("/api/projects");p=Array.isArray(e?.projects)?e.projects:[]}catch(e){console.error("[rf-hydrate]","home: projects fetch failed",e?.message??e)}const H=new URLSearchParams(location.search),o=p.find(e=>e.id===H.get("project"))||p[0]||null,r=o?String(o.id||""):"";if(r){try{document.body.dataset.projectId=r}catch{}try{localStorage.setItem("rf-current-project",r)}catch{}}let f=0,m=0,C=0,x=0,A=0,h=0,u=0,y=[];const i=[];o&&(i.push(c.api("/api/sources?projectId="+encodeURIComponent(r)).then(e=>{f=(e?.sources||[]).length}).catch(e=>console.error("[rf-hydrate]","home: sources fetch failed",e?.message??e))),i.push(c.api("/api/chapters?projectId="+encodeURIComponent(r)).then(e=>{m=(e?.chapters||[]).length}).catch(e=>console.error("[rf-hydrate]","home: chapters fetch failed",e?.message??e)))),i.push(c.api("/api/lib/papers?limit=100&uploaderId="+encodeURIComponent(String(g.id||""))).then(e=>{C=(e?.papers||[]).length}).catch(e=>console.error("[rf-hydrate]","home: lib papers fetch failed",e?.message??e))),i.push(c.api("/api/lib",{method:"POST",body:{action:"list_bookmarks"}}).then(e=>{x=(e?.bookmarks||[]).length}).catch(e=>console.error("[rf-hydrate]","home: bookmarks fetch failed",e?.message??e))),i.push(c.api("/api/lounge/posts?limit=100").then(e=>{A=(e?.posts||[]).length}).catch(e=>console.error("[rf-hydrate]","home: lounge posts fetch failed",e?.message??e))),i.push(c.api("/api/notifications").then(e=>{h=Number(e?.unreadCount)||0}).catch(e=>console.error("[rf-hydrate]","home: notifications fetch failed",e?.message??e))),i.push(c.api("/api/lab/labs").then(e=>{u=(e?.labs||[]).length}).catch(e=>console.error("[rf-hydrate]","home: labs fetch failed",e?.message??e))),i.push(c.api("/api/research-sessions?all=1").then(e=>{y=Array.isArray(e?.sessions)?e.sessions:[]}).catch(e=>console.error("[rf-hydrate]","home: research sessions fetch failed",e?.message??e))),await Promise.all(i);const M=document.querySelector(".hd-welcome-text p");M&&(M.textContent=o?'Continue working on "'+String(o.title||"")+'"':"Welcome to your research hub. Start a new project or explore your apps.");const v=document.querySelector(".hd-app-card.flow");if(v){v.setAttribute("href",r?d("/app/flow",r):"/app/projects/new");const e=v.querySelector(".hd-app-info p");e&&(e.textContent=n(p.length,"project")+" · "+f+" sources · "+m+" chapters")}const _=document.querySelector(".hd-app-card.lib");if(_){const e=_.querySelector(".hd-app-info p");e&&(e.textContent=n(C,"paper")+" uploaded · "+n(x,"bookmark"))}const I=document.querySelector(".hd-app-card.lounge");if(I){const e=I.querySelector(".hd-app-info p");e&&(e.textContent=n(A,"post")+" in feed"+(h>0?" · "+h+" unread":""))}const L=document.querySelector(".hd-app-card.lab");if(L){const e=L.querySelector(".hd-app-info p");e&&(e.textContent=n(u,"lab")+" registered")}const b=document.querySelector(".hd-activity-card:nth-of-type(2)");b&&h>0&&!b.querySelector('[href="/lounge/notifications"]')&&b.insertAdjacentHTML("beforeend",'<a href="/lounge/notifications" class="hd-ac-link">'+s(n(h,"unread notification"))+"</a>");const S=document.querySelector(".hd-activity-card:nth-of-type(3)");S&&u>0&&!S.querySelector(".hd-ac-link.lab-count")&&S.insertAdjacentHTML("beforeend",'<a href="/app/lab" class="hd-ac-link lab-count">'+s(n(u,"lab"))+" active</a>");const l=document.querySelector(".hd-project-section");if(l&&o){const e=k[String(o.stage||"topic")]||String(o.stage||"topic"),a=Math.max(0,j.findIndex(t=>t.key===e));l.innerHTML=`
            <div class="hd-section-head">
              <h2>Current Project</h2>
              <a href="${s(d("/app/flow",r))}" class="hd-section-link">View in Flow</a>
            </div>
            <div class="hd-project-card">
              <div class="hd-pc-header">
                <span class="hd-pc-stage">${s($(String(o.stage||"topic")))}</span>
                <h3>${s(o.title)}</h3>
                ${o.topic?`<p class="hd-pc-topic">${s(o.topic)}</p>`:""}
              </div>
              <div class="hd-pc-progress">
                <div class="hd-progress-bar">
                  <div class="hd-progress-fill" style="width: ${(a+1)/5*100}%"></div>
                </div>
                <span class="hd-progress-text">Step ${a+1} of 5</span>
              </div>
              <div class="hd-pc-actions">
                <a href="${s(d("/app/sources",r))}" class="hd-quick-action">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" stroke="currentColor" stroke-width="1.5"/></svg>
                  <span>Sources (${f})</span>
                </a>
                <a href="${s(d("/app/write",r))}" class="hd-quick-action">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z" stroke="currentColor" stroke-width="1.5"/></svg>
                  <span>Write (${m})</span>
                </a>
                <a href="${s(d("/app/data",r))}" class="hd-quick-action">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="1.5"/></svg>
                  <span>Data</span>
                </a>
                <a href="${s(d("/app/review",r))}" class="hd-quick-action">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 11l3 3L22 4" stroke="currentColor" stroke-width="1.5"/></svg>
                  <span>Review</span>
                </a>
              </div>
            </div>`}else if(l&&p.length>0){const e=l.querySelector(".hd-empty-projects");if(e&&e.remove(),!l.querySelector(".hd-projects-grid")){const a=p.slice(0,6).map(t=>`<a href="/app?project=${s(t.id)}" class="hd-project-tile">
                <span class="hd-pt-stage">${s($(String(t.stage||"topic")))}</span>
                <h4>${s(t.title)}</h4>
                ${t.topic?`<p>${s(String(t.topic).slice(0,80))}${String(t.topic).length>80?"...":""}</p>`:""}
                <span class="hd-pt-updated">Updated ${s(t.updated_at?new Date(t.updated_at).toLocaleDateString():"")}</span>
              </a>`).join("");l.insertAdjacentHTML("beforeend",'<div class="hd-projects-grid">'+a+"</div>")}}const R=document.querySelector(".hd-activity-section");if(y.length>0&&R&&!document.querySelector(".hd-research-sessions-section")){const e=t=>t==="completed"||t==="running"?"var(--color-primary)":t==="failed"?"var(--color-danger)":"var(--color-text-tertiary)",a=y.slice(0,8).map(t=>{const T=t.updated_at?new Date(t.updated_at).toLocaleDateString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";return`<a href="/app/agents/research?session=${s(t.id)}${t.project_id?"&project="+s(t.project_id):""}" class="hd-rs-card">
              <div class="hd-rs-status-dot" style="background: ${s(e(String(t.status||"")))};"></div>
              <div class="hd-rs-info">
                <div class="hd-rs-title">${s(t.title)}</div>
                <div class="hd-rs-meta">
                  <span>${s(t.status)}</span>
                  ${Number(t.sources_saved)>0?`<span>· ${s(t.sources_saved)} sources</span>`:""}
                  ${t.project_id?"<span>· project-linked</span>":"<span>· standalone</span>"}
                </div>
              </div>
              <span class="hd-rs-time">${s(T)}</span>
            </a>`}).join("");R.insertAdjacentHTML("beforebegin",`
            <section class="hd-research-sessions-section">
              <div class="hd-section-head">
                <h2>Recent Research Sessions</h2>
                <a href="/app/agents/research" class="hd-section-link">Open Research Agent</a>
              </div>
              <div class="hd-rs-list">${a}</div>
            </section>`)}}catch(s){console.error("[rf-hydrate]",s?.message??s)}})();
