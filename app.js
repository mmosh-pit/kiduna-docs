const pages = {
  overview: { title: 'Overview', headings: ['Choose the right interface'] },
  'start-here': { title: 'Start here', headings: ['Two prompts', 'Bring Kipp into your coding agent', 'Realms, portals and entering', 'The Kipp kit', 'Try these first'] },
  'quickstart-guide': { title: 'Quickstart', headings: ['Before you begin', 'Create your account and sign in', 'Purchase access', 'Get your activation prompt', 'Make your first Realm'] },
  'keys-guide': { title: 'Create and manage keys', headings: ['Start with Quickstart', 'Test your key', 'Manage an existing key'] },
  'http-chat': { title: 'HTTP API', headings: ['All endpoints', 'Every request', 'GET /v1/me', 'GET /v1/capabilities', 'GET /v1/agents', 'POST /v1/agents/{agent_id}/chat', 'POST /v1/chat', 'GET /v1/skills', 'GET /v1/skills/{skill_id}'] },
  'websocket-chat': { title: 'WebSocket chat', headings: ['Connect and sign in', 'Messages you send', 'Messages you receive', 'Errors', 'Example'] },
  skills: { title: 'Skills', headings: ['Browse skills'] },
  tools: { title: 'MCP Tools', headings: ['Browse MCP tools', 'How a custom MCP client discovers tools', 'Expected tool-list response', 'Call one listed tool'] },
  'codex-plugin': { title: 'Connect Codex', headings: ['Create a Kiduna API key', 'Add the MCP server', 'Codex configuration', 'Simple test prompts'] },
  'claude-plugin': { title: 'Connect Claude', headings: ['Create a Kiduna API key', 'Add the remote MCP server', 'Set the Authorization header', 'Test prompts'] },
  'rate-simple': { title: 'Rate limits', headings: ['The three limits', 'What counts', 'What happens at the limit', 'How to retry safely'] },
  'error-friendly': { title: 'Errors', headings: ['Every code', 'Chat answers that are not errors', 'Response formats'] },
  'security-guide': { title: 'Security', headings: ['Protect your API key', 'Operate keys safely', 'Keep requests and logs safe', 'Purchase and account safety'] },
  usage: { title: 'Usage and cost', headings: ['Per-key LLM usage and cost', 'Available now'] },
  environment: { title: 'Environment', headings: ['Kiduna Agent backend', 'Kiduna Studio'] },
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
const apiPages = new Set(['http-chat', 'websocket-chat', 'tools', 'rate-simple', 'error-friendly', 'usage', 'environment']);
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
  journey.innerHTML = `<p class="eyebrow">CREATE AND SAVE FIRST</p><h3>Create your integration key</h3><p>Use a Kiduna integration key only from a server, a secure MCP client, or a secret manager. It is not a sign-in password and it must never be added to browser code, a mobile app, a repository, or a chat message.</p><div class="key-guide-steps"><div><span>1</span><h4>Open Settings</h4><p>Sign in to Kiduna. Open <strong>Settings</strong>, then find <strong>Global API access</strong>.</p></div><div><span>2</span><h4>Create the key</h4><p>Select <strong>Create integration API key</strong>. The current Settings flow requests a global key with a 30-day expiry and 30 requests per minute.</p></div><div><span>3</span><h4>Save it once</h4><p>Copy the secret immediately into a server-side secret manager or environment variable. Kiduna cannot show that same secret again.</p></div><div><span>4</span><h4>Test before release</h4><p>Call <code>GET /v1/me</code> from your server. A <code>200</code> response confirms the key is accepted.</p></div></div><div class="key-guide-facts"><div><strong>Global by design</strong><span>The Settings page creates one global integration key. It does not offer per-key scope or Organization-restriction controls.</span></div><div><strong>Access is still checked</strong><span>API chat is answer-only. MCP tools still use the member’s current permissions, confirmations, and audit controls.</span></div><div><strong>One current key</strong><span>The current product flow supports one active or disabled key. Delete it before creating a separate replacement.</span></div></div><p class="key-guide-note"><strong>Important:</strong> If you lose the secret, select <strong>Recreate</strong>. If it may have been exposed, recreate it immediately rather than enabling or reusing it.</p>`;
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
  if (text) text.textContent = 'The current Kiduna Settings page creates a fixed global integration key; it does not let members choose individual scopes or Organization restrictions. The backend still checks your current account access, tool permissions, confirmations, and audit controls for each operation.';
}

article.addEventListener('click', (event) => {
  const image = event.target.closest('.key-screenshot-grid img');
  if (!image) return;
  openScreenshot(image);
});
// A link to the part already in the address (a tool's "↑ All Organizations tools") scrolls there again.
article.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.getAttribute('href') === location.hash) setTimeout(navigate, 0);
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

function renderPage(pageName, route = {}) {
  const current = pages[pageName] || pages.overview;
  const template = document.querySelector(`#page-${pageName}`) || document.querySelector('#page-overview');
  article.replaceChildren(template.content.cloneNode(true));
  article.dataset.page = pageName;
  document.title = `${current.title} — Kiduna Developers`;
  // A part of a page (#tools/dunas) also lights its own menu link; a tool (#tools/create_duna) lights its module's.
  const anchor = route.part && pageName !== 'skills' ? article.querySelector(`[data-anchor="${CSS.escape(route.part)}"]`) : null;
  const part = anchor?.dataset.module || route.part || null;
  navLinks.forEach((link) => link.classList.toggle('active',
    link.dataset.page === pageName && (!link.dataset.part || link.dataset.part === part)));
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
  if (pageName === 'skills') bindSkills(route);
  if (pageName === 'environment') bindEnvironmentCopy();
  sidebar.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (anchor) anchor.scrollIntoView({ block: 'start', behavior: 'instant' });
}

function bindEnvironmentCopy() {
  const copyIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
  article.querySelectorAll('.environment-address a').forEach((link) => {
    const label = `Copy ${link.closest('section').querySelector('h3').textContent} ${link.closest('.environment-endpoint').querySelector('.environment-label').textContent.toLowerCase()} URL`;
    const wrapper = link.parentElement;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'environment-copy';
    button.title = label;
    button.setAttribute('aria-label', label);
    button.innerHTML = copyIcon;
    const status = document.createElement('span');
    status.className = 'environment-copy-status';
    status.setAttribute('role', 'status');
    let resetTimer;
    button.addEventListener('click', async () => {
      clearTimeout(resetTimer);
      status.textContent = '';
      button.disabled = true;
      try {
        await navigator.clipboard.writeText(link.getAttribute('href'));
        status.textContent = 'Copied!';
        resetTimer = setTimeout(() => { status.textContent = ''; }, 2000);
      } catch {
        status.textContent = 'Could not copy. Select and copy the URL.';
      } finally {
        button.disabled = false;
      }
    });
    wrapper.append(button, status);
  });
}

function toolElement(tag, text, className = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

async function bindToolCatalog() {
  // 6 Dec: tool-catalog.json is every tool an API key opens, each with its module (the page's modules above).
  const root = document.querySelector('#tool-catalog');
  if (!root) return;
  try {
    const response = await fetch('tool-catalog.json?v=20261208-uploads', { cache: 'no-store' });
    if (!response.ok) throw new Error(`catalog request failed (${response.status})`);
    const catalog = await response.json();
    const tools = Array.isArray(catalog.tools) ? catalog.tools : [];
    if (!tools.length) throw new Error('no tools in catalog');

    const controls = document.createElement('div');
    controls.className = 'tool-catalog-controls';
    const searchTools = document.createElement('input');
    searchTools.type = 'search';
    searchTools.placeholder = 'Search tools, what they do, or inputs…';
    searchTools.setAttribute('aria-label', 'Search MCP tools');
    const group = document.createElement('select');
    group.setAttribute('aria-label', 'Filter MCP tools by module');
    const allGroups = toolElement('option', 'All modules');
    allGroups.value = '';
    group.append(allGroups);
    [...new Set(tools.map((tool) => tool.module).filter(Boolean))].forEach((name) => {
      const option = toolElement('option', name);
      option.value = name;
      group.append(option);
    });
    const action = document.createElement('select');
    action.setAttribute('aria-label', 'Filter MCP tools by what they do');
    [['', 'Reads or changes'], ['reads', 'Only reads'], ['changes', 'Changes something']].forEach(([value, label]) => {
      const option = toolElement('option', label);
      option.value = value;
      action.append(option);
    });
    const reset = toolElement('button', 'Clear filters', 'tool-catalog-reset');
    reset.type = 'button';
    controls.append(searchTools, group, action, reset);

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
      const selectedAction = action.value;
      const matches = tools.filter((tool) => {
        if (selected && tool.module !== selected) return false;
        const reads = tool.changes === 'No';
        if (selectedAction === 'reads' && !reads) return false;
        if (selectedAction === 'changes' && reads) return false;
        const inputs = (tool.inputs || []).map((input) => `${input.name} ${input.about || ''}`).join(' ');
        return !query || `${tool.name} ${tool.title} ${tool.module} ${tool.description} ${inputs}`.toLocaleLowerCase().includes(query);
      });
      const pages = Math.max(1, Math.ceil(matches.length / pageSize));
      page = Math.min(page, pages - 1);
      const start = page * pageSize;
      const displayed = matches.slice(start, start + pageSize);
      results.textContent = matches.length
        ? `${matches.length} tool${matches.length === 1 ? '' : 's'}: showing ${start + 1}–${Math.min(start + pageSize, matches.length)}`
        : 'No tools match these filters.';
      list.replaceChildren();
      const fragment = document.createDocumentFragment();
      displayed.forEach((tool) => {
        const card = document.createElement('details');
        card.className = 'tool-card';
        const summary = document.createElement('summary');
        const title = document.createElement('span');
        title.className = 'tool-card-title';
        title.append(toolElement('strong', tool.name), toolElement('code', tool.module));
        const tags = document.createElement('span');
        tags.className = 'tool-card-tags';
        tags.append(toolElement('span', tool.changes === 'No' ? 'Only reads' : `Changes: ${tool.changes}`, 'tool-tag'));
        const heading = document.createElement('span');
        heading.className = 'tool-card-heading';
        heading.append(title, toolElement('span', String(tool.title || '').slice(0, 180), 'tool-card-teaser'));
        summary.append(heading, tags);
        const body = document.createElement('div');
        body.className = 'tool-card-body';
        body.append(toolElement('p', String(tool.description || tool.title || '').replace(/`/g, '')));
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
        const open = toolElement('a', `Open ${tool.name} in ${tool.module} →`, 'tool-card-open');
        open.href = `#tools/${encodeURIComponent(tool.name)}`;
        body.append(open);
        card.append(summary, body);
        fragment.append(card);
      });
      list.append(fragment);
      pager.replaceChildren();
      if (pages > 1) {
        const previous = toolElement('button', '← Previous', 'tool-page-button');
        previous.type = 'button'; previous.disabled = page === 0;
        previous.addEventListener('click', () => { page -= 1; render(); root.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
        const label = toolElement('span', `Page ${page + 1} of ${pages}`);
        const next = toolElement('button', 'Next →', 'tool-page-button');
        next.type = 'button'; next.disabled = page >= pages - 1;
        next.addEventListener('click', () => { page += 1; render(); root.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
        pager.append(previous, label, next);
      }
    };
    const refresh = () => { page = 0; render(); };
    searchTools.addEventListener('input', refresh);
    group.addEventListener('change', refresh);
    action.addEventListener('change', refresh);
    reset.addEventListener('click', () => { searchTools.value = ''; group.value = ''; action.value = ''; refresh(); searchTools.focus(); });
    root.replaceChildren(controls, results, list, pager);
    render();
  } catch (error) {
    root.replaceChildren(toolElement('p', 'MCP tools could not load. Refresh this page, then try again.', 'tool-catalog-error'));
  }
}

// Skills (#skills): every skill Kiduna's own agents use, from skills-catalog.json, which
// scripts/build_skills_directory.py writes from Kipp's live data. #skills/<id> opens one skill as a page.
// A skill's text is Markdown, shown through text nodes only: nothing in a skill file becomes HTML.
const SKILL_ID = /^[a-z0-9][a-z0-9._-]{0,150}$/;
const SKILL_AGENT_TYPES = [['ki', 'Kipp'], ['actor', 'System Actors'], ['guide', 'Guides'], ['scout', 'Scouts'], ['sage', 'Sages'], ['ranger', 'Rangers']];
const SKILL_TYPE_WORDS = { ki: 'Kipp', actor: 'System Actor', guide: 'Guide', scout: 'Scout', sage: 'Sage', ranger: 'Ranger' };
const SKILL_KINDS = [['core', 'Kiduna skills'], ['duna', 'Organization kit skills'], ['realm', 'Field skills (Sages)']];
let skillsCatalog = null;
let skillsListHash = '#skills';

async function loadSkills() {
  if (skillsCatalog) return skillsCatalog;
  const response = await fetch('skills-catalog.json', { cache: 'no-cache' });
  if (!response.ok) throw new Error(`skills request failed (${response.status})`);
  const data = await response.json();
  if (!Array.isArray(data.skills) || !Array.isArray(data.agents) || !data.skills.length) throw new Error('no skills in catalog');
  data.byId = new Map(data.skills.map((skill) => [skill.id, skill]));
  data.agentAt = new Map(data.agents.map((agent, index) => [agent.id, index]));
  data.skillCount = data.agents.map(() => 0);
  data.skills.forEach((skill) => skill.agents.forEach((index) => { data.skillCount[index] += 1; }));
  skillsCatalog = data;
  return data;
}

function titleFromSlug(slug) {
  return String(slug || '').split(/[-_]+/).filter(Boolean).map((word) => word[0].toUpperCase() + word.slice(1)).join(' ');
}

function skillOwner(skill, owners) {
  if (skill.group === 'duna') return owners?.duna?.[skill.owner] || titleFromSlug(skill.owner);
  if (skill.group === 'realm') return owners?.realm?.[skill.owner] || titleFromSlug(skill.owner);
  return '';
}

function skillKindTag(skill, owners) {
  const owner = skillOwner(skill, owners);
  if (skill.group === 'duna') return owner ? `Organization kit · ${owner}` : 'Organization kit';
  if (skill.group === 'realm') return owner ? `Field · ${owner}` : 'Field';
  return 'Kiduna';
}

// Many kit skills use one sentence as both title and description: it is shown once.
function sameWords(a, b) {
  const plain = (value) => String(value || '').toLocaleLowerCase().replace(/[^a-z0-9]+/g, '');
  return plain(a) === plain(b);
}

function articleHead(eyebrow, title, lead) {
  const head = document.createElement('div');
  head.className = 'article-head';
  head.append(toolElement('p', eyebrow, 'eyebrow'), toolElement('h2', title));
  if (lead) head.append(toolElement('p', lead, 'lead'));
  return head;
}

function bindSkills(route) {
  if (route.part) renderSkillPage(route.part);
  else renderSkillList(route.params || new URLSearchParams());
}

function skillCard(skill, data) {
  const card = document.createElement('a');
  card.className = 'skill-card';
  card.href = `#skills/${encodeURIComponent(skill.id)}`;
  const heading = document.createElement('span');
  heading.className = 'tool-card-heading';
  const title = document.createElement('span');
  title.className = 'tool-card-title';
  title.append(toolElement('strong', skill.title || skill.name), toolElement('code', skill.name));
  heading.append(title);
  if (skill.summary && !sameWords(skill.summary, skill.title)) heading.append(toolElement('span', skill.summary, 'tool-card-teaser'));
  const tags = document.createElement('span');
  tags.className = 'tool-card-tags';
  const users = skill.agents.length === 1 ? (data.agents[skill.agents[0]]?.name || '1 agent') : `${skill.agents.length} agents`;
  tags.append(toolElement('span', skillKindTag(skill, data.owners), 'tool-tag'), toolElement('span', users, 'tool-tag'));
  card.append(heading, tags);
  return card;
}

async function renderSkillList(params) {
  const root = article.querySelector('#skill-directory');
  if (!root) return;
  let data;
  try {
    data = await loadSkills();
  } catch (error) {
    root.replaceChildren(toolElement('p', 'Skills could not load. Refresh this page, then try again.', 'tool-catalog-error'));
    return;
  }
  if (!root.isConnected) return;
  const { agents, skills, owners } = data;

  const controls = document.createElement('div');
  controls.className = 'tool-catalog-controls skill-catalog-controls';
  const searchSkills = document.createElement('input');
  searchSkills.type = 'search';
  searchSkills.placeholder = 'Search skills by name, purpose, or Organization…';
  searchSkills.setAttribute('aria-label', 'Search skills');
  const agentSelect = document.createElement('select');
  agentSelect.setAttribute('aria-label', 'Show the skills of one agent');
  const anyAgent = toolElement('option', 'All agents');
  anyAgent.value = '';
  agentSelect.append(anyAgent);
  SKILL_AGENT_TYPES.forEach(([type, label]) => {
    const members = agents.map((agent, index) => ({ agent, index })).filter(({ agent }) => agent.type === type);
    if (!members.length) return;
    const group = document.createElement('optgroup');
    group.label = `${label} (${members.length})`;
    members.forEach(({ agent, index }) => {
      const count = data.skillCount[index];
      const option = toolElement('option', `${agent.name} · ${count} ${count === 1 ? 'skill' : 'skills'}`);
      option.value = agent.id;
      group.append(option);
    });
    agentSelect.append(group);
  });
  const kindSelect = document.createElement('select');
  kindSelect.setAttribute('aria-label', 'Filter skills by kind');
  [['', 'All kinds'], ...SKILL_KINDS].forEach(([value, label]) => {
    const option = toolElement('option', label);
    option.value = value;
    kindSelect.append(option);
  });
  const reset = toolElement('button', 'Clear filters', 'tool-catalog-reset');
  reset.type = 'button';
  controls.append(searchSkills, agentSelect, kindSelect, reset);

  searchSkills.value = (params.get('q') || '').slice(0, 200);
  if (data.agentAt.has(params.get('agent') || '')) agentSelect.value = params.get('agent');
  if (SKILL_KINDS.some(([value]) => value === params.get('kind'))) kindSelect.value = params.get('kind');
  let page = Math.max(0, (parseInt(params.get('page') || '1', 10) || 1) - 1);

  const results = document.createElement('p');
  results.className = 'tool-catalog-results';
  results.setAttribute('aria-live', 'polite');
  const list = document.createElement('div');
  list.className = 'tool-catalog-list';
  const pager = document.createElement('div');
  pager.className = 'tool-catalog-pager';
  const pageSize = 25;
  const number = new Intl.NumberFormat('en');

  const render = () => {
    const words = searchSkills.value.trim();
    const query = words.toLocaleLowerCase();
    const agentIndex = agentSelect.value ? data.agentAt.get(agentSelect.value) : null;
    const kind = kindSelect.value;
    const matches = skills.filter((skill) => {
      if (agentIndex !== null && !skill.agents.includes(agentIndex)) return false;
      if (kind && skill.group !== kind) return false;
      return !query || `${skill.title} ${skill.name} ${skill.summary} ${skillOwner(skill, owners)}`.toLocaleLowerCase().includes(query);
    });
    const pages = Math.max(1, Math.ceil(matches.length / pageSize));
    page = Math.min(page, pages - 1);
    const start = page * pageSize;
    const shown = matches.slice(start, start + pageSize);
    results.textContent = matches.length
      ? `Showing ${number.format(start + 1)}–${number.format(start + shown.length)} of ${number.format(matches.length)} skills`
      : 'No skills match these filters.';
    const fragment = document.createDocumentFragment();
    shown.forEach((skill) => fragment.append(skillCard(skill, data)));
    list.replaceChildren(fragment);
    pager.replaceChildren();
    if (pages > 1) {
      const previous = toolElement('button', '← Previous', 'tool-page-button');
      previous.type = 'button';
      previous.disabled = page === 0;
      previous.addEventListener('click', () => { page -= 1; render(); root.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
      const next = toolElement('button', 'Next →', 'tool-page-button');
      next.type = 'button';
      next.disabled = page >= pages - 1;
      next.addEventListener('click', () => { page += 1; render(); root.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
      pager.append(previous, toolElement('span', `Page ${page + 1} of ${pages}`), next);
    }
    // The address keeps the search, the filters and the page: a list can be shared, and Back comes back to it.
    const keep = new URLSearchParams();
    if (words) keep.set('q', words);
    if (agentSelect.value) keep.set('agent', agentSelect.value);
    if (kind) keep.set('kind', kind);
    if (page) keep.set('page', String(page + 1));
    const kept = keep.toString();
    skillsListHash = `#skills${kept ? `?${kept}` : ''}`;
    if (location.hash !== skillsListHash) history.replaceState(null, '', skillsListHash);
  };
  const refresh = () => { page = 0; render(); };
  searchSkills.addEventListener('input', refresh);
  agentSelect.addEventListener('change', refresh);
  kindSelect.addEventListener('change', refresh);
  reset.addEventListener('click', () => { searchSkills.value = ''; agentSelect.value = ''; kindSelect.value = ''; refresh(); searchSkills.focus(); });
  root.replaceChildren(controls, results, list, pager);
  render();
}

async function renderSkillPage(id) {
  const back = toolElement('a', '← All skills', 'skill-back');
  back.href = skillsListHash;
  article.replaceChildren(back, toolElement('p', 'Loading the skill…', 'tool-catalog-loading'));
  let data;
  try {
    data = await loadSkills();
  } catch (error) {
    if (back.isConnected) article.replaceChildren(back, toolElement('p', 'Skills could not load. Refresh this page, then try again.', 'tool-catalog-error'));
    return;
  }
  if (!back.isConnected) return;
  const skill = SKILL_ID.test(id) ? data.byId.get(id) : undefined;
  if (!skill) {
    article.replaceChildren(back, articleHead('SKILL', 'No skill has this address.', 'It may have been renamed or removed. Go back to the list and search for it.'));
    return;
  }
  document.title = `${skill.title} — Skills — Kiduna Developers`;
  const owner = skillOwner(skill, data.owners);
  const facts = document.createElement('div');
  facts.className = 'skill-facts';
  const fact = (label, value, asCode = false) => {
    const box = document.createElement('div');
    box.append(toolElement('strong', label), toolElement(asCode ? 'code' : 'span', value));
    facts.append(box);
  };
  fact('Name', skill.name, true);
  fact('Version', skill.version ? `Version ${skill.version}${skill.live ? ' · live' : ''}` : 'From the Field’s kit');
  fact('Kind', skill.group === 'duna' ? `Organization kit skill · ${owner}` : skill.group === 'realm' ? `Field skill · ${owner}` : 'Kiduna skill');

  const usedBy = document.createElement('section');
  const count = skill.agents.length;
  usedBy.append(toolElement('h3', 'Used by'), toolElement('p', `${count} ${count === 1 ? 'agent runs' : 'agents run'} this skill. Choose one to see all of its skills.`));
  const chips = document.createElement('div');
  chips.className = 'skill-agents';
  skill.agents.forEach((index) => {
    const agent = data.agents[index];
    if (!agent) return;
    const chip = document.createElement('a');
    chip.className = 'skill-agent';
    chip.href = `#skills?agent=${encodeURIComponent(agent.id)}`;
    chip.append(toolElement('span', agent.name), toolElement('small', SKILL_TYPE_WORDS[agent.type] || 'Agent'));
    chips.append(chip);
  });
  usedBy.append(chips);

  const textSection = document.createElement('section');
  const markdown = document.createElement('div');
  markdown.className = 'skill-markdown';
  markdown.append(toolElement('p', 'Loading the skill’s text…', 'tool-catalog-loading'));
  textSection.append(toolElement('h3', 'The skill'), markdown);
  article.replaceChildren(back, articleHead('SKILL', skill.title, sameWords(skill.summary, skill.title) ? '' : skill.summary), facts, usedBy, textSection);

  try {
    const response = await fetch(`skills/${encodeURIComponent(skill.id)}.md`, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`skill text request failed (${response.status})`);
    const text = await response.text();
    if (markdown.isConnected) markdown.replaceChildren(renderSkillMarkdown(text, skill));
  } catch (error) {
    if (markdown.isConnected) markdown.replaceChildren(toolElement('p', 'This skill’s text could not load. Refresh this page, then try again.', 'tool-catalog-error'));
  }
}

function skillInline(parent, text) {
  // `code`, **bold**, __bold__, *italic*, _italic_ and [label](link). A skill's links point at other files of its
  // package, which these docs do not hold, so only web links stay links.
  const pattern = /`([^`]+)`|\*\*(.+?)\*\*|__(.+?)__|\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)|(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])|(?<![\w_])_(?!\s)(.+?)(?<!\s)_(?![\w_])/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const [whole, code, bold, strong, label, href, italic, emphasis] = match;
    if (match.index > last) parent.append(text.slice(last, match.index));
    if (code !== undefined) {
      parent.append(toolElement('code', code));
    } else if (bold !== undefined || strong !== undefined) {
      const element = document.createElement('strong');
      skillInline(element, bold ?? strong);
      parent.append(element);
    } else if (label !== undefined) {
      if (/^https?:\/\//i.test(href)) {
        const link = document.createElement('a');
        link.href = href;
        link.target = '_blank';
        link.rel = 'noreferrer noopener';
        skillInline(link, label);
        parent.append(link);
      } else {
        skillInline(parent, label);
      }
    } else {
      const element = document.createElement('em');
      skillInline(element, italic ?? emphasis);
      parent.append(element);
    }
    last = match.index + whole.length;
  }
  if (last < text.length) parent.append(text.slice(last));
}

function renderSkillMarkdown(source, skill) {
  let text = String(source).replace(/\r\n?/g, '\n');
  const front = /^---\n[\s\S]*?\n---(?:\n|$)/.exec(text);
  if (front) text = text.slice(front[0].length);
  const lines = text.split('\n');
  const root = document.createDocumentFragment();
  const block = (tag, value) => {
    const element = document.createElement(tag);
    skillInline(element, value);
    return element;
  };
  const listItem = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
  let paragraph = [];
  let lists = [];
  let started = false;
  const endParagraph = () => {
    if (paragraph.length) root.append(block('p', paragraph.join(' ')));
    paragraph = [];
  };
  const add = (element) => {
    endParagraph();
    lists = [];
    root.append(element);
    started = true;
  };
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const fence = /^\s*(```|~~~)/.exec(line);
    if (fence) {
      const code = [];
      for (i += 1; i < lines.length && !lines[i].trimStart().startsWith(fence[1]); i += 1) code.push(lines[i]);
      const pre = document.createElement('pre');
      pre.append(toolElement('code', code.join('\n')));
      add(pre);
      continue;
    }
    if (!line.trim()) {
      endParagraph();
      // A list goes on after a blank line only when an item or an indented line follows.
      const next = lines.slice(i + 1).find((value) => value.trim());
      if (lists.length && !(next && (listItem.test(next) || /^\s{2,}\S/.test(next)))) lists = [];
      continue;
    }
    const heading = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line);
    if (heading) {
      // The page already shows the skill's title, so a first heading that repeats it is left out.
      if (!started && heading[1].length === 1 && (sameWords(heading[2], skill.title) || sameWords(heading[2], skill.name))) {
        started = true;
        continue;
      }
      add(block(`h${Math.min(6, heading[1].length + 2)}`, heading[2]));
      continue;
    }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) {
      add(document.createElement('hr'));
      continue;
    }
    if (/^\s*\|/.test(line) && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(lines[i + 1] || '')) {
      const cells = (row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
      const table = document.createElement('table');
      const head = document.createElement('thead');
      const headRow = document.createElement('tr');
      cells(line).forEach((cell) => headRow.append(block('th', cell)));
      head.append(headRow);
      const body = document.createElement('tbody');
      for (i += 2; i < lines.length && /^\s*\|/.test(lines[i]); i += 1) {
        const row = document.createElement('tr');
        cells(lines[i]).forEach((cell) => row.append(block('td', cell)));
        body.append(row);
      }
      i -= 1;
      table.append(head, body);
      const wrap = document.createElement('div');
      wrap.className = 'skill-table';
      wrap.append(table);
      add(wrap);
      continue;
    }
    if (/^\s*>/.test(line)) {
      const quote = [];
      for (; i < lines.length && /^\s*>/.test(lines[i]); i += 1) quote.push(lines[i].replace(/^\s*>\s?/, ''));
      i -= 1;
      add(block('blockquote', quote.join(' ')));
      continue;
    }
    const item = listItem.exec(line);
    if (item) {
      endParagraph();
      const indent = item[1].replace(/\t/g, '    ').length;
      const ordered = /\d/.test(item[2]);
      while (lists.length && lists[lists.length - 1].indent > indent) lists.pop();
      let top = lists[lists.length - 1];
      if (top && top.indent === indent && top.ordered !== ordered) {
        lists.pop();
        top = lists[lists.length - 1];
      }
      if (!top || top.indent < indent) {
        const list = document.createElement(ordered ? 'ol' : 'ul');
        const first = parseInt(item[2], 10);
        if (ordered && first !== 1) list.start = first;
        const parentItem = top?.element.lastElementChild;
        if (parentItem) parentItem.append(list);
        else root.append(list);
        started = true;
        top = { indent, ordered, element: list };
        lists.push(top);
      }
      top.element.append(block('li', item[3]));
      continue;
    }
    if (lists.length && /^\s+\S/.test(line)) {
      // An indented line goes on with the list item above it.
      const last = lists[lists.length - 1].element.lastElementChild;
      if (last) {
        last.append(' ');
        skillInline(last, line.trim());
        continue;
      }
    }
    lists = [];
    paragraph.push(line.trim());
    started = true;
  }
  endParagraph();
  return root;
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
    start: 'start-here',
    kit: 'start-here',
    keys: 'keys-guide',
    'skills-reference': 'skills',
    'rate-reference': 'rate-simple',
    'rate-limits': 'rate-simple',
    'error-details': 'error-friendly',
    'error-reference': 'error-friendly',
    security: 'security-guide',
  };
  const rawKey = location.hash.replace('#', '') || 'overview';
  // #skills?agent=… keeps a list's search and filters; #skills/<id> opens one skill; #http-chat/chat opens a page at
  // the section whose data-anchor is "chat".
  const [path, query = ''] = rawKey.split('?');
  const [base, ...rest] = path.split('/');
  const key = legacyRoutes[base] || base;
  let part = rest.length ? rest.join('/') : null;
  if (part) {
    try { part = decodeURIComponent(part); } catch { /* a part that cannot be read finds nothing */ }
  }
  renderPage(pages[key] ? key : 'overview', { params: new URLSearchParams(query), part });
}

navLinks.forEach((link) => link.addEventListener('click', () => setTimeout(navigate, 0)));
window.addEventListener('hashchange', navigate);
menuButton.addEventListener('click', () => {
  const isOpen = sidebar.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
const searchStatus = document.querySelector('#doc-search-status');
const navSections = [...document.querySelectorAll('.docs-nav > section')];
function filterDocNavigation() {
  const words = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  let matches = 0;
  navLinks.forEach((link) => {
    const title = link.textContent.toLocaleLowerCase();
    link.hidden = !words.every((word) => title.includes(word));
    if (!link.hidden) matches += 1;
  });
  navSections.forEach((section) => {
    section.hidden = ![...section.querySelectorAll('[data-page]')].some((link) => !link.hidden);
  });
  searchStatus.hidden = !words.length;
  searchStatus.textContent = !words.length ? '' : matches
    ? `${matches} navigation result${matches === 1 ? '' : 's'}`
    : 'No matching pages. Try another term or clear the search.';
}
search.addEventListener('input', filterDocNavigation);
search.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    search.value = '';
    filterDocNavigation();
  } else if (event.key === 'Enter' && search.value.trim()) {
    const firstMatch = navLinks.find((link) => !link.hidden);
    if (firstMatch) {
      event.preventDefault();
      firstMatch.click();
      article.focus();
    }
  }
});
window.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    sidebar.classList.add('open');
    menuButton.setAttribute('aria-expanded', 'true');
    search.focus();
    search.select();
    search.scrollIntoView({ block: 'nearest' });
  }
});
filterDocNavigation();
navigate();
