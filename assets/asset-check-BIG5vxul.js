import{b as g}from"./index-CTiYA5ht.js";import{r as u}from"./code-block-C_3oxnLY.js";import{i as f}from"./custom-select-mLCaw8r4.js";let i=1200,l="reject",s="hold",c=!1,o="auto";function m(){return{quality:{minLongEdgePx:i||null,onFail:l},...o==="on"?{brand:{}}:o==="off"?{brand:!1}:{},onNeedsAttention:s,allowOverrideRejected:c}}function h(){const t=document.getElementById("code-container");t&&(t.innerHTML="",u("#code-container",[{label:"JavaScript",lang:"javascript",code:`
uploader.config = {
  auth: { /* ... */ },
  brandCheck: {
    quality: { minLongEdgePx: ${i||"null"}, onFail: '${l}' },${o==="on"?`
    brand: {}, // always: the project's brand guidelines, an error when it has none`:o==="off"?`
    brand: false, // image quality only`:"\n    // no `brand`: the project's brand guidelines when it has any, else image quality only"}
    onNeedsAttention: '${s}',
    allowOverrideRejected: ${c},
  },
};

uploader.addEventListener('sfx-file-checked', (e) => {
  console.log(e.detail.file.name, e.detail.check.status, e.detail.check.reason);
});`}]))}const b={render(){return`
      <div class="page-header">
        <h1>Asset check</h1>
        <p>Check every local image <strong>before</strong> it uploads: image quality in the browser (gate 1), then the brand check API (gate 2). Enable it with the <code>brandCheck</code> config.</p>
      </div>

      <section class="page-section">
        <div class="config-controls">
          <div class="form-group">
            <label for="check-min-edge">Minimum long edge</label>
            <select id="check-min-edge">
              <option value="0">Default (640 px)</option>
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
              <option value="auto" selected>Auto (project's guidelines, if any)</option>
              <option value="on">On (always)</option>
              <option value="off">Off (quality only)</option>
            </select>
          </div>
        </div>
        <button class="btn-primary open-btn-spacing" id="open-btn">Open uploader</button>
      </section>

      <section class="page-section">
        <h2>How to try it</h2>
        <ol class="doc-list">
          <li>Add a few <strong>local images</strong>: a sharp large one, a small one (under the minimum long edge) and a blurry one.</li>
          <li>Under its name, each tile shows <em>Brand: checking…</em>, then <em>Brand: met</em>, <em>Brand: needs review</em> or <em>Brand: not met</em>. Hover the line to see why.</li>
          <li>The bar above the files counts the states, filters the grid, and holds <strong>Approve all</strong> and <strong>Remove not met</strong>. Tick a few tiles to approve or remove just those.</li>
          <li>Click a flagged tile's thumbnail to open its panel: the <strong>Brand check</strong> tab shows what was measured, with <strong>Approve</strong> and <strong>Remove</strong>. The tile's <strong>⋯</strong> menu has <strong>Approve</strong> too.</li>
          <li>The Upload button stays disabled while a file is being checked or needs attention.</li>
        </ol>
        <p class="doc-note"><strong>Brand gate:</strong> the uploader reads the project's brand guidelines from its public settings and calls the brand check API with the security template key (the project must be open to plugins in Assets Hub, and the key needs <code>FILE_UPLOAD</code>). Each imagery style is tried with a quick check and the best fit kept, as Assets Hub's Brand check tab does.</p>
        <p class="doc-note">Results are logged to the console from <code>sfx-file-checked</code>.</p>
      </section>

      <section class="page-section">
        <h2>Code</h2>
        <div id="code-container"></div>
      </section>
    `},init(t){i=1200,l="reject",s="hold",c=!1,o="auto",h();const p=f(),n=(e,d)=>{document.getElementById(e).addEventListener("change",a=>{d(a.target.value),h()})};n("check-min-edge",e=>{i=Number(e)}),n("check-on-fail",e=>{l=e}),n("check-on-attention",e=>{s=e}),n("check-override",e=>{c=e==="true"}),n("check-brand",e=>{o=e});const r=e=>{const{file:d,check:a}=e.detail;console.log("[sfx-file-checked]",d.name,a.status,a.reason,a)};t.addEventListener("sfx-file-checked",r),document.getElementById("open-btn").addEventListener("click",()=>{t.config=g({brandCheck:m()}),t.open()}),b.destroy=()=>{p(),t.removeEventListener("sfx-file-checked",r)}}};export{b as default};
