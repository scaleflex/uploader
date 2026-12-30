import{g as F,b as M}from"./index-aB4CWKh6.js";import{r as D}from"./code-block-C_3oxnLY.js";const H="https://cdn.scaleflex.com/asset-picker/1.24.0/asset-picker.min.js";let v=null;function L(){return customElements.get("sfx-asset-picker")?Promise.resolve():(v??(v=new Promise((t,l)=>{const s=document.createElement("script");s.src=H,s.onload=()=>t(),s.onerror=()=>{v=null,l(new Error("Could not load the asset picker"))},document.head.appendChild(s)})),v)}const N=async({max:t,excludeIds:l})=>{try{await L()}catch(r){return console.error("[uploader demo]",r),null}const{container:s,securityTemplateId:d}=F();return new Promise(r=>{const i=document.createElement("sfx-asset-picker");i.style.cssText="position: relative; z-index: 10000;";const f=p=>{i.remove(),r((p==null?void 0:p.map(u=>{var g;return{uuid:u.uuid,name:u.name,thumbnailUrl:(g=u.url)==null?void 0:g.cdn}}))??null)};i.config={auth:{mode:"securityTemplate",securityTemplateKey:d,projectToken:s},multiSelect:!0,maxSelections:t,maxSelectionsBehavior:"lock",disabledAssetIds:l,hideUpload:!0,onSelect:p=>f(p),onCancel:()=>f(null)},document.body.appendChild(i),i.open().catch(()=>f(null))})},O="sfx-uploader-demo-meta",z={projectUuid:"",enforceRequired:"auto",language:"",sessionToken:"",companyToken:"",projectToken:""};function G(){try{const t=localStorage.getItem(O);if(t)return{...z,...JSON.parse(t)}}catch{}return{...z}}function W(t){localStorage.setItem(O,JSON.stringify(t))}let c=null;function k(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function h(t,l){if(!c)return;const s=new Date().toLocaleTimeString(),d=document.createElement("div"),r=l?` <span class="log-data">${k(JSON.stringify(l,null,0))}</span>`:"";d.innerHTML=`<span class="log-time">${k(s)}</span> <span class="log-event">${k(t)}</span>${r}`,c.appendChild(d),c.scrollTop=c.scrollHeight}const w={render(){return`
      <div class="page-header">
        <h1>Metadata editing</h1>
        <p>
          Enable the built-in metadata form by providing a <code>metadataConfig</code> with the project UUID.
          The uploader fetches the project's metadata schema and renders a form for editing per-file metadata before upload.
        </p>
      </div>

      <section class="page-section">
        <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: end; margin-bottom: 12px;">
          <div>
            <label style="display: block; font-size: 13px; color: #64748b; margin-bottom: 4px;">Project UUID</label>
            <input id="project-uuid" type="text" placeholder="Enter project UUID"
              style="width: 340px; height: 36px; padding: 0 10px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 14px; font-family: inherit;" />
          </div>
          <div>
            <label style="display: block; font-size: 13px; color: #64748b; margin-bottom: 4px;">Profile language</label>
            <input id="profile-language" type="text" placeholder="e.g. fr, en, fr-FR"
              title="BCP 47 user locale. Mapped to both config.locale (UI translations) and metadataConfig.language (regional-variants default + ultratags fallback)."
              style="width: 160px; height: 36px; padding: 0 10px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 14px; font-family: inherit; box-sizing: border-box;" />
          </div>
          <div>
            <label style="display: block; font-size: 13px; color: #64748b; margin-bottom: 4px;">Enforce required</label>
            <div class="meta-select" id="enforce-required-wrap" data-value="auto" style="position: relative; width: 140px;">
              <button type="button" class="meta-select-trigger" style="width: 100%; height: 36px; padding: 0 12px; border: 1px solid #e2e8f0; border-radius: 6px; background: #fff; font-size: 14px; font-family: inherit; color: #1e293b; cursor: pointer; display: flex; align-items: center; gap: 8px; box-sizing: border-box; text-align: left;">
                <span class="meta-select-label" style="flex: 1;">auto</span>
                <svg class="meta-select-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0; transition: transform 0.18s ease;"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div class="meta-select-menu" style="display: none; position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 20; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 4px 0;">
                <button type="button" class="meta-select-option" data-value="false" style="display: block; width: 100%; padding: 10px 12px; border: none; background: none; font-size: 14px; font-family: inherit; color: #1e293b; cursor: pointer; text-align: left;">false</button>
                <button type="button" class="meta-select-option" data-value="true" style="display: block; width: 100%; padding: 10px 12px; border: none; background: none; font-size: 14px; font-family: inherit; color: #1e293b; cursor: pointer; text-align: left;">true</button>
                <button type="button" class="meta-select-option" data-value="auto" style="display: block; width: 100%; padding: 10px 12px; border: none; background: none; font-size: 14px; font-family: inherit; color: #2563eb; background: #eff6ff; font-weight: 500; cursor: pointer; text-align: left;">auto</button>
              </div>
            </div>
          </div>
        </div>
        <details style="margin-bottom: 12px;">
          <summary style="cursor: pointer; font-size: 13px; color: #64748b; margin-bottom: 8px;">Hub auth tokens (optional — leave empty to load the schema from /v5/settings)</summary>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: end; margin-top: 8px;">
            <div>
              <label style="display: block; font-size: 12px; color: #94a3b8; margin-bottom: 2px;">x-session-token</label>
              <input id="hub-session" type="text" placeholder="session UUID"
                style="width: 320px; height: 32px; padding: 0 8px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 13px; font-family: inherit;" />
            </div>
            <div>
              <label style="display: block; font-size: 12px; color: #94a3b8; margin-bottom: 2px;">x-company-token</label>
              <input id="hub-company" type="text" placeholder="company UUID"
                style="width: 320px; height: 32px; padding: 0 8px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 13px; font-family: inherit;" />
            </div>
            <div>
              <label style="display: block; font-size: 12px; color: #94a3b8; margin-bottom: 2px;">x-project-token</label>
              <input id="hub-project" type="text" placeholder="project UUID (same as above)"
                style="width: 320px; height: 32px; padding: 0 8px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 13px; font-family: inherit;" />
            </div>
          </div>
        </details>
        <button class="btn-primary" id="open-btn">Open uploader with metadata</button>
        <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 12px; align-items: flex-start;">
          <label style="display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: #475569; cursor: pointer;">
            <input type="checkbox" id="main-modal-large" style="width: 16px; height: 16px; cursor: pointer;" />
            Wider main modal (min(90vw, 1600px) × 92vh)
          </label>
          <label style="display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: #475569; cursor: pointer;">
            <input type="checkbox" id="bulk-modal-large" style="width: 16px; height: 16px; cursor: pointer;" />
            Larger bulk modal (90vw × 90vh)
          </label>
        </div>
      </section>

      <section class="page-section">
        <h2>Event log</h2>
        <div class="event-log" id="event-log">
          <div><span class="log-time">--:--:--</span> Waiting for events...</div>
        </div>
        <button class="btn-outline btn-sm" id="clear-log">Clear log</button>
      </section>

      <section class="page-section">
        <h2>How it works</h2>
        <ol style="font-size: 14px; line-height: 1.8; color: #475569; padding-left: 20px;">
          <li>The uploader loads the metadata schema in one of three ways:
            <ul style="margin: 4px 0 4px 16px; list-style: disc;">
              <li><strong>Hub API fetch</strong> &mdash; calls <code>hub.scaleflex.com/api/project/{projectUuid}</code> using <code>hubHeaders</code>. Preferred when session headers are available: it is the only source of dependency rules and of the <code>force_filling_metadata_on_upload</code> toggle.</li>
              <li><strong>Container settings (no Hub session)</strong> &mdash; when <code>hubHeaders</code> are absent, the schema comes from <code>{apiBase}/v5/settings</code>, authenticated with the SASS key the uploader already holds. This works in <code>security-template</code> auth mode, so <code>metadataConfig: {}</code> alone is enough &mdash; the container identifies the project, so not even a <code>projectUuid</code> is needed. Dependency rules stay disabled.</li>
              <li><strong>Pre-fetched (rawMetadata)</strong> &mdash; if your app already has the schema (e.g. from the airbox/sharebox API response), pass it via <code>rawMetadata</code> and no extra fetch is made.</li>
            </ul>
            Override the choice with <code>schemaSource</code>: <code>'auto'</code> (default), <code>'settings'</code>, or <code>'hub'</code>.
          </li>
          <li>A "Fill Metadata" button appears in the actions bar (auto-enabled when <code>metadataConfig</code> is set).</li>
          <li>Click a file to open the preview sidebar &mdash; edit that file's metadata inline.</li>
          <li>Click "Fill Metadata" to open the bulk editing modal &mdash; apply metadata across multiple files at once using SET, ADD, or DELETE operations.</li>
          <li>In the bulk modal, use the sidebar to navigate fields, the operation bar to bulk-apply values, or click individual cells to edit per-file.</li>
          <li>When required fields are missing, clicking <strong>Upload</strong> opens the bulk metadata editor positioned on the first missing field, and the "Fill Metadata" button is promoted to primary. With the default <code>enforceRequiredBeforeUpload: 'auto'</code>, the project's "Require metadata to be filled out on asset upload" toggle (<code>force_filling_metadata_on_upload</code>) decides: <code>true</code> enforces, an explicit <code>false</code> disables enforcement even when fields are mandatory. Only when the API omits the setting does 'auto' infer enforcement from <code>required: 1</code> fields or a non-empty <code>requiredFields</code> list. Set it to <code>false</code> to opt out, or <code>true</code> to enforce regardless of the toggle.</li>
          <li>Metadata is included in the upload request automatically &mdash; no changes to the upload flow needed.</li>
        </ol>
        <h3 style="margin-top: 16px;">Regional variants</h3>
        <p style="font-size: 14px; color: #475569; margin-bottom: 8px;">
          If the project schema defines <code>regional_variants_groups</code> (LANGUAGES, CURRENCIES, or CUSTOM types — wire values <code>FTYPE_LANGUAGES</code>, <code>FTYPE_CURRENCIES</code>, <code>FTYPE_CUSTOM</code>), a Globe-icon <strong>Regional settings</strong> dropdown automatically appears in the uploader header (between the gear and the close button) and inside the bulk-metadata modal topbar. The user can switch the active variant for every multi-variant group:
        </p>
        <ul style="font-size: 14px; line-height: 1.8; color: #475569; padding-left: 20px;">
          <li>Each regional metadata field is wrapped under its group's active variant when saved &mdash; e.g. a LANGUAGES-keyed text field saves as <code>{ en: 'Hello', fr: 'Bonjour' }</code>. Switching language flips which slot the user edits while the others are preserved.</li>
          <li>Picking the LANGUAGES variant also drives the ultratags label rendering &mdash; the dropdown and chips render the <code>i18n[lang]</code> value (with <code>~LANG</code> regional fallback and <code>defaultLang</code> fallback chain).</li>
          <li>A small inline hint below each regional field's input shows which group + variant is currently active (e.g. <em>Languages: English</em>, <em>Currencies: USD</em>).</li>
          <li>You can pre-seed the selection by passing <code>metadataConfig.regionalFilters: { [groupUuid]: 'fr', … }</code>. Otherwise the LANGUAGES group defaults to the variant matching <code>metadataConfig.language</code> (BCP 47, case-insensitive, with base/region fallback &mdash; <code>fr-FR</code> ↔ <code>fr</code>); CURRENCIES and CUSTOM groups default to their first variant. When no language is set, every group falls back to its first variant.</li>
        </ul>
        <div style="margin-top: 12px; padding: 12px 16px; background: #eff6ff; border-radius: 8px; font-size: 13px; color: #1e40af;">
          <strong>Finding your project UUID:</strong> In the Filerobot Hub, the project UUID is available from the session data
          at <code>session_company.projects_roles[].project_uuid</code>.
          Your app should pass it from the authenticated user's session context.
        </div>
        <div style="margin-top: 8px; padding: 12px 16px; background: #f0fdf4; border-radius: 8px; font-size: 13px; color: #166534;">
          <strong>Airbox / Sharebox integration:</strong> The airbox API response (<code>GET /v3/a/{puid}/{title}?format=json</code>)
          already includes the full metadata schema at <code>airbox.metadata</code>. Pass it as <code>rawMetadata</code>
          to avoid an extra Hub API call and the need for Hub session tokens.
        </div>

        <h3 style="margin-top: 16px;">Metadata dependencies</h3>
        <p style="font-size: 14px; color: #475569; margin-bottom: 8px;">
          The uploader fetches the project's metadata dependencies from
          <code>hub.scaleflex.com/api/metadata/dependencies</code> alongside the
          schema (non-fatal — the uploader works fine when no rules exist or
          the call fails). Dependencies are conditional rules attached to a
          field; when the trigger condition matches a file's current metadata,
          an action fires on a target field. The uploader honors four actions
          pre-upload:
        </p>
        <ul style="font-size: 14px; line-height: 1.8; color: #475569; padding-left: 20px;">
          <li><strong>hide</strong> &mdash; the target field/group is removed from the form; any existing value is stripped from the upload payload.</li>
          <li><strong>require</strong> &mdash; the target field becomes required (red asterisk). Upload is blocked until filled.</li>
          <li><strong>allow_values</strong> &mdash; the select/multi-select option list is restricted to the rule's allowed set. If the current value isn't in the allowed set, a ⚠️ surfaces next to the field with the allowed labels listed in the tooltip.</li>
          <li><strong>set_values</strong> &mdash; the target is auto-filled with the rule's value when empty. If the user has a different value, a ⚠️ surfaces with the expected value listed.</li>
        </ul>
        <p style="font-size: 14px; color: #475569; margin-top: 8px;">
          <strong>Scope:</strong> rules can be scoped by MIME bucket (<code>image</code>, <code>video</code>, <code>audio</code>, <code>document</code>, <code>archive</code>). Files outside the scope are unaffected.
        </p>
        <p style="font-size: 14px; color: #475569; margin-top: 8px;">
          <strong>Bulk-edit semantics:</strong> in the bulk modal, fields are
          hidden only when <em>every</em> selected file would hide them; the
          dep-required asterisk appears if <em>any</em> file requires the field;
          allowed-values restriction applies only when <em>every</em> selected
          file has a rule firing (so a mixed selection where some files vary
          on the trigger still lets the user pick from all options &mdash; the
          "values vary → ignore dep" fallback). Per-row select cells in the
          bulk table still honor their own file's rules.
        </p>
        <p style="font-size: 14px; color: #475569; margin-top: 8px;">
          <strong>Conflict resolution:</strong> when a value violates an
          <code>allow_values</code> or <code>set_values</code> rule, the upload
          button is gated the same way as missing required fields &mdash;
          clicking opens the bulk editor at the conflicted field. The
          conflict tooltip resolves dep UUIDs to names ("Controlled by
          <em>X dependency</em>") so users know which rule to address.
        </p>
        <p style="font-size: 14px; color: #475569; margin-top: 8px;">
          Dependencies are managed in the Filerobot admin (under each
          metadata field's <em>Dependencies</em> tab). No widget configuration
          is required &mdash; turning a rule on/off in admin updates the
          uploader's behavior on the next page load.
        </p>
      </section>

      <section class="page-section">
        <h2>Code</h2>
        <div id="code-container"></div>
      </section>

      <section class="page-section">
        <h2>MetadataConfig options</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <thead>
            <tr style="border-bottom: 2px solid #e2e8f0; text-align: left;">
              <th style="padding: 8px 12px;">Option</th>
              <th style="padding: 8px 12px;">Type</th>
              <th style="padding: 8px 12px;">Default</th>
              <th style="padding: 8px 12px;">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>projectUuid</code></td>
              <td style="padding: 8px 12px;"><code>string</code></td>
              <td style="padding: 8px 12px;">&mdash;</td>
              <td style="padding: 8px 12px;"><strong>Required only for the Hub.</strong> The Filerobot project UUID &mdash; the id in the Hub's <code>/project/{uuid}</code> URL, and dependency rules are Hub-only. Not needed on the <code>/v5/settings</code> path, which is scoped to <code>auth.container</code>; there it serves as a cache key at most. Omitting it disables the Hub.</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>rawMetadata</code></td>
              <td style="padding: 8px 12px;"><code>RawMetadata</code></td>
              <td style="padding: 8px 12px;">&mdash;</td>
              <td style="padding: 8px 12px;">Pre-fetched metadata schema object (e.g. <code>airboxResponse.airbox.metadata</code>). When provided, no schema is fetched at all &mdash; neither the Hub nor <code>/v5/settings</code> is called.</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>hubHeaders</code></td>
              <td style="padding: 8px 12px;"><code>Record&lt;string, string&gt;</code></td>
              <td style="padding: 8px 12px;">&mdash;</td>
              <td style="padding: 8px 12px;">Hub API session auth headers: <code>x-session-token</code>, <code>x-company-token</code>, <code>x-project-token</code>. Required when <code>rawMetadata</code> is not provided.</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>hubApiBase</code></td>
              <td style="padding: 8px 12px;"><code>string</code></td>
              <td style="padding: 8px 12px;"><code>'https://hub.scaleflex.com/api'</code></td>
              <td style="padding: 8px 12px;">Hub API base URL. Override for dev/staging environments.</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>fields</code></td>
              <td style="padding: 8px 12px;"><code>'all' | string[]</code></td>
              <td style="padding: 8px 12px;"><code>'all'</code></td>
              <td style="padding: 8px 12px;">Which fields to show. Pass an array of field ckeys to show a subset.</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>requiredFields</code></td>
              <td style="padding: 8px 12px;"><code>string[]</code></td>
              <td style="padding: 8px 12px;">&mdash;</td>
              <td style="padding: 8px 12px;">Override which field ckeys are required. If not set, uses the schema's required flag.</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>enforceRequiredBeforeUpload</code></td>
              <td style="padding: 8px 12px;"><code>boolean | 'auto'</code></td>
              <td style="padding: 8px 12px;"><code>'auto'</code></td>
              <td style="padding: 8px 12px;">When the user clicks Upload with a missing required field, the bulk metadata editor opens at the first missing field instead of starting the upload. <code>'auto'</code> (default) follows the project's <code>force_filling_metadata_on_upload</code> toggle when the API provides it &mdash; an explicit <code>false</code> disables enforcement even with mandatory fields. Only when the setting is absent does it infer enforcement from <code>required: 1</code> fields or a non-empty <code>requiredFields</code> list. Set to <code>false</code> to opt out, <code>true</code> to enforce regardless of the toggle.</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>language</code></td>
              <td style="padding: 8px 12px;"><code>string</code></td>
              <td style="padding: 8px 12px;"><code>'en'</code></td>
              <td style="padding: 8px 12px;">User locale (BCP 47) &mdash; drives ultratags label fallback, seeds the LANGUAGES regional-variants group's default active variant (matched case-insensitively with base/region fallback), and is used as the default slot key when reading/writing regional-variant fields whose group is not listed in <code>regionalFilters</code>.</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>regionalFilters</code></td>
              <td style="padding: 8px 12px;"><code>Record&lt;string, string&gt;</code></td>
              <td style="padding: 8px 12px;">auto from schema</td>
              <td style="padding: 8px 12px;">Currently-active variant per regional-variants group, keyed by group UUID (e.g. <code>{ '4cf3a9c7-…': 'fr', 'b1d28e…': 'EUR' }</code>). When the schema defines <code>regional_variants_groups</code> the uploader seeds defaults: the LANGUAGES group prefers the variant matching <code>language</code> (BCP 47, case-insensitive, base/region fallback), other groups use the first variant. The in-header <strong>Regional settings</strong> dropdown lets the user override them. Each field is wrapped/unwrapped under <code>regionalFilters[field.regional_variants_group_uuid]</code>.</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>defaults</code></td>
              <td style="padding: 8px 12px;"><code>Record&lt;string, unknown&gt;</code></td>
              <td style="padding: 8px 12px;">&mdash;</td>
              <td style="padding: 8px 12px;">Default metadata values seeded into every newly added file, in backend format under the same keys as the upload <code>meta</code> payload (e.g. <code>{ authorized_for_external_usage: false }</code>). Values pre-fill the metadata form and can still be edited before upload. For regional-variant fields pass the per-variant map (e.g. <code>{ en: '…' }</code>). Note: values the engine treats as empty (<code>false</code>, <code>''</code>, <code>[]</code>) don't satisfy required-field enforcement and may be overwritten by dependency <code>set_value</code> rules — they are still sent with the upload.</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>focusPointEnabled</code></td>
              <td style="padding: 8px 12px;"><code>boolean</code></td>
              <td style="padding: 8px 12px;"><code>false</code></td>
              <td style="padding: 8px 12px;">Adds a synthetic "Focus point" field after Description (image files only): two percentage inputs plus a "Set focal point" toggle that turns the preview image into a click-and-drag picker. Excluded from the bulk editor — the point is placed on one specific image. The value can't ride the upload request, so the engine applies it afterwards with <code>PUT /file/{uuid}/focus-point</code>; a failure there is reported through the <code>onFocusPointError</code> engine callback instead of failing the upload.</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 8px 12px;"><code>pickAssets</code></td>
              <td style="padding: 8px 12px;"><code>(ctx) =&gt; Promise&lt;AttachmentItem[] | null&gt;</code></td>
              <td style="padding: 8px 12px;">&mdash;</td>
              <td style="padding: 8px 12px;">Opens your asset picker for <code>attachments-assets</code> fields (a list of up to 5 existing library assets attached to the file). When set, those fields get a "Browse asset" editor in the preview sidebar and the bulk modal, and count towards required-field checks. Without it they stay locked ("Not editable during upload"). The uploader never opens a picker itself, so it has no dependency on <code>@scaleflex/asset-picker</code>. See the "Attachments" code tab.</td>
            </tr>
          </tbody>
        </table>
      </section>
    `},init(t){c=document.getElementById("event-log"),D("#code-container",[{label:"Basic (no Hub session)",lang:"javascript",code:`
uploader.config = {
  auth: {
    mode: 'security-template',
    container: 'YOUR_CONTAINER',
    securityTemplateId: 'SECU_...',
  },
  metadataConfig: {
    projectUuid: 'YOUR_PROJECT_UUID',
    enforceRequiredBeforeUpload: 'auto',
  },
  // showFillMetadata is auto-enabled when metadataConfig is set
};

// That's it — no session token needed. Without hubHeaders the schema is
// fetched from {apiBase}/v5/settings using the SASS key the uploader already
// exchanged from the security template. Dependency rules stay disabled
// (they are Hub-only); everything else works: groups, options, regional
// variants, required-field enforcement, product fields.`},{label:"With Hub session",lang:"javascript",code:`
// Pass hubHeaders when your app HAS a Hub session. You then also get
// dependency rules and the project's "require metadata on upload" toggle.
uploader.config = {
  auth: {
    mode: 'security-template',
    container: 'YOUR_CONTAINER',
    securityTemplateId: 'SECU_...',
  },
  metadataConfig: {
    projectUuid: 'YOUR_PROJECT_UUID',
    enforceRequiredBeforeUpload: 'auto',
    // Hub API uses session auth (not the SASS key)
    hubHeaders: {
      'x-session-token': sessionUuid,
      'x-company-token': companyUuid,
      'x-project-token': projectUuid,
    },
  },
};

// If the session token arrives asynchronously, assign a NEW config object
// once it is available — in-place mutation is not detected.`},{label:"Airbox / rawMetadata",lang:"javascript",code:`
// Fetch airbox config — metadata schema is included
const res = await fetch(airboxUrl + '?format=json');
const { airbox } = await res.json();

uploader.config = {
  auth: {
    mode: 'sass-key',
    container: airbox.token,
    sassKey: airbox.filerobotKey,
  },
  targetFolder: airbox.targetDir,
  metadataConfig: {
    projectUuid: airbox.token,            // any stable key for caching
    rawMetadata: airbox.metadata,         // pass the schema directly
    enforceRequiredBeforeUpload: 'auto',
  },
};`},{label:"Specific fields",lang:"javascript",code:`
metadataConfig: {
  projectUuid: 'YOUR_PROJECT_UUID',
  fields: ['title', 'description', 'category'],
  requiredFields: ['title'],
  enforceRequiredBeforeUpload: true,
}`},{label:"Default values",lang:"javascript",code:`
metadataConfig: {
  projectUuid: 'YOUR_PROJECT_UUID',
  // Seeded into every new file, in backend format under the same keys
  // as the upload meta payload. Pre-fills the metadata form and is sent
  // with the upload; users can still edit the values before uploading.
  defaults: {
    authorized_for_external_usage: false, // boolean field
    description: 'Uploaded via widget',   // text field
    localized_title: { en: 'Untitled' },  // regional-variant field: per-variant map
  },
}`},{label:"Attachments",lang:"javascript",code:`
// "attachments-assets" fields point at assets that already exist in the
// library. Give the uploader a way to choose them and they become editable.
metadataConfig: {
  projectUuid: 'YOUR_PROJECT_UUID',
  pickAssets: ({ max, excludeIds, field }) =>
    new Promise((resolve) => {
      const picker = document.querySelector('sfx-asset-picker');
      picker.config = {
        auth: { /* ... */ },
        multiSelect: true,
        maxSelections: max,            // how many more attachments fit
        maxSelectionsBehavior: 'lock', // mute the rest once the cap is hit
        disabledAssetIds: excludeIds,  // already attached
        hideUpload: true,              // only existing assets can be attached
        onSelect: (assets) =>
          resolve(assets.map((a) => ({
            uuid: a.uuid,
            name: a.name,
            thumbnailUrl: a.url?.cdn,
          }))),
        onCancel: () => resolve(null),
      };
      // Always settle the promise: the field stays busy until it does.
      picker.open().catch(() => resolve(null));
    }),
}

// The upload sends the chosen assets as a list of uuids under the field key:
//   meta: { related_assets: ['<uuid>', '<uuid>'] }
// file.meta holds the same uuids; names and thumbnails are only kept for the chips.`},{label:"With callbacks",lang:"javascript",code:`
uploader.config = {
  auth: { /* ... */ },
  metadataConfig: {
    projectUuid: 'YOUR_PROJECT_UUID',
  },
  callbacks: {
    // Still fires when "Fill Metadata" is clicked (backward compat)
    onFillMetadata: (files) => {
      console.log('Fill metadata for', files.length, 'files');
    },
    onAllComplete: (ok, failed) => {
      // Metadata is included in each file's upload response
      ok.forEach(f => console.log(f.name, f.response?.file?.meta));
    },
  },
};`},{label:"Resize modals",lang:"css",code:`
/* Both modals are sized independently. Change either, both, or neither. */
sfx-uploader {
  /* Main uploader modal (default: 1100px × 88vh) */
  --sfx-up-modal-max-width: min(90vw, 1600px);
  --sfx-up-max-height: 92vh;

  /* Bulk metadata edit modal (default: 980px × 82vh) */
  --sfx-up-bulk-modal-width: 90vw;
  --sfx-up-bulk-modal-height: 90vh;
}

/* Or set inline right before opening: */
/*
uploader.style.setProperty('--sfx-up-modal-max-width', 'min(90vw, 1600px)');
uploader.style.setProperty('--sfx-up-bulk-modal-width', '90vw');
uploader.open();
*/`}]);const l=[["sfx-file-added",e=>{var o;return h("file-added",{name:(o=e.detail.file)==null?void 0:o.name})}],["sfx-fill-metadata",e=>{var o;return h("fill-metadata",{files:(o=e.detail.files)==null?void 0:o.length})}],["sfx-metadata-schema",e=>{var a,n;const o=((a=e.detail.schema)==null?void 0:a.fields)??[];h("metadata-schema",{totalFields:o.length,requiredFieldKeys:e.detail.requiredFieldKeys??[],forceFillingOnUpload:(n=e.detail.schema)==null?void 0:n.forceFillingOnUpload})}],["sfx-upload-complete",e=>{var o,a,n;return h("upload-complete",{name:(o=e.detail.file)==null?void 0:o.name,meta:(n=(a=e.detail.response)==null?void 0:a.file)==null?void 0:n.meta})}],["sfx-all-complete",e=>{var o,a;return h("all-complete",{ok:(o=e.detail.successful)==null?void 0:o.length,failed:(a=e.detail.failed)==null?void 0:a.length})}]],s=[];l.forEach(([e,o])=>{const a=o;t.addEventListener(e,a),s.push([e,a])}),w._listeners=s,document.getElementById("clear-log").addEventListener("click",()=>{c&&(c.innerHTML='<div><span class="log-time">--:--:--</span> Log cleared.</div>')});const d=G(),r=document.getElementById("project-uuid"),i=document.getElementById("enforce-required-wrap"),f=i.querySelector(".meta-select-trigger"),p=i.querySelector(".meta-select-label"),u=i.querySelector(".meta-select-chevron"),g=i.querySelector(".meta-select-menu"),U=i.querySelectorAll(".meta-select-option"),E=document.getElementById("profile-language"),I=document.getElementById("hub-session"),C=document.getElementById("hub-company"),j=document.getElementById("hub-project"),m=e=>{i.dataset.value=e,p.textContent=e,U.forEach(o=>{const a=o.dataset.value===e;o.style.color=a?"#2563eb":"#1e293b",o.style.background=a?"#eff6ff":"transparent",o.style.fontWeight=a?"500":"400"})};let x=!1;const y=()=>{x=!1,g.style.display="none",u.style.transform="rotate(0deg)"},B=()=>{x=!0,g.style.display="block",u.style.transform="rotate(180deg)"};f.addEventListener("click",e=>{e.stopPropagation(),x?y():B()}),U.forEach(e=>{e.addEventListener("mouseenter",()=>{e.dataset.value!==i.dataset.value&&(e.style.background="#f1f5f9")}),e.addEventListener("mouseleave",()=>{e.dataset.value!==i.dataset.value&&(e.style.background="transparent")}),e.addEventListener("click",()=>{m(e.dataset.value||"auto"),y()})}),document.addEventListener("click",e=>{i.contains(e.target)||y()}),d.projectUuid&&(r.value=d.projectUuid),d.enforceRequired?m(d.enforceRequired):m("auto"),d.language&&(E.value=d.language),d.sessionToken&&(I.value=d.sessionToken),d.companyToken&&(C.value=d.companyToken),d.projectToken&&(j.value=d.projectToken),document.getElementById("open-btn").addEventListener("click",()=>{var R,q;const e=r.value.trim(),o=i.dataset.value||"auto",a=E.value.trim(),n=I.value.trim(),b=C.value.trim(),S=j.value.trim()||e;if(W({projectUuid:e,enforceRequired:o,language:a,sessionToken:n,companyToken:b,projectToken:S}),!e){alert("Please enter a project UUID");return}const P=o==="true"?!0:o==="auto"?"auto":!1,T=n&&b?{"x-session-token":n,"x-company-token":b,"x-project-token":S}:void 0,_=((R=document.getElementById("main-modal-large"))==null?void 0:R.checked)??!1;_?(t.style.setProperty("--sfx-up-modal-max-width","min(90vw, 1600px)"),t.style.setProperty("--sfx-up-max-height","92vh")):(t.style.removeProperty("--sfx-up-modal-max-width"),t.style.removeProperty("--sfx-up-max-height"));const A=((q=document.getElementById("bulk-modal-large"))==null?void 0:q.checked)??!1;A?(t.style.setProperty("--sfx-up-bulk-modal-width","90vw"),t.style.setProperty("--sfx-up-bulk-modal-height","90vh")):(t.style.removeProperty("--sfx-up-bulk-modal-width"),t.style.removeProperty("--sfx-up-bulk-modal-height")),h("config",{projectUuid:e,enforce:P,language:a||void 0,hasHubHeaders:!!T,largeMain:_,largeBulk:A}),t.config=M({...a?{locale:a}:{},metadataConfig:{projectUuid:e,enforceRequiredBeforeUpload:P,hubHeaders:T,focusPointEnabled:!0,pickAssets:N,...a?{language:a}:{}}}),t.open()})},destroy(){const t=document.getElementById("uploader"),l=w._listeners;t&&l&&l.forEach(([s,d])=>t.removeEventListener(s,d)),t&&(t.style.removeProperty("--sfx-up-modal-max-width"),t.style.removeProperty("--sfx-up-max-height"),t.style.removeProperty("--sfx-up-bulk-modal-width"),t.style.removeProperty("--sfx-up-bulk-modal-height")),w._listeners=void 0,c=null}};export{w as default};
