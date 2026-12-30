import{h as t,c as e,d as o}from"./doc-utils-XkOyWBCy.js";const a={render(){return`
      <div class="doc-content">
        <h1>Configuration</h1>
        <p class="doc-lead">All configuration is passed via the <code>config</code> property on the <code>&lt;sfx-uploader&gt;</code> element.</p>

        <h2>Authentication</h2>
        <p>The uploader supports two authentication modes:</p>

        <h3>Security template (external / public apps)</h3>
        <p>Use for client-side integrations. The uploader exchanges the security template ID for a SASS key on init.</p>
        ${e("typescript",`{
  auth: {
    mode: 'security-template',
    container: string,            // Scaleflex container name
    securityTemplateId: string,   // Exchanged for a SASS key via API
  }
}`)}

        <h3>SASS key (internal / Scaleflex apps)</h3>
        <p>Use when you already have a SASS key (e.g. from your backend).</p>
        ${e("typescript",`{
  auth: {
    mode: 'sass-key',
    container: string,
    sassKey: string,
  }
}`)}

        <h2>Config options</h2>

        <h3>Required</h3>
        <table class="config-table">
          <thead><tr><th>Property</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
          <tbody>
            <tr><td><code>auth</code></td><td><code>AuthConfig</code></td><td><strong>required</strong></td><td>Authentication credentials (see above)</td></tr>
          </tbody>
        </table>

        <h3>Display</h3>
        <table class="config-table">
          <thead><tr><th>Property</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
          <tbody>
            <tr><td><code>header</code></td><td><code>boolean | 'close' | 'back'</code></td><td><code>'close'</code> (modal) / <code>true</code> (inline)</td><td>Controls the standard header bar. <code>'close'</code> shows an X button, <code>'back'</code> a back arrow, <code>true</code> shows header with no button, <code>false</code> hides the header entirely.</td></tr>
            <tr><td><code>inlineHeader</code></td><td><code>InlineHeaderConfig</code></td><td><code>undefined</code></td><td>Branded header for inline mode with <code>accent</code>, <code>title</code>, and <code>description</code> fields. When set, replaces the standard header. See <a href="#/examples/inline">Inline example</a>.</td></tr>
            <tr><td><code>mode</code></td><td><code>'modal' | 'inline'</code></td><td><code>'modal'</code></td><td>Display mode</td></tr>
            <tr><td><code>sourcesLayout</code></td><td><code>'pills' | 'cards'</code></td><td><code>'pills'</code></td><td>Layout for the import-from sources section. <code>'pills'</code> shows compact horizontal buttons; <code>'cards'</code> shows a grid of square cards with large icons.</td></tr>
            <tr><td><code>locale</code></td><td><code>string</code></td><td><code>navigator.language</code></td><td>BCP 47 locale tag for the UI language (e.g. <code>'fr'</code>, <code>'de'</code>, <code>'en-US'</code>). Translations are loaded lazily from the Wordplex CDN; falls back to English for any untranslated keys.</td></tr>
          </tbody>
        </table>

        <h3>Upload behavior</h3>
        <table class="config-table">
          <thead><tr><th>Property</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
          <tbody>
            <tr><td><code>autoProceed</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Start uploading immediately after files are added</td></tr>
            <tr><td><code>concurrency</code></td><td><code>number</code></td><td><code>3</code></td><td>Maximum concurrent uploads</td></tr>
            <tr><td><code>showFillMetadata</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Show "Fill Metadata" button in the actions bar</td></tr>
            <tr><td><code>showLocateButton</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Show "Locate" button on completed files — both on the review-screen tiles and as an icon in the floating panel's per-file rows. Fires <code>sfx-file-locate</code> event (detail <code>{ file, url }</code>) and <code>onFileLocate(file, url)</code> callback, then navigates the current tab to the resolved Locate URL (see <code>adminUrl</code> / <code>getLocateUrl</code>). Suppress the navigation by calling <code>event.preventDefault()</code> on <code>sfx-file-locate</code> or returning <code>false</code> from <code>onFileLocate</code> — then route <code>url</code> via your SPA router to avoid the full-page reload.</td></tr>
            <tr><td><code>showCopyCdnButton</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Show "Copy CDN" button on completed file tiles in the review screen. Copies the CDN URL to clipboard and fires <code>sfx-file-copy-cdn</code> event.</td></tr>
            <tr><td><code>targetFolder</code></td><td><code>string</code></td><td><code>'/'</code></td><td>Destination folder path in Scaleflex</td></tr>
            <tr><td><code>showTargetFolder</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Name the destination in the header: "Upload to Inbox" instead of "Upload Files".</td></tr>
            <tr><td><code>allowFolderUpload</code></td><td><code>boolean</code></td><td><code>true</code></td><td>Whether users may upload whole folders. Set to <code>false</code> to hide the "or upload a folder" affordance in every view and reject folders dragged, dropped or pasted onto the drop zone (a brief "folder upload is disabled" hint is shown; loose files dropped alongside a folder still upload). Independent of <code>preserveFolderStructure</code>. See <a href="#/examples/target-folder">Target folder example</a>.</td></tr>
            <tr><td><code>preserveFolderStructure</code></td><td><code>boolean</code></td><td><code>true</code></td><td>When an allowed folder is dropped or picked, recreate its nested layout under <code>targetFolder</code> — e.g. <code>photos/2026/jan/x.png</code> uploads to <code>&lt;targetFolder&gt;/photos/2026/jan</code>. Set to <code>false</code> to flatten everything into <code>targetFolder</code>. Only affects destination paths; a folder's files are ingested either way. See <a href="#/examples/target-folder">Target folder example</a>.</td></tr>
            <tr><td><code>forceName</code></td><td><code>string | (() =&gt; string)</code></td><td><code>undefined</code></td><td>Force every uploaded file to be saved under this exact name in <code>targetFolder</code>, overwriting any existing file with the same name. Translates to <code>&amp;opt_force_name=…</code> on the upload request and works across every source (local file, URL import, Google Drive, Unsplash, …). Setting this implicitly clamps <code>restrictions.maxNumberOfFiles</code> to <code>1</code>, disables the multi-select on the file picker, and bypasses tus regardless of file size. Also locks file renaming in the pre-upload list (see <code>allowFileRename</code>). Use for single-asset slots like watermarks, default images, or folder icons.</td></tr>
            <tr><td><code>allowFileRename</code></td><td><code>boolean</code></td><td><code>true</code></td><td>Allow users to edit file names in the pre-upload list. Set to <code>false</code> when the stored name must not change — e.g. uploading a new version of an existing asset, where the name decides which asset gets versioned. Treated as <code>false</code> whenever <code>forceName</code> is set, since the server overrides the name anyway.</td></tr>
            <tr><td><code>getUploadParams</code></td><td><code>(file) =&gt; Record&lt;string, string&gt; | undefined</code></td><td><code>undefined</code></td><td>Append arbitrary query parameters (typically Filerobot <code>opt_*</code> flags) to every upload request. Called per file just before its request is sent and merged into the URL of whichever upload path runs (XHR / URL / tus / Companion). Returning a non-empty object also forces the XHR path. Wins on key collision against <code>forceName</code>.</td></tr>
            <tr><td><code>tusConfig</code></td><td><code>TusConfig | boolean</code></td><td><code>undefined</code></td><td>Enable resumable uploads via the tus protocol for large files. Pass <code>true</code> for defaults (10 MB threshold, 5 MB chunks) or a <code>TusConfig</code> object. See <a href="#/examples/resumable-upload">Resumable upload example</a>.</td></tr>
            <tr><td><code>similarityCheck</code></td><td><code>{ enabled: boolean; confidence?: 'low' | 'mid' | 'high' }</code></td><td><code>undefined</code></td><td>Let users check images against visually similar assets in the library before uploading, to avoid duplicates. Hidden unless <code>enabled</code>. <code>confidence</code> maps to the similarity threshold (low 0.60 / mid 0.75 / high 0.85). See <a href="#/examples/similar-check">Similar asset check example</a>.</td></tr>
            <tr><td><code>brandCheck</code></td><td><code>BrandCheckConfig</code></td><td><code>undefined</code></td><td>Check every local image before it uploads: image quality in the browser, then the brand check API. Files end up rejected, needing attention, or checked. See <a href="#/docs/configuration">Asset check</a> below.</td></tr>
            <tr><td><code>uploadSettings</code></td><td><code>{ defaults?: {…} }</code></td><td><code>undefined</code> (panel always shown)</td><td>The settings panel (gear icon, image resize / video transcode / resumable uploads) is <strong>always available</strong> once files are added — no flag needed. This optional config only seeds the panel's starting values via <code>defaults</code>. See <a href="#/examples/upload-settings">Upload settings example</a>.</td></tr>
          </tbody>
        </table>

        <h3>Lifecycle</h3>
        <table class="config-table">
          <thead><tr><th>Property</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
          <tbody>
            <tr><td><code>clearOnClose</code></td><td><code>boolean</code></td><td><code>true</code></td><td>Whether closing the modal clears all files. Set to <code>false</code> to preserve files across open/close cycles.</td></tr>
            <tr><td><code>clearOnComplete</code></td><td><code>boolean</code></td><td><code>true</code></td><td>Whether the "Done" action clears all files. In modal mode this also closes the uploader. Set to <code>false</code> to keep files after completion.</td></tr>
            <tr><td><code>closeOnComplete</code></td><td><code>boolean | number | { delay?: number; onlyWhenMinimized?: boolean }</code></td><td><code>{ delay: 5000, onlyWhenMinimized: true }</code></td><td>Automatically close the uploader after a batch in which <strong>every</strong> file succeeded (any failed, errored, rejected or cancelled file, or one that was already in the library, keeps it open). By default only the minimized floating card closes, after 5 s. <code>true</code> or a number (ms) also closes the full modal. The countdown pauses while the pointer is over the card. <code>false</code> disables it.</td></tr>
            <tr><td><code>minimizeOnUpload</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Show a "Minimize & continue in background" button during uploads. When clicked, the modal collapses to a floating progress pill so the user can keep working.</td></tr>
            <tr><td><code>lastUploadReview</code></td><td><code>boolean | string</code></td><td><code>false</code></td><td>Enable the last-upload review feature. <code>true</code> auto-scopes the storage key by <code>container</code> + <code>airboxPuid</code>. Pass a string for an explicit ID when multiple uploaders share the same airbox. See <a href="#/examples/last-upload-review">Last upload review example</a>.</td></tr>
            <tr><td><code>rejectedFileAutoRemoveDelay</code></td><td><code>number | false</code></td><td><code>false</code></td><td>Auto-remove rejected files after this delay in milliseconds. Set to a number (e.g. <code>4000</code>) to enable auto-removal.</td></tr>
          </tbody>
        </table>

        <h3>Advanced</h3>
        <table class="config-table">
          <thead><tr><th>Property</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
          <tbody>
            <tr><td><code>callbacks</code></td><td><code>UploaderCallbacks</code></td><td><code>undefined</code></td><td>Lifecycle callbacks (see <a href="#/docs/api">API</a>)</td></tr>
            <tr><td><code>connectors</code></td><td><code>ConnectorConfig</code></td><td><code>undefined</code></td><td>Cloud provider configuration (see below)</td></tr>
            <tr><td><code>restrictions</code></td><td><code>UploadRestrictions</code></td><td><code>undefined</code></td><td>File validation rules (see below)</td></tr>
            <tr><td><code>getLocateUrl</code></td><td><code>(file) =&gt; string | null | undefined</code></td><td><code>undefined</code></td><td>Host-supplied builder for the "Locate" button URL. Receives the completed <code>UploadFile</code> and should return a URL. Return <code>null</code> / <code>undefined</code> to fall back to the <code>adminUrl</code>-based default. Pairs with <code>showLocateButton: true</code>.</td></tr>
            <tr><td><code>adminUrl</code></td><td><code>string</code></td><td><code>window.location.origin</code></td><td>Base URL of the Filerobot admin / DAM app — used to build the default Locate target when <code>getLocateUrl</code> is not provided. The uploader navigates to <code>\${adminUrl}/library?lf=&lt;base64(uuid)&gt;</code>, the same deep-link the admin uses internally to scroll to and select a file. Defaults to <code>window.location.origin</code> (correct when embedded inside the admin); set explicitly for cross-origin embeds or custom domains.</td></tr>
            <tr><td><code>transformRemoteThumbnail</code></td><td><code>(url, ctx) =&gt; string</code></td><td><code>undefined</code></td><td>Rewrite thumbnail URLs before they render. Covers third-party previews (URL imports + connector listings, typically proxied for CSP compliance) and the post-upload preview swap (<code>ctx.source === 'cdn-complete'</code>), where <code>ctx.urls</code> carries the full <code>response.file.url</code> map so the host can return a different variant — e.g. <code>ctx.urls.permalink</code> when the <code>cdn</code> URL is cached stale ("new version" uploads). See <a href="#csp-aware-deployments">CSP-aware deployments</a>.</td></tr>
          </tbody>
        </table>

        <h2>Display modes</h2>
        <p>The uploader supports two display modes (<code>mode</code>) and a configurable header (<code>header</code>).</p>

        <h3>Modal (default)</h3>
        <p>Opens as a centered overlay with a backdrop. The header shows a close (X) button by default. On phone-sized viewports it goes edge-to-edge instead of centered.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  mode: 'modal',           // default
  // header: 'close' // default for modal
};
uploader.open();`)}
        <p>While the modal is open the host page's scroll is frozen (the uploader sets <code>position: fixed</code> on <code>&lt;body&gt;</code> at the current offset and restores both the styles and the scroll position on close). Without it a touch scroll that starts on the modal drags the page underneath, which on iOS visibly slides the page out from behind a full-screen modal. Inline mode never touches the page scroll.</p>

        <h3>Inline</h3>
        <p>Embeds directly into the page. The standard header is shown with no button by default.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  mode: 'inline',
  // header: true // default — header visible, no button
};`)}

        <h3>Inline with branded header</h3>
        <p>Use <code>inlineHeader</code> for a custom branded header with accent, title, and description — ideal for full-page embedded views. When set, it replaces the standard header.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  mode: 'inline',
  inlineHeader: {
    accent: 'Airbox',
    title: 'Q1 Marketing Assets',
    description: 'Upload banners, logos and brand visuals',
  },
};`)}

        <h3>Back button (wizard / step flows)</h3>
        <p>Use <code>header: 'back'</code> to show a back arrow instead of a close icon — ideal for multi-step wizard flows where the uploader is one step in a larger process.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  header: 'back', // works in both modal and inline
};
uploader.open();`)}

        <h3>No header</h3>
        <p>Set <code>header: false</code> to hide the standard header entirely — useful when the parent app provides its own chrome.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  mode: 'inline',
  header: false,
};`)}

        <h2>Sources layout</h2>
        <p>Choose how import sources are displayed in the drop zone. The default <code>'pills'</code> layout shows compact horizontal buttons. The <code>'cards'</code> layout displays a grid of square cards with large icons — ideal for wider layouts where visual clarity is preferred.</p>

        <h3>Pills (default)</h3>
        <p>Sources appear as small inline pills in a single row. Overflow sources are hidden behind a "More" dropdown.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  // sourcesLayout: 'pills' // default
};`)}

        <h3>Cards</h3>
        <p>Sources appear as a grid of square cards with centered icons and labels. The cards are responsive — 5 visible on desktop, 3 on tablet, 2 on mobile — with overflow in a "More" card.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  sourcesLayout: 'cards',
};`)}

        <h2>Internationalisation</h2>
        <p>The uploader ships with English strings baked in as fallbacks. To render the UI in a different language, pass a <a href="https://www.rfc-editor.org/rfc/rfc5646" target="_blank" rel="noopener">BCP 47</a> locale tag via <code>locale</code>. Translations are loaded lazily from the Wordplex CDN on first use; if a key is not yet translated the English default is shown.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  locale: 'fr', // 'fr', 'de', 'en-US', etc. — defaults to navigator.language
};`)}
        <p>To debug missing translations locally, set the flag in <code>localStorage</code> and reload — untranslated keys are logged to the console:</p>
        ${e("javascript","localStorage.setItem('sfxUploaderTranslationsMissingKeysEnabled', 'true');")}

        <h2>Behavior options</h2>
        <p>Control how the uploader handles files on close, completion, and rejection.</p>

        <h3>Preserve files on close</h3>
        <p>By default, closing the modal clears all files. Set <code>clearOnClose: false</code> to preserve files across open/close cycles — useful when the uploader is part of a multi-step flow.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  mode: 'modal',
  clearOnClose: false, // files persist when the modal is closed
};`)}

        <h3>Keep files after completion</h3>
        <p>By default, the "Done" action clears all files and resets the uploader. Set <code>clearOnComplete: false</code> to keep files after completion — useful when you want to display the result or allow further actions.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  clearOnComplete: false, // files remain after "Done" is clicked
};`)}

        <h3>Auto-close on complete</h3>
        <p>When every file in a batch uploads successfully, the uploader closes on its own. By default (<code>{ delay: 5000, onlyWhenMinimized: true }</code>) this only applies to the minimized floating card: it closes 5 seconds after the batch finishes, and the full modal stays open so users can review results. A batch with any failed, errored, rejected or cancelled file, or a file that was already in the library, never auto-closes.</p>
        <p>The countdown pauses while the pointer is over the floating card and restarts when it leaves. Starting a new upload or adding files cancels it. Closing fires <code>sfx-complete-action</code> and then <code>sfx-close</code> once, like a manual close.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  minimizeOnUpload: true,
  closeOnComplete: { delay: 10000 },   // floating card closes 10 s after a clean batch
  // closeOnComplete: 3000,            // number / true: also closes the full modal
  // closeOnComplete: false,           // disable
};`)}

        <h3>Minimize to background</h3>
        <p>Set <code>minimizeOnUpload: true</code> to show a "Minimize & continue in background" button on the upload overlay. When clicked, the modal collapses into a small floating progress pill in the bottom-right corner, letting the user continue working while uploads finish in the background.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  minimizeOnUpload: true, // show minimize button during uploads
};`)}

        <h3>Rejected file auto-removal</h3>
        <p>By default, rejected files stay visible in the list. Set <code>rejectedFileAutoRemoveDelay</code> to a number to auto-remove them after that delay in milliseconds.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  rejectedFileAutoRemoveDelay: 4000, // auto-remove after 4 seconds
};`)}

        <h3>Last upload review</h3>
        <p>Enable the <strong>last upload review</strong> feature to let users revisit the most recent upload batch after closing and re-opening the uploader (within the same browser tab). The batch is persisted to <code>sessionStorage</code> and automatically cleared when the tab closes.</p>
        <p>The feature is <strong>disabled by default</strong>. When enabled, the storage key is scoped so that different uploader instances (different containers, airboxes, or purposes) never collide.</p>

        <h4>Auto-scoped (recommended)</h4>
        <p>Pass <code>true</code> — the key is derived from <code>auth.container</code> and <code>auth.airboxPuid</code> (when present).</p>
        ${e("typescript",`uploader.config = {
  auth: {
    mode: 'security-template',
    container: 'my-container',
    securityTemplateId: '...',
    airboxPuid: 'airbox-123',   // optional — included in the key when set
  },
  lastUploadReview: true,       // key: "sfx-uploader:last-upload:my-container:airbox-123"
};`)}

        <h4>Explicit ID</h4>
        <p>When you have <strong>multiple uploaders targeting the same airbox</strong> (e.g. one for product photos, one for avatars), pass a unique string to disambiguate them.</p>
        ${e("typescript",`// Uploader A — product photos
uploaderA.config = {
  auth: { /* same container + airbox */ },
  lastUploadReview: 'product-photos',  // key: "sfx-uploader:last-upload:product-photos"
};

// Uploader B — avatars
uploaderB.config = {
  auth: { /* same container + airbox */ },
  lastUploadReview: 'avatars',         // key: "sfx-uploader:last-upload:avatars"
};`)}

        <h3>Asset check (image quality and brand check)</h3>
        <p>With <code>brandCheck</code> set, every local image goes through two gates after it is added and <strong>before</strong> it uploads. Nothing is checked without the option. Gate 2 runs by itself on a project with brand guidelines (Assets Hub → Studio → Brand guidelines): leave <code>brand</code> out for that, set <code>brand: false</code> to check image quality only.</p>
        <ol>
          <li><strong>Gate 1, image quality.</strong> Measured in the browser with <code>@scaleflex/image-quality</code>, no model and no network: is the image sharp, and is it large enough. A failed image is rejected at once and never reaches gate 2.</li>
          <li><strong>Gate 2, brand check.</strong> Only for an image gate 1 let through. The quick check asks a fast model about the rules of your brand profile and answers in a few seconds. The detailed check is slower, costs more and gives reasons; by default the user starts it from the file's panel.</li>
        </ol>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  brandCheck: {
    // Gate 1. \`quality: false\` turns it off.
    quality: { minLongEdgePx: 2048, onFail: 'reject' },
    // Gate 2. Left out: the project's brand guidelines when it has any. \`false\`: gate 1 only.
    brand: {
      profile: brandProfile,          // exactly what Assets Hub sends to the brand check API
      quickRuleIds,                   // the rules labelled quick_check by the profile's rule check
      ruleCheckVersion,
      detailed: 'onDemand',           // 'off' | 'onDemand' | 'whenUnsure'
      headers: () => hubSessionHeaders(),
    },
    thresholds: { rejectBelow: 60, passFrom: 83 }, // the defaults, as in Assets Hub
    onNeedsAttention: 'hold',         // or 'upload'
    allowOverrideRejected: false,
  },
};`)}
        <p>Each checked file ends up in one of three states:</p>
        <table class="config-table">
          <thead><tr><th>State</th><th>When</th><th>What happens</th></tr></thead>
          <tbody>
            <tr><td><strong>Rejected</strong></td><td>Gate 1 failed; the image shows something the brand never shows; or the brand score is below <code>rejectBelow</code></td><td>The file does not upload. It keeps its reason on the tile. With <code>allowOverrideRejected</code>, the user can upload it anyway from its panel.</td></tr>
            <tr><td><strong>Needs attention</strong></td><td>Gate 1 warned; the score is between the two limits; a brand rule is broken; the check could not decide, or could not run</td><td>With <code>onNeedsAttention: 'hold'</code> (default) the upload waits until the user approves or removes the file. With <code>'upload'</code> it uploads, flagged.</td></tr>
            <tr><td><strong>Checked</strong></td><td>Both gates passed, or the user approved the file</td><td>The file uploads.</td></tr>
          </tbody>
        </table>
        <p>Under its name, each tile says where the file stands: <strong>Brand: needs review</strong>, <strong>Brand: not met</strong> (rejected), <strong>Brand: met</strong>, <strong>Brand: manually approved</strong>, or <strong>Brand: not checked</strong> (the file is not an image the browser can read, or the brand check could not run). The line starts with <strong>Quality:</strong> instead where image quality decided or no brand check runs. Hovering the line shows why. Clicking the thumbnail opens the file's panel; on hover, the tile offers <strong>Remove</strong> and a <strong>⋯</strong> menu with <strong>Approve</strong> (when it applies), <strong>Check similar</strong> and <strong>Details</strong>.</p>
        <p>A bar above the files shows the counts, filters the grid by <strong>Needs review</strong>, <strong>Not met</strong>, <strong>Met</strong> and <strong>Manually approved</strong>, and holds the bulk actions <strong>Approve all</strong> and <strong>Remove not met</strong>. Ticking tiles' checkboxes swaps them for <strong>Approve</strong> and <strong>Remove</strong> on the picked files. The <strong>Brand check</strong> tab of a file's panel shows both gates, rule by rule, with <strong>Approve</strong>, <strong>Detailed check</strong> and <strong>Remove</strong>.</p>
        <table class="config-table">
          <thead><tr><th>Option</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
          <tbody>
            <tr><td><code>quality</code></td><td><code>false | { minLongEdgePx?, onFail?, ignore? }</code></td><td>on</td><td>Gate 1. <code>minLongEdgePx</code>: the longer side required; without it, 640 px, as in Assets Hub (add <code>'LOW_RESOLUTION'</code> to <code>ignore</code> for no size rule). <code>onFail</code>: <code>'reject'</code> (default) or <code>'attention'</code>. <code>ignore</code>: issue codes never raised.</td></tr>
            <tr><td><code>brand</code></td><td><code>false | object</code></td><td>automatic</td><td>Gate 2. Left out: the uploader reads the project's brand guidelines from its public settings and runs the brand check when there are any; a project without usable guidelines (none, or no rule check run yet), or whose settings cannot be read, is checked for image quality only. In this automatic mode the brand check never holds a file it could not run or could not decide without the user: the file goes through on image quality, any error on <code>file.check.error</code>. Settings that could not be read are asked for again after a minute. <code>false</code>: no brand check. An object: the brand check always runs, with the options below (<code>{}</code> for the project's guidelines as they are).</td></tr>
            <tr><td><code>brand.profile</code></td><td><code>object</code></td><td>the project's guidelines</td><td>The brand profile, passed to the API untouched. Without it, the Brand system of the project is read from its public settings.</td></tr>
            <tr><td><code>brand.quickRuleIds</code></td><td><code>string[]</code></td><td><code>[]</code></td><td>Rules the quick check answers. Empty: no quick check, so every image needs attention until a detailed check runs.</td></tr>
            <tr><td><code>brand.detailed</code></td><td><code>'off' | 'onDemand' | 'whenUnsure'</code></td><td><code>'onDemand'</code></td><td>When the detailed check runs. <code>'whenUnsure'</code> also runs it by itself when the quick check cannot decide.</td></tr>
            <tr><td><code>brand.baseUrl</code></td><td><code>string</code></td><td><code>https://api-portals.scaleflex.com</code></td><td>Base URL of the brand check API.</td></tr>
            <tr><td><code>brand.headers</code></td><td><code>object | () =&gt; object | Promise</code></td><td>container and key</td><td>Auth headers of the request: the Assets Hub session headers (required in practice, see below). A function is called before every request.</td></tr>
            <tr><td><code>brand.onError</code></td><td><code>'attention' | 'skip'</code></td><td><code>'attention'</code></td><td>A check that could not run (network, permission, budget). <code>'skip'</code> lets the file through.</td></tr>
            <tr><td><code>thresholds</code></td><td><code>{ rejectBelow?, passFrom? }</code></td><td><code>60</code>, <code>83</code></td><td>Score limits.</td></tr>
            <tr><td><code>onNeedsAttention</code></td><td><code>'hold' | 'upload'</code></td><td><code>'hold'</code></td><td>Whether the upload waits for files that need attention.</td></tr>
            <tr><td><code>allowOverrideRejected</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Lets the user upload a rejected file anyway.</td></tr>
          </tbody>
        </table>
        <p>Good to know:</p>
        <ul>
          <li><strong>The brand check API needs an Assets Hub session today.</strong> It accepts a signed-in owner, administrator or manager of the project. Inside Hub, pass the session headers Hub already sends to this API in <code>brand.headers</code>. Without them the uploader sends its container and key, which the API does not accept: every image needs attention with "The brand check could not run", the error code in <code>file.check.error</code> is <code>not_authorised</code>, and the console says what is missing. The brand profile and its quick rules cannot be read with a security template either: the host reads them from Assets Hub and passes them in.</li>
          <li><strong>The brand check API takes about 40 checks a minute per user.</strong> Past that it refuses, and the uploader waits (about a minute, or as long as the API asks) and checks the image again, up to three times. Every file waits meanwhile, its tile reads "Waiting…", and <code>file.check.waiting</code> is <code>true</code>. A reached AI usage cap is not retried: its error code is <code>budget_exceeded</code>.</li>
          <li><strong>Only local images are checked.</strong> Files from a URL or a cloud connector never reach the browser, and formats the browser cannot decode (TIFF, RAW, HEIC outside Safari, SVG) are left unchecked. Unchecked files upload as before.</li>
          <li><strong>While files are being checked the Upload button is disabled.</strong> With <code>autoProceed</code>, or after a call to <code>upload()</code> (which then returns <code>false</code>), the upload starts by itself once every file is checked and none needs attention.</li>
          <li><strong>An API that cannot be reached does not stall the batch.</strong> The quick check gives up after 15 seconds. After three network errors or timeouts in a row the remaining files are marked "The brand check could not run" at once, and the uploader tries the API again 30 seconds later.</li>
          <li><strong>A detailed check can clear a rejected file.</strong> It rejoins the upload, unless the restrictions have no room for it any more (another file took its place under <code>maxNumberOfFiles</code> or <code>maxTotalFilesSize</code>). It then stays out, counted with the rejected files, and its panel says why and offers <strong>Add to upload</strong> once there is room. In <code>sfx-file-checked</code> such a file has <code>status: 'rejected'</code> with a check that is not rejected.</li>
          <li><strong>A rejected file dropped again is skipped</strong> as a duplicate. Remove its tile first to check it again.</li>
          <li><strong>The result travels with the file.</strong> <code>file.check</code> holds the status, the image quality report and the brand result. It is in <code>sfx-file-checked</code>, <code>sfx-upload-complete</code> and every other event that carries the file. Nothing is written to the asset: to keep the result, read <code>file.check</code> and <code>response.file.uuid</code> in <code>sfx-upload-complete</code> (<code>onUploadComplete</code>) and store it, as Assets Hub stores it for Asset moderation.</li>
        </ul>

        <h3>Similar asset check</h3>
        <p>Enable <strong>similarity checking</strong> to let users compare images they are about to upload against visually similar assets already in the library — a duplicate-prevention step that happens <em>before</em> the upload finishes. The feature is <strong>disabled by default</strong> and is gated behind <code>similarityCheck.enabled</code>; no UI appears unless it is turned on.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  similarityCheck: {
    enabled: true,
    confidence: 'mid', // 'low' | 'mid' | 'high' (optional, default 'mid')
  },
};`)}
        <p>Once enabled, users can:</p>
        <ul>
          <li>click <strong>Check similar</strong> on a single image tile (shown under <em>Details</em>; image-only — HEIC/HEIF are excluded), or</li>
          <li>use the toolbar <strong>Check similar</strong> button to enter <strong>selection mode</strong> and check up to <strong>10</strong> images in one batch.</li>
        </ul>
        <p>Matches are surfaced in the <strong>Similar</strong> tab of the preview panel (next to <em>Details</em>), each with its similarity score. The <code>confidence</code> level maps to the backend similarity threshold:</p>
        <table class="config-table">
          <thead><tr><th>Confidence</th><th>Threshold</th><th>Behavior</th></tr></thead>
          <tbody>
            <tr><td><code>'low'</code></td><td>0.60</td><td>Loosest — surfaces more (and looser) matches</td></tr>
            <tr><td><code>'mid'</code></td><td>0.75</td><td>Balanced (default)</td></tr>
            <tr><td><code>'high'</code></td><td>0.85</td><td>Strictest — only near-identical matches</td></tr>
          </tbody>
        </table>
        <p>See the <a href="#/examples/similar-check">Similar asset check example</a> for an interactive demo.</p>

        <h3>Upload settings</h3>
        <p>The uploader ships with a built-in <strong>settings panel</strong> — a gear icon appears in the header once the queue contains an image, PDF, or video, opening a panel where users tune <strong>image resizing</strong>, <strong>video transcoding</strong>, and (optionally) <strong>resumable uploads</strong> before uploading. Pass <code>uploadSettings: false</code> to disable the panel entirely.</p>
        <p>The panel has up to three sections:</p>
        <ul>
          <li><strong>Image settings</strong> — shown when the queue contains images or PDFs. Resize to a maximum width / height (px); the upload request gets <code>&amp;resize=W,H</code>.</li>
          <li><strong>Video settings</strong> — shown when the queue contains a video. Transcode to an adaptive format with a chosen resolution (Auto / Mobile / Tablet / Desktop / HQ / Sample) over HLS; the upload request gets <code>&amp;postprocess=transcode&amp;video-resolution=…&amp;video_protocols=hls</code>.</li>
          <li><strong>Resume uploads</strong> — only shown when the host sets <code>uploadSettings.showResumableSwitcher: true</code>. Toggles resumable (tus) uploads. Marked <strong>Beta</strong>.</li>
        </ul>
        <p>Use <code>uploadSettings.defaults</code> to change the panel's <strong>starting values</strong>; omit it and the panel uses built-in defaults.</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  uploadSettings: {
    // enabled: false,                 // or pass uploadSettings: false
    showResumableSwitcher: true,       // mirrors admin v5; default false
    defaults: {
      resize: true,
      maxWidth: 2048,
      maxHeight: 2048,
      transcode: true,
      resolution: 'auto', // 'auto' | 'mobile' | 'tablet' | 'desktop' | 'hq' | 'sample'
      protocol: 'hls',    // 'hls'
      resumable: true,
    },
  },
};`)}
        <p>See the <a href="#/examples/upload-settings">Upload settings example</a> for an interactive demo.</p>

        <h3>Resizable preview panel</h3>
        <p>When you click a file to preview it, the uploader splits into a <strong>file grid</strong> on the left and a <strong>preview panel</strong> on the right (420 px wide by default). Drag the vertical divider between them to resize — the file grid automatically adapts its column count (e.g. 3 → 4 columns) as you give it more space. The split range is clamped to 25 %–75 %.</p>
        <p>Images with transparency (PNG, WebP) display a <strong>checkerboard background</strong> in both the grid thumbnails and the preview panel so you can instantly see alpha areas.</p>

        <h2 id="csp-aware-deployments">CSP-aware deployments</h2>
        <p>When the host page enforces a strict <strong>Content-Security-Policy</strong> (e.g. <code>img-src 'self' data: blob: https://*.cloudimg.io https://*.filerobot.com</code>), thumbnails sourced from third-party origins — like an Unsplash search result, a Google Drive file listing, or an "Import from URL" preview pointing at <code>static.example.com</code> — are blocked by the browser before they render.</p>
        <p>The uploader handles this in two layers:</p>

        <h3>Post-upload CDN swap (automatic)</h3>
        <p>Once a file finishes uploading, its <code>previewUrl</code> is automatically swapped to the Filerobot CDN URL returned by the upload response (<code>response.file.url.cdn</code>). This means success-card thumbnails, the file grid, and the bulk-metadata table all render from a CSP-allowed origin without any host configuration. Restricted to <code>image/*</code> MIME types — videos keep their locally generated poster blob.</p>
        <p>To override which URL the swap uses, handle <code>ctx.source === 'cdn-complete'</code> in <code>transformRemoteThumbnail</code>: <code>ctx.urls</code> carries the full <code>response.file.url</code> map (<code>public</code>, <code>cdn</code>, <code>cdn_permalink</code>, <code>permalink</code>). Returning <code>ctx.urls.permalink</code> — which carries the <code>?vh=</code> version hash — is the right move when uploading a <em>new version</em> of an existing asset, where the <code>cdn</code> URL points at the unchanged path and still serves the previous version's cached image.</p>

        <h3>Pre-upload thumbnail rewriting (opt-in)</h3>
        <p>For the window <em>before</em> a file is uploaded — when previews come from the third-party origin directly — set <code>transformRemoteThumbnail</code> to return a CSP-allowed proxy URL. The most common pattern is to wrap the original URL in a Cloudimage / Filerobot proxy:</p>
        ${e("typescript",`uploader.config = {
  auth: { /* ... */ },
  transformRemoteThumbnail: (url, ctx) => {
    // ctx.source: 'url-import' | 'connector' | 'cdn-complete'
    // ctx.providerId: ProviderId | undefined         (only when source === 'connector')
    // ctx.urls: response.file.url map | undefined    (only when source === 'cdn-complete')
    if (ctx.source === 'cdn-complete') return ctx.urls?.permalink ?? url;
    return \`https://demo.cloudimg.io/v7/\${encodeURIComponent(url)}?w=200\`;
  },
};`)}
        <p>The hook applies in four places: the URL-import dialog, the file selected from a connector (Google Drive, Unsplash, etc.), the listing thumbnails shown <em>while browsing</em> a connector, and the post-upload preview swap (<code>cdn-complete</code>). If your host doesn't have CSP restrictions and doesn't need to override the post-upload preview, you can omit it entirely.</p>
        <p>Errors and empty-string returns from the hook are caught and silently fall back to the original URL.</p>

        <h2>Upload restrictions</h2>
        <p>Restrict which files users can add via the <code>restrictions</code> config option.</p>
        ${e("typescript",`{
  restrictions: {
    maxFileSize: 10 * 1024 * 1024,           // 10 MB per file
    maxTotalFilesSize: 100 * 1024 * 1024,    // 100 MB total
    maxNumberOfFiles: 20,                     // Max number of files
    minNumberOfFiles: 1,                      // Min number of files
    allowedFileTypes: ['image/*', 'video/*'], // MIME patterns
    blockedFileTypes: ['application/exe'],    // Blocked MIME patterns
  }
}`)}
        <table>
          <thead><tr><th>Property</th><th>Type</th><th>Description</th></tr></thead>
          <tbody>
            <tr><td><code>maxFileSize</code></td><td><code>number | null</code></td><td>Maximum file size in bytes</td></tr>
            <tr><td><code>maxTotalFilesSize</code></td><td><code>number | null</code></td><td>Maximum total size of all files in bytes</td></tr>
            <tr><td><code>maxNumberOfFiles</code></td><td><code>number | null</code></td><td>Maximum number of files allowed</td></tr>
            <tr><td><code>minNumberOfFiles</code></td><td><code>number | null</code></td><td>Minimum number of files required</td></tr>
            <tr><td><code>allowedFileTypes</code></td><td><code>string[] | null</code></td><td>Allowed MIME type patterns (e.g. <code>'image/*'</code>)</td></tr>
            <tr><td><code>blockedFileTypes</code></td><td><code>string[] | null</code></td><td>Blocked MIME type patterns</td></tr>
          </tbody>
        </table>

        <h2>Cloud connectors</h2>
        <p>Enable cloud provider imports by providing a <code>connectors</code> config. The uploader uses a Companion-compatible proxy for OAuth flows.</p>
        ${e("typescript",`{
  connectors: {
    companionUrl: 'https://companion.example.com',
    providers: ['google-drive', 'dropbox', 'onedrive', 'box'],
  }
}`)}
        <table>
          <thead><tr><th>Provider ID</th><th>Service</th></tr></thead>
          <tbody>
            <tr><td><code>'google-drive'</code></td><td>Google Drive</td></tr>
            <tr><td><code>'dropbox'</code></td><td>Dropbox</td></tr>
            <tr><td><code>'onedrive'</code></td><td>Microsoft OneDrive</td></tr>
            <tr><td><code>'box'</code></td><td>Box</td></tr>
            <tr><td><code>'instagram'</code></td><td>Instagram</td></tr>
            <tr><td><code>'facebook'</code></td><td>Facebook</td></tr>
            <tr><td><code>'unsplash'</code></td><td>Unsplash (search-based)</td></tr>
          </tbody>
        </table>

        <h3>Built-in sources</h3>
        <p>All four built-in sources are shown by default. Pass <code>coreSources</code> to render only a subset — for example, to hide <strong>Camera</strong> and <strong>Screen capture</strong> from the "More" menu:</p>
        ${e("typescript",`{
  connectors: {
    companionUrl: 'https://companion.example.com',
    providers: ['google-drive', 'dropbox', 'onedrive'],
    coreSources: ['device', 'url'], // hides Camera + Screen capture
  }
}`)}
        <table>
          <thead><tr><th>Source ID</th><th>Label</th></tr></thead>
          <tbody>
            <tr><td><code>'device'</code></td><td>My Device <em>(desktop only)</em></td></tr>
            <tr><td><code>'url'</code></td><td>URL link</td></tr>
            <tr><td><code>'camera'</code></td><td>Camera</td></tr>
            <tr><td><code>'screen-cast'</code></td><td>Screen capture <em>(desktop only)</em></td></tr>
          </tbody>
        </table>
        <p>Omit <code>coreSources</code> (or list all four) to keep the default behavior. Pass <code>[]</code> to hide every built-in source and rely solely on cloud <code>providers</code>.</p>
        <p>Two sources are dropped automatically on touch-primary devices regardless of this list. <strong>Screen capture</strong> goes because no mobile browser implements <code>getDisplayMedia</code>. <strong>My Device</strong> goes because it is a duplicate: on a phone the drop zone itself is one large tap target that opens the same file picker, so the pill would repeat the surface it sits on. <strong>Camera</strong> is promoted to first place in its stead — it is the one source a phone cannot reach any other way, since Chrome for Android opens the file browser directly and never offers a camera entry unless <code>accept</code> is narrowed to images or video. Camera itself is dropped on touch when <code>restrictions.allowedFileTypes</code> admits neither a photo nor a video (e.g. <code>['application/pdf']</code>): a camera can only hand back an image or a video, so the pill would either reopen the plain file browser or produce a file the uploader rejects on arrival.</p>

        <h3>Custom connectors</h3>
        <p>Add your own source pills for third-party SDKs (Canva, Figma, an in-house DAM, etc.) via <code>customSources</code>. Each entry renders a pill alongside the built-in sources; clicking it invokes your <code>onActivate</code> callback, where you open your own UI and push files back into the uploader via <code>uploader.addFiles(File[])</code>.</p>
        <p>Custom sources run entirely in your code — Companion is not involved. Compose them with Companion providers, or use them standalone by passing an empty <code>companionUrl</code> and empty <code>providers</code>.</p>
        ${e("typescript",`{
  connectors: {
    companionUrl: 'https://companion.example.com',
    providers: ['google-drive'],
    customSources: [
      {
        id: 'canva',
        label: 'Canva',
        brandHtml: '<svg viewBox="0 0 24 24">...</svg>', // brand icon (SVG or text)
        onActivate: async (uploader) => {
          // Open the Canva SDK / your own dialog, then hand files back:
          const exported: File[] = await openCanvaPicker();
          uploader.addFiles(exported);
        },
      },
    ],
  },
}`)}
        <p>To use custom sources without Companion at all (no cloud providers, no URL import):</p>
        ${e("typescript",`{
  connectors: {
    companionUrl: '',   // disables URL import + cloud providers
    providers: [],
    customSources: [/* ... */],
  },
}`)}
        <table>
          <thead><tr><th>SourceDef field</th><th>Type</th><th>Description</th></tr></thead>
          <tbody>
            <tr><td><code>id</code></td><td><code>string</code></td><td>Unique source id. Custom entries that try to override a reserved built-in id (<code>'device'</code>, <code>'camera'</code>, <code>'url'</code>, <code>'screen-cast'</code>) are skipped with a <code>console.warn</code>.</td></tr>
            <tr><td><code>label</code></td><td><code>string</code></td><td>Display label shown under the pill / in the More menu.</td></tr>
            <tr><td><code>labelKey</code></td><td><code>string</code></td><td>Optional i18n key. When set, the label is resolved via <code>t(labelKey, label)</code>.</td></tr>
            <tr><td><code>brandHtml</code></td><td><code>string</code></td><td>Inner HTML for the brand icon (typically an inline <code>&lt;svg&gt;</code>). Rendered inside a <code>.brand-ico</code> span. Preferred over <code>icon</code> for multi-color brand marks.</td></tr>
            <tr><td><code>icon</code></td><td><code>string</code></td><td>Inner SVG markup (without the outer <code>&lt;svg&gt;</code>). Use this for simple monochrome icons; pair with <code>iconColor</code> and <code>fillIcon</code> as needed.</td></tr>
            <tr><td><code>onActivate</code></td><td><code>(uploader: UploaderHandle) =&gt; void</code></td><td>Called when the pill is clicked. Receives a minimal handle exposing <code>addFiles(files: File[])</code> — call it once the user has picked / exported files from your SDK.</td></tr>
          </tbody>
        </table>
        <p>Custom pills are rendered <em>after</em> Companion providers and the remaining core sources, in the order you list them. See the <code>SourceDef</code> and <code>UploaderHandle</code> entries in <a href="#/docs/types">Types</a>, and the live <a href="#/examples/custom-source">Custom connector example</a>.</p>

        ${o({href:"#/docs/getting-started",label:"Getting started"},{href:"#/docs/api",label:"API"})}
      </div>
    `},init(){t()}};export{a as default};
