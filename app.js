const pages = {
  overview: { title: 'Overview', headings: ['Choose the right interface'] },
  'quickstart-guide': { title: 'Quickstart', headings: ['Sign in to Kiduna', 'Create and save your API key', 'Choose your connection', 'Send your first API request', 'If the request does not work', 'What would you like to do next?'] },
  'keys-guide': { title: 'Create and manage keys', headings: ['Start with Quickstart', 'Test your key', 'Manage an existing key'] },
  'http-chat': { title: 'HTTP chat', headings: ['Request and response at a glance.', 'Before you send a message', 'Request', 'Response', 'Complete HTTP example: input to expected output', 'Choose an available agent', 'Ki, Guide, and Scout examples', 'Chat with a selected existing agent', 'Selected-agent example: Ki', 'Switch agents with HTTP', 'When a request does not succeed'] },
  'websocket-chat': { title: 'WebSocket chat', headings: ['Connection, frames, and response events.', 'Choose how to chat', 'Authenticate first', 'Send a message', 'Receive a response', 'Complete WebSocket example: input to expected output', 'Ki, Guide, and Scout example flow', 'Switch agents', 'Connection flow', 'Errors and what to do'] },
  'skills-reference': { title: 'Skills API', headings: ['Read an agent’s Skills', 'Get one Skill', 'Skill response fields'] },
  tools: { title: 'MCP Tools', headings: ['Browse MCP tools', 'How a custom MCP client discovers tools', 'Expected tool-list response', 'Call one listed tool'] },
  'codex-plugin': { title: 'Connect Codex', headings: ['Create a Kiduna API key', 'Add the MCP server', 'Codex configuration', 'Simple test prompts'] },
  'claude-plugin': { title: 'Connect Claude', headings: ['Create a Kiduna API key', 'Add the remote MCP server', 'Set the Authorization header', 'Test prompts'] },
  'rate-limits': { title: 'Rate limits', headings: ['Default limits'] },
  'rate-simple': { title: 'Rate limits', headings: ['What counts', 'What happens at the limit', 'How to retry safely'] },
  'error-details': { title: 'Errors', headings: ['Error response formats'] },
  'error-friendly': { title: 'Errors and recovery', headings: ['Every public API outcome', 'Response formats'] },
  'security-guide': { title: 'Security', headings: ['Protect your API key', 'Operate keys safely', 'Keep requests and logs safe', 'Purchase and account safety'] },
  usage: { title: 'Usage and cost', headings: ['Per-key LLM usage and cost', 'Available now'] },
};

const codeExamples = {
  chat: {
    cURL: `# Kiduna API base URL.
export KIDUNA_BASE_URL="https://api.agent.kiduna.ai"

curl -X POST "$KIDUNA_BASE_URL/v1/chat" \\
  -H "Authorization: Bearer $KIDUNA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "message": "Explain API keys simply." }'`,
    JavaScript: `const baseUrl = process.env.KIDUNA_BASE_URL;
const response = await fetch(\`\${baseUrl}/v1/chat\`, {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${process.env.KIDUNA_API_KEY}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ message: "Explain API keys simply." }),
});

const result = await response.json();`,
    Python: `import os
import requests

base_url = os.environ["KIDUNA_BASE_URL"]
response = requests.post(
    f"{base_url}/v1/chat",
    headers={"Authorization": f"Bearer {os.environ['KIDUNA_API_KEY']}"},
    json={"message": "Explain API keys simply."},
)
print(response.json())`,
  },
};

const article = document.querySelector('#doc-page');
const navLinks = [...document.querySelectorAll('[data-page]')];
const productNavLinks = [...document.querySelectorAll('.product-nav a')];
const apiPages = new Set(['http-chat', 'websocket-chat', 'skills-reference', 'tools', 'rate-limits', 'rate-simple', 'error-details', 'error-friendly', 'usage']);
const sidebar = document.querySelector('#sidebar');
const menuButton = document.querySelector('.menu-button');
const search = document.querySelector('#doc-search');
const screenshotDialog = document.createElement('dialog');
screenshotDialog.className = 'screenshot-lightbox';
screenshotDialog.innerHTML = '<button class="screenshot-lightbox-close" type="button" aria-label="Close full-size screenshot">×</button><img alt="" /><p>Click outside, press Escape, or select × to return to the guide.</p>';
document.body.append(screenshotDialog);

function openScreenshot(image) {
  const fullSize = screenshotDialog.querySelector('img');
  fullSize.src = image.currentSrc || image.src;
  fullSize.alt = image.alt;
  screenshotDialog.showModal();
}

function addKeyGuideJourney() {
  const testSection = [...article.querySelectorAll('section')].find((section) =>
    section.querySelector('h3')?.textContent === 'Test your key'
  );
  if (!testSection) return;
  const journey = document.createElement('section');
  journey.className = 'key-guide-journey';
  journey.innerHTML = `<p class="eyebrow">CREATE AND SAVE FIRST</p><h3>Create your integration key</h3><p>Use a Kiduna integration key only from a server, a secure MCP client, or a secret manager. It is not a sign-in password and it must never be added to browser code, a mobile app, a repository, or a chat message.</p><div class="key-guide-steps"><div><span>1</span><h4>Open Settings</h4><p>Sign in to Kiduna. Open <strong>Settings</strong>, then find <strong>Global API access</strong>.</p></div><div><span>2</span><h4>Create the key</h4><p>Select <strong>Create integration API key</strong>. The current Settings flow requests a global key with a 30-day expiry and 30 requests per minute.</p></div><div><span>3</span><h4>Save it once</h4><p>Copy the secret immediately into a server-side secret manager or environment variable. Kiduna cannot show that same secret again.</p></div><div><span>4</span><h4>Test before release</h4><p>Call <code>GET /v1/me</code> from your server. A <code>200</code> response confirms the key is accepted.</p></div></div><div class="key-guide-facts"><div><strong>Global by design</strong><span>The Settings page creates one global integration key. It does not offer per-key scope or DUNA-restriction controls.</span></div><div><strong>Access is still checked</strong><span>API chat is answer-only. MCP tools still use the member’s current permissions, confirmations, and audit controls.</span></div><div><strong>One current key</strong><span>The current product flow supports one active or disabled key. Delete it before creating a separate replacement.</span></div></div><p class="key-guide-note"><strong>Important:</strong> If you lose the secret, select <strong>Recreate</strong>. If it may have been exposed, recreate it immediately rather than enabling or reusing it.</p>`;
  testSection.before(journey);
}

function addKeyManagementRules() {
  const section = [...article.querySelectorAll('section')].find((item) =>
    item.querySelector('h3')?.textContent === 'Manage an existing key'
  );
  const intro = section?.querySelector('p');
  if (!section || !intro) return;
  const rules = document.createElement('div');
  rules.className = 'key-guide-facts key-management-rules';
  rules.innerHTML = `<div><strong>Disable</strong><span>Stops use immediately but keeps the same secret. Choose <strong>Enable</strong> only when the secret is still safe and the key has not expired.</span></div><div><strong>Recreate</strong><span>Replaces the secret, renews its 30-day expiry, and makes the key active again. Update every server, job, and MCP client.</span></div><div><strong>Delete</strong><span>Permanently revokes the key. The old secret cannot return; create a new key only when you need access again.</span></div>`;
  intro.after(rules);
}

function correctScopeGuidance() {
  const scopeHeading = [...article.querySelectorAll('h3')].find((heading) =>
    heading.textContent === 'Use the minimum scopes'
  );
  if (!scopeHeading) return;
  scopeHeading.textContent = 'Understand the current key permissions';
  const text = scopeHeading.nextElementSibling;
  if (text) text.textContent = 'The current Kiduna Settings page creates a fixed global integration key; it does not let members choose individual scopes or DUNA restrictions. The backend still checks your current account access, tool permissions, confirmations, and audit controls for each operation.';
}

article.addEventListener('click', (event) => {
  const image = event.target.closest('.key-screenshot-grid img');
  if (!image) return;
  openScreenshot(image);
});
article.addEventListener('keydown', (event) => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.key-screenshot-grid img')) {
    event.preventDefault();
    openScreenshot(event.target);
  }
});
screenshotDialog.querySelector('.screenshot-lightbox-close').addEventListener('click', () => screenshotDialog.close());
screenshotDialog.addEventListener('click', (event) => {
  if (event.target === screenshotDialog) screenshotDialog.close();
});

function renderPage(pageName) {
  const current = pages[pageName] || pages.overview;
  const template = document.querySelector(`#page-${pageName}`) || document.querySelector('#page-overview');
  article.replaceChildren(template.content.cloneNode(true));
  article.dataset.page = pageName;
  document.title = `${current.title} — Kiduna Developers`;
  navLinks.forEach((link) => link.classList.toggle('active', link.dataset.page === pageName));
  const section = pageName === 'security-guide' ? 'security' : apiPages.has(pageName) ? 'api' : 'docs';
  productNavLinks.forEach((link) => {
    if (link.dataset.section === section) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  bindCodeTabs();
  article.querySelectorAll('.key-screenshot-grid img').forEach((image) => {
    // The screenshots were replaced with tightly cropped UI-only images. Version
    // the request so returning readers do not see a cached browser-chrome image.
    const source = image.getAttribute('src');
    if (source) image.src = `${source}?v=20261204-cropped`;
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', `Open full-size screenshot: ${image.alt}`);
  });
  const walkthrough = article.querySelector('.key-screenshot-grid');
  if (walkthrough && pageName === 'keys-guide') article.querySelector('.article-head')?.after(walkthrough);
  if (pageName === 'keys-guide') {
    addKeyGuideJourney();
    addKeyManagementRules();
  }
  if (pageName === 'security-guide') correctScopeGuidance();
  if (pageName === 'tools') bindToolCatalog();
  sidebar.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function toolElement(tag, text, className = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

async function bindToolCatalog() {
  const root = document.querySelector('#tool-catalog');
  if (!root) return;
  try {
    const response = await fetch('tool-catalog.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`catalog request failed (${response.status})`);
    const catalog = await response.json();
    const tools = Array.isArray(catalog.tools) ? catalog.tools : [];
    if (!tools.length) throw new Error('no tools in catalog');

    const controls = document.createElement('div');
    controls.className = 'tool-catalog-controls';
    const searchTools = document.createElement('input');
    searchTools.type = 'search';
    searchTools.placeholder = 'Search tools, descriptions, or inputs…';
    searchTools.setAttribute('aria-label', 'Search MCP tools');
    const group = document.createElement('select');
    group.setAttribute('aria-label', 'Filter MCP tools by group');
    const allGroups = toolElement('option', 'All tool groups');
    allGroups.value = '';
    group.append(allGroups);
    [...new Set(tools.map((tool) => tool.group).filter(Boolean))].sort().forEach((name) => {
      const option = toolElement('option', name);
      option.value = name;
      group.append(option);
    });
    controls.append(searchTools, group);
    const source = document.createElement('select');
    source.setAttribute('aria-label', 'Filter MCP tools by source');
    [['', 'All sources'], ['Kiduna function', 'Kiduna functions'], ['Connected service', 'Connected services']].forEach(([value, label]) => {
      const option = toolElement('option', label);
      option.value = value;
      source.append(option);
    });
    const action = document.createElement('select');
    action.setAttribute('aria-label', 'Filter MCP tools by action');
    [['', 'All actions'], ['reads', 'Reads information'], ['acts', 'Creates or changes'], ['removes', 'Removes or cancels'], ['settings', 'Changes settings'], ['money', 'Money-related (held back)']].forEach(([value, label]) => {
      const option = toolElement('option', label);
      option.value = value;
      action.append(option);
    });
    const reset = toolElement('button', 'Clear filters', 'tool-catalog-reset');
    reset.type = 'button';
    controls.append(source, action, reset);

    const results = document.createElement('p');
    results.className = 'tool-catalog-results';
    const list = document.createElement('div');
    list.className = 'tool-catalog-list';
    const pager = document.createElement('div');
    pager.className = 'tool-catalog-pager';
    let page = 0;
    const pageSize = 25;
    const render = () => {
      const query = searchTools.value.trim().toLocaleLowerCase();
      const selected = group.value;
      const selectedSource = source.value;
      const selectedAction = action.value;
      const matches = tools.filter((tool) => {
        if (selected && tool.group !== selected) return false;
        if (selectedSource && tool.kind !== selectedSource) return false;
        if (selectedAction && tool.does !== selectedAction) return false;
        const inputs = (tool.inputs || []).map((input) => `${input.name} ${input.about || ''}`).join(' ');
        return !query || `${tool.name} ${tool.title} ${tool.group} ${tool.description} ${inputs}`.toLocaleLowerCase().includes(query);
      });
      const pages = Math.max(1, Math.ceil(matches.length / pageSize));
      page = Math.min(page, pages - 1);
      const start = page * pageSize;
      const displayed = matches.slice(start, start + pageSize);
      results.textContent = matches.length
        ? `Showing tools ${start + 1}–${Math.min(start + pageSize, matches.length)}`
        : 'No tools match these filters.';
      list.replaceChildren();
      const fragment = document.createDocumentFragment();
      displayed.forEach((tool) => {
        const card = document.createElement('details');
        card.className = 'tool-card';
        const summary = document.createElement('summary');
        const title = document.createElement('span');
        title.className = 'tool-card-title';
        title.append(toolElement('strong', tool.title || tool.name), toolElement('code', tool.name));
        const tags = document.createElement('span');
        tags.className = 'tool-card-tags';
        tags.append(toolElement('span', tool.group || 'Kiduna', 'tool-tag'), toolElement('span', tool.does || 'acts', 'tool-tag'));
        const heading = document.createElement('span');
        heading.className = 'tool-card-heading';
        const description = String(tool.description || '').replace(/\s+/g, ' ').trim();
        const firstSentence = description.match(/^.*?[.!?](?:\s|$)/)?.[0] || description;
        heading.append(title, toolElement('span', firstSentence.slice(0, 180), 'tool-card-teaser'));
        summary.append(heading, tags);
        const body = document.createElement('div');
        body.className = 'tool-card-body';
        body.append(toolElement('p', tool.description || 'No description is available for this tool.'));
        const meta = document.createElement('p');
        meta.className = 'tool-card-meta';
        meta.textContent = `Type: ${tool.kind || 'Tool'}${tool.account ? ` · Requires: ${tool.account}` : ''}`;
        body.append(meta);
        const inputs = Array.isArray(tool.inputs) ? tool.inputs : [];
        if (inputs.length) {
          body.append(toolElement('h4', 'Inputs'));
          const table = document.createElement('div');
          table.className = 'tool-inputs';
          inputs.forEach((input) => {
            const row = document.createElement('div');
            const name = document.createElement('code');
            name.textContent = input.name;
            const specification = toolElement('span', `${input.required ? 'Required' : 'Optional'} · ${input.type || 'string'}${input.about ? ` · ${input.about}` : ''}`);
            row.append(name, specification);
            table.append(row);
          });
          body.append(table);
        } else {
          body.append(toolElement('p', 'Inputs: none.', 'tool-card-meta'));
        }
        card.append(summary, body);
        fragment.append(card);
      });
      list.append(fragment);
      pager.replaceChildren();
      if (pages > 1) {
        const previous = toolElement('button', '← Previous', 'tool-page-button');
        previous.type = 'button'; previous.disabled = page === 0;
        previous.addEventListener('click', () => { page -= 1; render(); root.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
        const label = toolElement('span', 'More tools');
        const next = toolElement('button', 'Next →', 'tool-page-button');
        next.type = 'button'; next.disabled = page >= pages - 1;
        next.addEventListener('click', () => { page += 1; render(); root.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
        pager.append(previous, label, next);
      }
    };
    const refresh = () => { page = 0; render(); };
    searchTools.addEventListener('input', refresh);
    group.addEventListener('change', refresh);
    source.addEventListener('change', refresh);
    action.addEventListener('change', refresh);
    reset.addEventListener('click', () => { searchTools.value = ''; group.value = ''; source.value = ''; action.value = ''; refresh(); searchTools.focus(); });
    root.replaceChildren(controls, results, list, pager);
    render();
  } catch (error) {
    root.replaceChildren(toolElement('p', 'MCP tools could not load. Refresh this page, then try again.', 'tool-catalog-error'));
  }
}

function bindCodeTabs() {
  document.querySelectorAll('.code-tabs').forEach((tabs) => {
    const panel = tabs.parentElement.querySelector('.code-panel');
    const set = codeExamples[tabs.dataset.code];
    if (!panel || !set) return;
    panel.textContent = set.cURL;
    tabs.querySelectorAll('button').forEach((button) => {
      button.addEventListener('click', () => {
        tabs.querySelectorAll('button').forEach((item) => item.classList.toggle('selected', item === button));
        panel.textContent = set[button.textContent] || set.cURL;
      });
    });
  });
}

function navigate() {
  const legacyRoutes = {
    quickstart: 'quickstart-guide',
    keys: 'keys-guide',
    skills: 'skills-reference',
    'rate-reference': 'rate-simple',
    'error-reference': 'error-friendly',
    security: 'security-guide',
  };
  const rawKey = location.hash.replace('#', '') || 'overview';
  const key = legacyRoutes[rawKey] || rawKey;
  renderPage(pages[key] ? key : 'overview');
}

navLinks.forEach((link) => link.addEventListener('click', () => setTimeout(navigate, 0)));
window.addEventListener('hashchange', navigate);
menuButton.addEventListener('click', () => {
  const isOpen = sidebar.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  navLinks.forEach((link) => { link.hidden = query && !link.textContent.toLowerCase().includes(query); });
});
window.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search.focus(); }
});
navigate();
