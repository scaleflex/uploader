import{b as g}from"./index-NKl1_ecn.js";import{r as f}from"./code-block-C_3oxnLY.js";import{i as m}from"./custom-select-mLCaw8r4.js";const b={contractVersion:1,strength:"balanced",source:"seeded",palette:[],imagery:{lighting:"Soft, natural light",restrictions:"No text overlays"}};let r=1200,s="reject",c="hold",d=!1,h=!1;const u=o=>{var n;return((n=document.getElementById(o))==null?void 0:n.value.trim())??""};function k(o){if(o.startsWith("{"))return JSON.parse(o);const n=o.split(/\r?\n/).map(a=>a.trim()).filter(Boolean),e={};for(let a=0;a<n.length;a+=1){const t=/^([\w-]+):\s*(.+)$/.exec(n[a]);if(t)e[t[1]]=t[2];else if(/^[\w-]+$/.test(n[a])&&a+1<n.length)e[n[a]]=n[a+1],a+=1;else throw new Error(`Cannot read the header line "${n[a].slice(0,40)}"`)}return e}function v(){const o=u("check-brand-request"),n=u("check-brand-headers"),e=o?JSON.parse(o):null;return{profile:(e==null?void 0:e.brandProfile)??(e==null?void 0:e.profile)??b,...Array.isArray(e==null?void 0:e.quickRuleIds)&&{quickRuleIds:e.quickRuleIds},...typeof(e==null?void 0:e.ruleCheckVersion)=="number"&&{ruleCheckVersion:e.ruleCheckVersion},...n&&{headers:k(n)},detailed:"onDemand"}}function y(){return{quality:{minLongEdgePx:r||null,onFail:s},...h?{brand:v()}:{},onNeedsAttention:c,allowOverrideRejected:d}}function p(){const o=document.getElementById("code-container");o&&(o.innerHTML="",f("#code-container",[{label:"JavaScript",lang:"javascript",code:`
uploader.config = {
  auth: { /* ... */ },
  brandCheck: {
    quality: { minLongEdgePx: ${r||"null"}, onFail: '${s}' },${h?`
    brand: { profile: brandProfile, detailed: 'onDemand' },`:""}
    onNeedsAttention: '${c}',
    allowOverrideRejected: ${d},
  },
};

uploader.addEventListener('sfx-file-checked', (e) => {
  console.log(e.detail.file.name, e.detail.check.status, e.detail.check.reason);
});`}]))}const w={render(){return`
      <div class="page-header">
        <h1>Asset check</h1>
        <p>Check every local image <strong>before</strong> it uploads: image quality in the browser (gate 1), then the brand check API (gate 2). Enable it with the <code>brandCheck</code> config.</p>
      </div>

      <section class="page-section">
        <div class="config-controls">
          <div class="form-group">
            <label for="check-min-edge">Minimum long edge</label>
            <select id="check-min-edge">
              <option value="0">No size rule</option>
              <option value="1200" selected>1200 px</option>
              <option value="2048">2048 px</option>
              <option value="4000">4000 px</option>
            </select>
          </div>
          <div class="form-group">
            <label for="check-on-fail">Failed quality</label>
            <select id="check-on-fail">
              <option value="reject" selected>Reject</option>
              <option value="attention">Needs attention</option>
            </select>
          </div>
          <div class="form-group">
            <label for="check-on-attention">Needs attention</label>
            <select id="check-on-attention">
              <option value="hold" selected>Hold the upload</option>
              <option value="upload">Upload, flagged</option>
            </select>
          </div>
          <div class="form-group">
            <label for="check-override">Override rejected</label>
            <select id="check-override">
              <option value="false" selected>Not allowed</option>
              <option value="true">Allowed</option>
            </select>
          </div>
          <div class="form-group">
            <label for="check-brand">Brand gate</label>
            <select id="check-brand">
              <option value="false" selected>Off (quality only)</option>
              <option value="true">On (sample profile)</option>
            </select>
          </div>
        </div>
        <div class="form-group" style="margin-top: 16px">
          <label for="check-brand-request">Brand gate: request body from Assets Hub (JSON, optional)</label>
          <textarea id="check-brand-request" rows="4" style="width: 100%; font-family: monospace; font-size: 12px" placeholder='{ "brandProfile": { ... }, "quickRuleIds": ["lighting_1"], "ruleCheckVersion": 3 }'></textarea>
        </div>
        <div class="form-group" style="margin-top: 12px">
          <label for="check-brand-headers">Brand gate: auth headers of that request (as copied from DevTools, or JSON; optional)</label>
          <textarea id="check-brand-headers" rows="3" style="width: 100%; font-family: monospace; font-size: 12px" placeholder='x-session-token&#10;…&#10;x-project-token&#10;…'></textarea>
        </div>
        <p class="doc-note" id="check-brand-error" style="color: #b91c1c" hidden></p>
        <button class="btn-primary open-btn-spacing" id="open-btn">Open uploader</button>
      </section>

      <section class="page-section">
        <h2>How to try it</h2>
        <ol class="doc-list">
          <li>Add a few <strong>local images</strong>: a sharp large one, a small one (under the minimum long edge) and a blurry one.</li>
          <li>Each tile shows <em>Checking…</em>, then <em>Quality checked</em>, <em>Needs attention</em>, or a rejection reason.</li>
          <li>The bar above the files counts the states, filters the grid, and holds <strong>Approve all</strong> and <strong>Remove rejected</strong>.</li>
          <li>Open <strong>Details</strong> on a flagged tile: the <strong>Quality check</strong> tab shows what was measured, with <strong>Approve</strong> and <strong>Remove</strong>.</li>
          <li>The Upload button stays disabled while a file is being checked or needs attention.</li>
        </ol>
        <p class="doc-note"><strong>Brand gate:</strong> with the two fields empty, the sample profile is used. It has no quick rules, so no request is sent and every image that passes gate 1 needs attention with "The brand check could not decide"; <strong>Detailed check</strong> in a file's panel then sends the one request. For real results, open Assets Hub, run a brand check there, and copy from the Network tab the JSON body of <code>POST /ai/images/judge/quick</code> and its auth headers into the fields above. The fields are not saved.</p>
        <p class="doc-note">Results are logged to the console from <code>sfx-file-checked</code>.</p>
      </section>

      <section class="page-section">
        <h2>Code</h2>
        <div id="code-container"></div>
      </section>
    `},init(o){r=1200,s="reject",c="hold",d=!1,h=!1,p();const n=m(),e=(t,l)=>{document.getElementById(t).addEventListener("change",i=>{l(i.target.value),p()})};e("check-min-edge",t=>{r=Number(t)}),e("check-on-fail",t=>{s=t}),e("check-on-attention",t=>{c=t}),e("check-override",t=>{d=t==="true"}),e("check-brand",t=>{h=t==="true"});const a=t=>{const{file:l,check:i}=t.detail;console.log("[sfx-file-checked]",l.name,i.status,i.reason,i)};o.addEventListener("sfx-file-checked",a),document.getElementById("open-btn").addEventListener("click",()=>{const t=document.getElementById("check-brand-error");t.hidden=!0;try{o.config=g({brandCheck:y()})}catch(l){t.textContent=`The brand gate fields could not be read: ${l.message}`,t.hidden=!1;return}o.open()}),w.destroy=()=>{n(),o.removeEventListener("sfx-file-checked",a)}}};export{w as default};
