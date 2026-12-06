const o=window.__RF_SEAM__;o?.onStaticTier&&(async()=>{const w=await o.me();if(w)try{const r=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),u=e=>e>=1e6?(e/1e6).toFixed(1).replace(/\.0$/,"")+"M":e>=1e3?(e/1e3).toFixed(1).replace(/\.0$/,"")+"k":String(e),M=e=>{const a=String(e.title||"P").split("").reduce((i,s)=>i+s.charCodeAt(0),0),t=28+a%12,n=18+(a>>3)%10;return`linear-gradient(135deg, hsl(140, 60%, ${t}%) 0%, hsl(150, 65%, ${n}%) 100%)`},x=e=>{const a=String(e||"T").split("").reduce((i,s)=>i+s.charCodeAt(0),0),t=30+a%12,n=20+(a>>3)%10;return`linear-gradient(135deg, hsl(140, 60%, ${t}%) 0%, hsl(155, 65%, ${n}%) 100%)`},A=(e,a)=>{try{return typeof e=="string"?JSON.parse(e||JSON.stringify(a)):e??a}catch{return a}},N=e=>Number(e.read_count??e.view_count??0)||0,O=Array.from(document.querySelectorAll(".lib-section")),g=e=>O.find(a=>(a.querySelector(".lib-section-head h2")?.textContent||"").trim()===e),h=(e,a,t)=>`
          <a href="/app/lib/papers/${r(e.id)}" class="paper-card">
            <div class="paper-cover" style="background: ${M(e)};">
              ${e.cover_image_url?`<img src="${r(e.cover_image_url)}" alt="${r(e.title)}" />`:`<span class="paper-cover-letter">${r(String(e.title||"P")[0])}</span>`}
              <span class="paper-cover-badge">${r(a)}</span>
            </div>
            <div class="paper-info">
              <h3>${r(e.title)}</h3>
              <p class="paper-authors">${r(A(e.authors_json??e.authors,[]).slice(0,2).map(n=>n.name).join(", "))}${A(e.authors_json??e.authors,[]).length>2?" et al.":""}</p>
              <div class="paper-meta">
                <span class="paper-year">${r(e.year||"—")}</span>
                <span class="paper-dot">&middot;</span>
                <span>${r(t)}</span>
              </div>
            </div>
          </a>`;let p=[],T=[],k=[],d=[],C=0;try{const e=await o.api("/api/lib/papers?limit=6&sort=trending");p=Array.isArray(e?.papers)?e.papers:[],C=Number(e?.total)||p.length}catch(e){console.error("[rf-hydrate]","lib: trending fetch failed",e?.message??e)}try{const e=await o.api("/api/lib/papers?limit=6&sort=cited");T=Array.isArray(e?.papers)?e.papers:[]}catch(e){console.error("[rf-hydrate]","lib: most-cited fetch failed",e?.message??e)}try{const e=await o.api("/api/lib/papers?limit=12&sort=newest");k=Array.isArray(e?.papers)?e.papers:[]}catch(e){console.error("[rf-hydrate]","lib: recent fetch failed",e?.message??e)}let q=0,j=0;try{const e=await o.api("/api/lib/papers?limit=100&sort=newest"),a=Array.isArray(e?.papers)?e.papers:[];q=new Set(a.map(t=>t.uploader_id).filter(Boolean)).size,j=a.reduce((t,n)=>t+(Number(n.citation_count)||0),0)}catch(e){console.error("[rf-hydrate]","lib: stats sample fetch failed",e?.message??e)}const c=document.querySelectorAll(".lib-hero-stats .lib-stat-value");c[0]&&(c[0].textContent=u(C)),c[1]&&(c[1].textContent=u(q)),c[2]&&(c[2].textContent=u(j));const f=(e,a)=>{const t=document.querySelector(`.lib-tab-panel[data-panel="${e}"] .lib-paper-grid`);t&&!t.querySelector(".paper-card")&&(t.innerHTML=a)};f("trending",p.map(e=>h(e,"Trending",`${N(e)} reads · ${Number(e.citation_count)||0} cites`)).join("")),f("cited",T.map(e=>h(e,`${Number(e.citation_count)||0} cites`,`${Number(e.citation_count)||0} cites`)).join("")),f("recent",k.map(e=>h(e,"New",`${N(e)} reads`)).join(""));try{const e=await o.api("/api/lib/papers?limit=1&sort=newest&uploaderId="+encodeURIComponent(String(w.user?.id||"")));if((Array.isArray(e?.papers)?e.papers:[]).length>0){const t=await o.api("/api/lib",{method:"POST",body:{action:"get_recommendations"}});d=(Array.isArray(t?.papers)?t.papers:[]).slice(0,6)}else d=p.slice(0,6)}catch(e){console.error("[rf-hydrate]","lib: recommendations fetch failed",e?.message??e),d=p.slice(0,6)}const P=document.querySelector('.lib-tab-panel[data-panel="recommended"] .lib-paper-grid');P&&(d.length===0||(P.innerHTML=d.map(e=>h(e,"For you",`${Number(e.citation_count)||0} cites`)).join("")));let b=[];try{const e=await o.api("/api/lib",{method:"POST",body:{action:"list_topics"}});b=Array.isArray(e?.topics)?e.topics:[]}catch(e){console.error("[rf-hydrate]","lib: topics fetch failed",e?.message??e)}const $=g("Browse by Topic");if($&&b.length>0){const e=$.querySelector(".lib-empty");if(e&&!$.querySelector(".lib-topic-grid")){const a=b.slice(0,8).map(t=>`
              <a href="/app/lib/topics/${encodeURIComponent(String(t.name||""))}" class="lib-topic-card">
                <div class="ltc-letter" style="background: ${x(String(t.name||""))};">${r(String(t.name||"T")[0])}</div>
                <div class="ltc-info">
                  <h3>${r(t.name)}</h3>
                  <span class="ltc-count">${Number(t.paper_count)||0} paper${(Number(t.paper_count)||0)!==1?"s":""}</span>
                  ${t.description?`<p class="ltc-desc">${r(t.description)}</p>`:""}
                </div>
                <svg class="ltc-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </a>`).join("");e.outerHTML=`<div class="lib-topic-grid">${a}</div>`}}let m=[];try{const e=await o.api("/api/lib",{method:"POST",body:{action:"list_collections"}});m=(Array.isArray(e?.collections)?e.collections:[]).slice(0,6);for(const a of m)try{const t=await o.api("/api/lib",{method:"POST",body:{action:"list_collection_papers",collectionId:String(a.id||"")}});a.paper_count=(Array.isArray(t?.papers)?t.papers:[]).length}catch{a.paper_count=0}}catch(e){console.error("[rf-hydrate]","lib: collections fetch failed",e?.message??e)}const v=g("Featured Collections");if(v&&m.length>0){const e=v.querySelector(".lib-empty");if(e&&!v.querySelector(".lib-collection-grid")){const a=m.map(t=>`
              <a href="/app/lib/collections/${r(t.id)}" class="lib-collection-card">
                <div class="lib-collection-cover">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </div>
                <div class="lib-collection-body">
                  <h3>${r(t.title||t.name)}</h3>
                  ${t.description?`<p class="lib-collection-desc">${r(t.description)}</p>`:""}
                  <div class="lib-collection-meta">
                    <span>${Number(t.paper_count)||0} paper${(Number(t.paper_count)||0)!==1?"s":""}</span>
                    <span class="paper-dot">&middot;</span>
                    <span>by You</span>
                  </div>
                </div>
              </a>`).join("");e.outerHTML=`<div class="lib-collection-grid">${a}</div>`}}let _=[];try{const e=await o.api("/api/lib/papers?limit=100&sort=newest"),a=Array.isArray(e?.papers)?e.papers:[],t=new Map;for(const i of a){const s=String(i.uploader_id||"");if(!s)continue;const l=t.get(s)||{papers:0,citations:0};l.papers+=1,l.citations+=Number(i.citation_count)||0,t.set(s,l)}const n=Array.from(t.entries()).map(([i,s])=>({userId:i,...s})).sort((i,s)=>s.citations-i.citations||s.papers-i.papers).slice(0,6);for(const i of n){let s="Unknown Researcher",l="",I="";try{const y=(await o.api("/api/lib",{method:"POST",body:{action:"get_author",userId:i.userId}}))?.author||null;s=y?.display_name||y?.name||s,l=y?.affiliation||"",I=y?.id||""}catch{}_.push({userId:i.userId,authorId:I,display_name:s,affiliation:l,avatar_url:"",papers:i.papers,citations:i.citations})}}catch(e){console.error("[rf-hydrate]","lib: top authors fetch failed",e?.message??e)}const S=g("Top Authors");if(S&&_.length>0){const e=S.querySelector(".lib-empty");if(e&&!S.querySelector(".lib-author-grid")){const a=_.map((t,n)=>`
              <a href="${t.authorId?"/app/lib/profile/"+r(t.authorId):"/app/lib/dashboard"}" class="lib-author-card">
                <span class="la-rank" aria-hidden="true">${n+1}</span>
                <div class="la-avatar">
                  ${t.avatar_url?`<img src="${r(t.avatar_url)}" alt="${r(t.display_name)}" />`:`<span>${r(String(t.display_name||"?")[0])}</span>`}
                </div>
                <div class="la-info">
                  <strong>${r(t.display_name)}</strong>
                  ${t.affiliation?`<span class="la-affiliation">${r(t.affiliation)}</span>`:""}
                  <div class="la-stats">
                    <span>${t.papers} paper${t.papers!==1?"s":""}</span>
                    <span class="paper-dot">&middot;</span>
                    <span>${r(u(Number(t.citations)||0))} citations</span>
                  </div>
                </div>
              </a>`).join("");e.outerHTML=`<div class="lib-author-grid">${a}</div>`}}}catch(r){console.error("[rf-hydrate]",r?.message??r)}})();
