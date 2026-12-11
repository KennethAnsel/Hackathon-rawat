/* ==========================================================================
   SkillSphere — script.js
   Vanilla JS, no dependencies. State lives in localStorage ("skillsphere:v1").
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Data
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = 'skillsphere:v1';
  const ALL = 'All Tracks';
  const CATEGORIES = ['Systems & Code', 'Product Design', 'Data & Logic', 'Technical Writing'];
  const FILLING_FAST_AT = 6;
  const HOLD_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  const COURSES = [
    {
      id: 'CRS-104',
      title: 'Distributed Systems & Consensus Patterns',
      category: 'Systems & Code',
      instructor: 'Aravind Krishnan',
      updated: 'Dec 08, 2026',
      hours: 18.5,
      seatsLeft: 14,
      seatsTotal: 40,
      summary:
        'Reason about failure, ordering, and agreement in real clusters. You will implement a toy Raft log and break it on purpose.',
      modules: [
        { title: 'Clocks, ordering & failure models', detail: 'Lamport clocks, vector clocks, partial synchrony.', hours: 5.5 },
        { title: 'Raft from the log up', detail: 'Leader election, log replication, safety proofs in practice.', hours: 7 },
        { title: 'Operating consensus in production', detail: 'Membership changes, snapshots, and Jepsen-style testing.', hours: 6 },
      ],
    },
    {
      id: 'CRS-209',
      title: 'Design Systems & Accessible Token Architecture',
      category: 'Product Design',
      instructor: 'Meera Deshmukh',
      updated: 'Dec 10, 2026',
      hours: 12.0,
      seatsLeft: 6,
      seatsTotal: 30,
      summary:
        'Structure tokens so themes, density, and contrast requirements survive contact with a real product team.',
      modules: [
        { title: 'Primitive, semantic & component tokens', detail: 'Naming, aliasing, and avoiding token sprawl.', hours: 4 },
        { title: 'Contrast-safe color ramps', detail: 'APCA vs WCAG 2.x, building ramps that pass AA by default.', hours: 4.5 },
        { title: 'Shipping tokens across platforms', detail: 'Style Dictionary pipelines, versioning, and deprecation.', hours: 3.5 },
      ],
    },
    {
      id: 'CRS-312',
      title: 'Applied SQL Optimization & Query Execution Plans',
      category: 'Data & Logic',
      instructor: 'Siddharth Nair',
      updated: 'Dec 04, 2026',
      hours: 14.0,
      seatsLeft: 22,
      seatsTotal: 50,
      summary:
        'Read EXPLAIN ANALYZE output fluently and fix slow queries with indexes, rewrites, and statistics — not guesswork.',
      modules: [
        { title: 'Reading execution plans', detail: 'Scans, joins, cost estimates and where they lie.', hours: 4.5 },
        { title: 'Index design that pays off', detail: 'Composite, partial, and covering indexes on Postgres.', hours: 5 },
        { title: 'Rewrites & planner statistics', detail: 'CTEs, lateral joins, ANALYZE and extended stats.', hours: 4.5 },
      ],
    },
    {
      id: 'CRS-418',
      title: 'RFCs, Architecture Docs & Technical Clarity',
      category: 'Technical Writing',
      instructor: 'Kavita Subramanian',
      updated: 'Dec 11, 2026',
      hours: 8.5,
      seatsLeft: 9,
      seatsTotal: 25,
      summary:
        'Write design documents that get decisions made. Includes three peer-reviewed RFC drafts with line-level feedback.',
      modules: [
        { title: 'Framing the decision', detail: 'Context, constraints, and the one question your doc answers.', hours: 2.5 },
        { title: 'Alternatives & trade-off tables', detail: 'Presenting options honestly without burying the lede.', hours: 3 },
        { title: 'Review cycles that converge', detail: 'Running async review and closing open questions.', hours: 3 },
      ],
    },
  ];
  const COURSE_MAP = new Map(COURSES.map((course) => [course.id, course]));
  const TOTAL_HOURS = COURSES.reduce((sum, course) => sum + course.hours, 0);

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

  const cssEscape = (value) =>
    window.CSS && typeof window.CSS.escape === 'function'
      ? window.CSS.escape(value)
      : String(value).replace(/[^a-zA-Z0-9_-]/g, '\\$&');

  const slug = (value) => String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmtHours = (hours) => (Math.round(hours * 10) / 10).toFixed(1);
  const fmtGoalHours = (hours) => String(Math.round(hours * 10) / 10);

  const dateTimeFormat = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
  const fmtDateTime = (iso) => {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? '' : dateTimeFormat.format(date);
  };

  function makeHoldRef() {
    let out = 'HLD-';
    for (let i = 0; i < 6; i += 1) out += HOLD_CHARS[Math.floor(Math.random() * HOLD_CHARS.length)];
    return out;
  }

  function makeId(prefix) {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') return `${prefix}-${window.crypto.randomUUID()}`;
    return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  }

  /* Inline icons (Lucide-style paths) */
  const ICONS = {
    cap: '<path d="M12 4 2.5 8.5 12 13l9.5-4.5L12 4Z" stroke-linejoin="round"/><path d="M6.5 10.5v4.25c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3V10.5"/><path d="M21.5 8.5v5" stroke="var(--primary)"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    arrows: '<path d="m9 18-6-6 6-6"/><path d="m15 6 6 6-6 6"/>',
  };
  const icon = (name) =>
    `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;

  /* ------------------------------------------------------------------------
     State + localStorage
     ------------------------------------------------------------------------ */
  let storage = null;
  try {
    storage = window.localStorage;
    storage.setItem('__skillsphere_probe__', '1');
    storage.removeItem('__skillsphere_probe__');
  } catch (error) {
    storage = null;
  }

  /** Four realistic starter records: 2 enrollments (one still verifying) + 2 custom goals. */
  function createSeed() {
    const now = Date.now();
    const HOUR = 3600000;
    const MIN = 60000;
    const iso = (ms) => new Date(ms).toISOString();
    return {
      version: 1,
      enrollments: {
        'CRS-104': {
          status: 'confirmed',
          holdRef: 'HLD-4K7QX2',
          enrolledAt: iso(now - 3 * 24 * HOUR - 4 * HOUR),
          verifiedAt: iso(now - 3 * 24 * HOUR - 4 * HOUR + 2 * MIN),
          modulesDone: [true, false, false],
        },
        'CRS-418': {
          status: 'verifying',
          holdRef: 'HLD-9TM3RB',
          enrolledAt: iso(now - 25 * 1000),
          verifiedAt: null,
          modulesDone: [false, false, false],
        },
      },
      goals: [
        {
          id: 'goal-seed-rust',
          title: 'Rust ownership & lifetimes',
          category: 'Systems & Code',
          hours: 10,
          done: false,
          createdAt: iso(now - 2 * 24 * HOUR - 90 * MIN),
        },
        {
          id: 'goal-seed-vacuum',
          title: 'Postgres VACUUM & table bloat',
          category: 'Data & Logic',
          hours: 6,
          done: true,
          createdAt: iso(now - 6 * 24 * HOUR),
        },
      ],
    };
  }

  function isValidState(candidate) {
    if (!candidate || typeof candidate !== 'object' || candidate.version !== 1) return false;
    if (!candidate.enrollments || typeof candidate.enrollments !== 'object' || !Array.isArray(candidate.goals)) return false;
    const enrollmentsOk = Object.entries(candidate.enrollments).every(([id, record]) => {
      const course = COURSE_MAP.get(id);
      return (
        course &&
        record &&
        (record.status === 'verifying' || record.status === 'confirmed') &&
        typeof record.holdRef === 'string' &&
        typeof record.enrolledAt === 'string' &&
        Array.isArray(record.modulesDone) &&
        record.modulesDone.length === course.modules.length &&
        record.modulesDone.every((flag) => typeof flag === 'boolean')
      );
    });
    const goalsOk = candidate.goals.every(
      (goal) =>
        goal &&
        typeof goal.id === 'string' &&
        typeof goal.title === 'string' &&
        CATEGORIES.includes(goal.category) &&
        Number.isFinite(goal.hours) &&
        typeof goal.done === 'boolean',
    );
    return enrollmentsOk && goalsOk;
  }

  function loadState() {
    try {
      const raw = storage ? storage.getItem(STORAGE_KEY) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (isValidState(parsed)) return { state: parsed, seeded: false };
      }
    } catch (error) {
      /* corrupt JSON: fall through to the seed */
    }
    return { state: createSeed(), seeded: true };
  }

  function saveState() {
    try {
      if (storage) storage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      /* quota exceeded or blocked: keep running in memory */
    }
  }

  const loaded = loadState();
  let state = loaded.state;
  if (loaded.seeded) saveState();

  const ui = {
    query: '',
    filter: ALL,
    syllabusId: null,
    loading: true,
  };
  const verificationTimers = new Map();

  /* ------------------------------------------------------------------------
     Derived data
     ------------------------------------------------------------------------ */
  const seatsLeft = (id) => {
    const course = COURSE_MAP.get(id);
    return course ? course.seatsLeft - (state.enrollments[id] ? 1 : 0) : 0;
  };

  function courseStatus(id) {
    const record = state.enrollments[id];
    if (record) return record.status === 'verifying' ? 'Verifying' : 'Enrolled';
    const left = seatsLeft(id);
    if (left <= 0) return 'Full';
    return left <= FILLING_FAST_AT ? 'Filling Fast' : 'Open';
  }

  function visibleCourses() {
    const q = ui.query.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (ui.filter !== ALL && course.category !== ui.filter) return false;
      if (!q) return true;
      return [course.title, course.instructor, course.id, course.category].some((value) => value.toLowerCase().includes(q));
    });
  }

  const enrolledIds = () => Object.keys(state.enrollments);
  const enrolledHours = () => enrolledIds().reduce((sum, id) => sum + COURSE_MAP.get(id).hours, 0);
  const committedHours = () => enrolledHours() + state.goals.reduce((sum, goal) => sum + goal.hours, 0);

  /* ------------------------------------------------------------------------
     Element refs
     ------------------------------------------------------------------------ */
  const els = {
    searchInput: $('#track-search'),
    searchClear: $('#search-clear'),
    searchForm: $('#search-form'),
    filters: $('#filters'),
    resultCount: $('#result-count'),
    catalogGrid: $('#catalog-grid'),
    ledgerBody: $('#ledger-body'),
    learningPanel: $('#my-learning'),
    learningBody: $('#learning-body'),
    committed: $('#committed-hours'),
    statTracks: $('#stat-tracks'),
    statHours: $('#stat-hours'),
    statEnrolledHours: $('#stat-enrolled-hours'),
    statEnrolledCount: $('#stat-enrolled-count'),
    statProgress: $('#stat-progress'),
    statProgressFill: $('#stat-progress-fill'),
    compareAfter: $('#compare-after-body'),
    syllabusDialog: $('#syllabus-dialog'),
    syllabusEyebrow: $('#syllabus-eyebrow'),
    syllabusTitle: $('#syllabus-title'),
    syllabusBody: $('#syllabus-body'),
    syllabusFoot: $('#syllabus-foot'),
    goalDialog: $('#goal-dialog'),
    goalForm: $('#goal-form'),
    goalSubmit: $('#goal-submit'),
    toastRoot: $('#toast-root'),
    drawerRoot: $('#drawer-root'),
    drawer: $('#drawer'),
    menuBtn: $('#menu-btn'),
    drawerClose: $('#drawer-close'),
  };

  /* ------------------------------------------------------------------------
     Toasts (top-right)
     ------------------------------------------------------------------------ */
  const TOAST_ICONS = { success: 'checkCircle', info: 'info', error: 'alert' };
  const supportsPopover = typeof HTMLElement !== 'undefined' && typeof HTMLElement.prototype.showPopover === 'function';

  /** Re-open the popover so toasts always sit above any open modal <dialog>. */
  function raiseToastLayer() {
    if (!supportsPopover) return;
    try {
      if (els.toastRoot.matches(':popover-open')) els.toastRoot.hidePopover();
      els.toastRoot.showPopover();
    } catch (error) {
      /* popover unsupported or detached: toasts still render in normal flow */
    }
  }

  function dismissToast(node) {
    if (!node || node.dataset.leaving) return;
    node.dataset.leaving = '1';
    node.classList.add('is-leaving');
    window.setTimeout(() => {
      node.remove();
      if (supportsPopover && !els.toastRoot.children.length && els.toastRoot.matches(':popover-open')) {
        try {
          els.toastRoot.hidePopover();
        } catch (error) {
          /* ignore */
        }
      }
    }, prefersReducedMotion() ? 0 : 240);
  }

  function toast(type, title, message = '', duration = 4200) {
    const node = document.createElement('div');
    node.className = `toast toast-${type}`;
    node.innerHTML = `
      <span class="toast-icon">${icon(TOAST_ICONS[type] || 'info')}</span>
      <div class="toast-body">
        <p class="toast-title">${escapeHtml(title)}</p>
        ${message ? `<p class="toast-msg">${escapeHtml(message)}</p>` : ''}
      </div>
      <button type="button" class="toast-close" aria-label="Dismiss notification">${icon('x')}</button>`;

    let timer = window.setTimeout(() => dismissToast(node), duration);
    node.addEventListener('mouseenter', () => window.clearTimeout(timer));
    node.addEventListener('mouseleave', () => {
      timer = window.setTimeout(() => dismissToast(node), 1800);
    });
    $('.toast-close', node).addEventListener('click', () => {
      window.clearTimeout(timer);
      dismissToast(node);
    });

    els.toastRoot.appendChild(node);
    const live = $$('.toast', els.toastRoot).filter((item) => !item.dataset.leaving);
    if (live.length > 4) dismissToast(live[0]);
    raiseToastLayer();
  }

  /* ------------------------------------------------------------------------
     Clipboard
     ------------------------------------------------------------------------ */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* fall back to execCommand below */
    }
    try {
      const host = $('dialog[open]') || document.body;
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;';
      host.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  async function handleCopy(button) {
    const text = button.dataset.copy;
    if (!text) return;
    const ok = await copyText(text);
    if (ok) {
      button.classList.add('is-copied');
      window.setTimeout(() => button.classList.remove('is-copied'), 1200);
      toast('success', `Copied ${text}`, 'Paste it anywhere you need the reference.', 2400);
    } else {
      toast('error', 'Copy failed', 'Your browser blocked clipboard access. Select the text and copy it manually.');
    }
  }

  /* ------------------------------------------------------------------------
     Rendering
     ------------------------------------------------------------------------ */
  function badge(status) {
    return `<span class="badge badge-${slug(status)}"><span class="dot" aria-hidden="true"></span>${escapeHtml(status)}</span>`;
  }

  function idChip(id) {
    return `<button type="button" class="id-chip" data-action="copy" data-copy="${escapeHtml(id)}" aria-label="Copy course ID ${escapeHtml(id)}">${escapeHtml(id)}${icon('copy')}</button>`;
  }

  function enrollButton(course, focusKey) {
    const record = state.enrollments[course.id];
    if (record && record.status === 'verifying') {
      return `<button type="button" class="btn btn-primary is-busy" aria-disabled="true" aria-busy="true" data-focus-key="${focusKey}"><span class="spinner" aria-hidden="true"></span>Verifying…</button>`;
    }
    if (record) {
      return `<button type="button" class="btn btn-enrolled" data-action="toggle-enroll" data-id="${course.id}" data-focus-key="${focusKey}" aria-pressed="true" title="Click to unenroll">${icon('check')}Enrolled</button>`;
    }
    if (seatsLeft(course.id) <= 0) {
      return `<button type="button" class="btn btn-primary" disabled>Cohort full</button>`;
    }
    return `<button type="button" class="btn btn-primary" data-action="toggle-enroll" data-id="${course.id}" data-focus-key="${focusKey}" aria-pressed="false">Enroll in Track</button>`;
  }

  function renderCard(course) {
    const left = seatsLeft(course.id);
    const fill = ((course.seatsTotal - left) / course.seatsTotal) * 100;
    const enrolled = Boolean(state.enrollments[course.id]);
    return `
      <article class="card glass${enrolled ? ' is-enrolled' : ''}" aria-labelledby="${course.id}-title">
        <div class="card-top">
          <div class="card-meta">
            ${idChip(course.id)}
            <span class="cat">${escapeHtml(course.category)}</span>
            ${badge(courseStatus(course.id))}
          </div>
          <div>
            <h3 class="card-title" id="${course.id}-title">${escapeHtml(course.title)}</h3>
            <p class="card-sub">${escapeHtml(course.instructor)} · Updated ${escapeHtml(course.updated)}</p>
          </div>
        </div>
        <dl class="card-stats">
          <div>
            <dt>${icon('clock')}Duration</dt>
            <dd>${fmtHours(course.hours)} hrs</dd>
          </div>
          <div>
            <dt>${icon('users')}Seats left</dt>
            <dd>
              <span>${left}<span class="muted">/${course.seatsTotal}</span></span>
              <span class="meter" aria-hidden="true"><span style="width:${fill.toFixed(1)}%"></span></span>
            </dd>
          </div>
        </dl>
        <div class="card-actions">
          <button type="button" class="btn btn-outline" data-action="preview" data-id="${course.id}" data-focus-key="preview-${course.id}">Preview Syllabus</button>
          ${enrollButton(course, `enroll-${course.id}`)}
        </div>
      </article>`;
  }

  function renderSkeletonCards() {
    return Array.from({ length: 4 }, () => `
      <div class="sk-card glass" aria-hidden="true">
        <span class="skeleton sk-line sk-w-50"></span>
        <span class="skeleton sk-line lg sk-w-90"></span>
        <span class="skeleton sk-line lg sk-w-70"></span>
        <span class="skeleton sk-line sk-w-50"></span>
        <span class="skeleton sk-line sk-w-90" style="margin-top:auto"></span>
      </div>`).join('');
  }

  function renderControlBar(shown) {
    els.filters.innerHTML = [ALL, ...CATEGORIES]
      .map(
        (name) =>
          `<button type="button" class="chip" data-action="filter" data-filter="${escapeHtml(name)}" data-focus-key="filter-${slug(name)}" aria-pressed="${name === ui.filter}">${escapeHtml(name)}</button>`,
      )
      .join('');
    els.resultCount.innerHTML = ui.loading
      ? 'Loading tracks…'
      : `Showing <strong>${shown}</strong> of ${COURSES.length} tracks`;
  }

  function renderCatalog() {
    els.catalogGrid.setAttribute('aria-busy', String(ui.loading));
    if (ui.loading) {
      els.catalogGrid.innerHTML = renderSkeletonCards();
      renderControlBar(0);
      return;
    }
    const list = visibleCourses();
    renderControlBar(list.length);
    if (list.length === 0) {
      const q = ui.query.trim();
      els.catalogGrid.innerHTML = `
        <div class="empty glass">
          <p class="empty-title">${q ? `No tracks match “${escapeHtml(q)}”` : 'No tracks in this category'}</p>
          <p class="empty-text">Try a broader term, a course ID like CRS-312, or reset the category filter.</p>
          <button type="button" class="btn btn-outline" data-action="reset-filters" data-focus-key="reset-filters">Reset filters</button>
        </div>`;
      return;
    }
    els.catalogGrid.innerHTML = list.map(renderCard).join('');
  }

  function renderLedger() {
    els.ledgerBody.innerHTML = COURSES.map((course) => {
      const left = seatsLeft(course.id);
      return `
        <tr>
          <td class="td-id">${course.id}</td>
          <td>${escapeHtml(course.title)}</td>
          <td>${escapeHtml(course.instructor)}</td>
          <td class="num">${fmtHours(course.hours)}</td>
          <td class="num">${left}<span class="muted">/${course.seatsTotal}</span></td>
          <td>${badge(courseStatus(course.id))}</td>
        </tr>`;
    }).join('');
  }

  function renderLearningItemCourse(id, record) {
    const course = COURSE_MAP.get(id);
    const verifying = record.status === 'verifying';
    const done = record.modulesDone.filter(Boolean).length;
    const pct = (done / record.modulesDone.length) * 100;

    const refLine = verifying
      ? `<div class="hold-line"><span class="skeleton sk-ref" aria-hidden="true"></span><span>Verifying seat availability…</span></div>`
      : `<div class="hold-line"><span>Hold ref</span>
           <button type="button" class="ref-chip" data-action="copy" data-copy="${escapeHtml(record.holdRef)}" aria-label="Copy hold reference ${escapeHtml(record.holdRef)}">${escapeHtml(record.holdRef)}${icon('copy')}</button>
         </div>
         <p class="stamp">Enrolled ${fmtDateTime(record.enrolledAt)}${record.verifiedAt ? ` · Verified ${fmtDateTime(record.verifiedAt)}` : ''}</p>`;

    const checks = course.modules
      .map(
        (module, index) => `
        <label class="check">
          <input type="checkbox" data-change="module" data-id="${id}" data-index="${index}" data-focus-key="mod-${id}-${index}"${record.modulesDone[index] ? ' checked' : ''}${verifying ? ' disabled' : ''}>
          <span>${escapeHtml(module.title)}</span>
        </label>`,
      )
      .join('');

    return `
      <li class="learn-item">
        <div class="learn-top">
          <div class="learn-meta">
            <div class="learn-meta-row">
              ${idChip(id)}
              <span class="learn-hours">${fmtHours(course.hours)} hrs</span>
              ${badge(verifying ? 'Verifying' : 'Enrolled')}
            </div>
            <p class="learn-title">${escapeHtml(course.title)}</p>
          </div>
          <button type="button" class="icon-btn sm" data-action="unenroll" data-id="${id}" data-focus-key="unenroll-${id}">
            ${icon('x')}<span class="sr-only">Unenroll from ${escapeHtml(course.title)}</span>
          </button>
        </div>
        ${refLine}
        <div class="learn-progress">
          <div class="progress thin" role="progressbar" aria-label="${escapeHtml(course.title)} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <span>${done}/${record.modulesDone.length}</span>
        </div>
        <div class="checks">${checks}</div>
      </li>`;
  }

  function renderLearningItemGoal(goal) {
    return `
      <li class="learn-item">
        <div class="learn-top">
          <div class="learn-meta">
            <span class="learn-sub">Custom goal · ${escapeHtml(goal.category)} · ${fmtGoalHours(goal.hours)} hrs</span>
            <label class="check">
              <input type="checkbox" data-change="goal" data-id="${escapeHtml(goal.id)}" data-focus-key="goal-${escapeHtml(goal.id)}"${goal.done ? ' checked' : ''}>
              <span>${escapeHtml(goal.title)}</span>
            </label>
            ${goal.createdAt ? `<p class="stamp">Added ${fmtDateTime(goal.createdAt)}</p>` : ''}
          </div>
          <button type="button" class="icon-btn sm" data-action="remove-goal" data-id="${escapeHtml(goal.id)}" data-focus-key="remove-goal-${escapeHtml(goal.id)}">
            ${icon('x')}<span class="sr-only">Remove goal ${escapeHtml(goal.title)}</span>
          </button>
        </div>
      </li>`;
  }

  function renderLearning() {
    els.committed.textContent = fmtHours(committedHours());
    els.learningBody.setAttribute('aria-busy', String(ui.loading));

    if (ui.loading) {
      els.learningBody.innerHTML = `
        <div class="learn-item" aria-hidden="true">
          <span class="skeleton sk-line sk-w-30"></span>
          <span class="skeleton sk-line lg sk-w-90"></span>
          <span class="skeleton sk-line sk-w-70"></span>
          <span class="skeleton sk-line sk-w-50"></span>
        </div>`;
      return;
    }

    const courseRows = enrolledIds()
      .sort((a, b) => new Date(state.enrollments[b].enrolledAt) - new Date(state.enrollments[a].enrolledAt))
      .map((id) => renderLearningItemCourse(id, state.enrollments[id]));
    const goalRows = [...state.goals]
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
      .map(renderLearningItemGoal);

    if (courseRows.length + goalRows.length === 0) {
      els.learningBody.innerHTML = `
        <div class="learning-empty">
          <span class="empty-icon">${icon('book')}</span>
          <p class="empty-title">Your queue is empty</p>
          <p class="empty-text">Enroll in a track from the catalog, or add a goal you are working toward on your own.</p>
        </div>`;
      return;
    }
    els.learningBody.innerHTML = `<ul class="learn-list">${[...courseRows, ...goalRows].join('')}</ul>`;
  }

  function renderHero() {
    const hours = enrolledHours();
    const count = enrolledIds().length;
    const share = TOTAL_HOURS > 0 ? Math.min(100, (hours / TOTAL_HOURS) * 100) : 0;
    els.statTracks.textContent = String(COURSES.length);
    els.statHours.textContent = fmtHours(TOTAL_HOURS);
    els.statEnrolledHours.textContent = fmtHours(hours);
    els.statEnrolledCount.textContent = `${count} ${count === 1 ? 'track' : 'tracks'}`;
    els.statProgress.setAttribute('aria-valuenow', String(Math.round(share)));
    els.statProgressFill.style.width = `${share}%`;
  }

  let lastBadgeCount = null;
  function renderBadges() {
    const total = enrolledIds().length + state.goals.length;
    $$('[data-count]').forEach((node) => {
      node.textContent = String(total);
    });
    if (lastBadgeCount !== null && lastBadgeCount !== total) {
      $$('.count-badge').forEach((node) => {
        node.classList.remove('bump');
        void node.offsetWidth;
        node.classList.add('bump');
      });
    }
    lastBadgeCount = total;
  }

  function renderCompareAfter() {
    const ids = enrolledIds();
    const rows = [];
    ids.forEach((id) => {
      const record = state.enrollments[id];
      const course = COURSE_MAP.get(id);
      const done = record.modulesDone.filter(Boolean).length;
      const pct = (done / record.modulesDone.length) * 100;
      rows.push(`
        <div class="queue-row">
          <div class="queue-row-top"><span>${escapeHtml(course.title)}</span><span>${record.status === 'verifying' ? 'Verifying seat…' : `${done}/${record.modulesDone.length} modules`}</span></div>
          <div class="progress thin"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>`);
    });
    state.goals.forEach((goal) => {
      rows.push(`
        <div class="queue-row">
          <div class="queue-row-top"><span>${escapeHtml(goal.title)}</span><span>${goal.done ? 'Done' : `${fmtGoalHours(goal.hours)} hrs`}</span></div>
          <div class="progress thin"><div class="progress-fill" style="width:${goal.done ? 100 : 0}%"></div></div>
        </div>`);
    });
    const shown = rows.slice(0, 4).join('');
    const extra = rows.length > 4 ? `<p class="queue-note">+ ${rows.length - 4} more in My Learning</p>` : '';
    els.compareAfter.innerHTML = rows.length
      ? `<div class="queue-mini">
           <div class="queue-mini-head"><span class="muted">Committed this cohort</span><strong>${fmtHours(committedHours())} hrs</strong></div>
           ${shown}${extra}
           <p class="queue-note">Cohort starts Jan 12, 2027.</p>
         </div>`
      : `<div class="queue-mini"><p class="queue-note">Nothing queued yet. Enroll in a track and it shows up here with hours and progress.</p></div>`;
  }

  function renderSyllabus() {
    const course = COURSE_MAP.get(ui.syllabusId);
    if (!course) return;
    const record = state.enrollments[course.id];
    const left = seatsLeft(course.id);
    const verifying = record && record.status === 'verifying';
    const full = left <= 0 && !record;

    els.syllabusEyebrow.textContent = `${course.id} · ${course.category}`;
    els.syllabusTitle.textContent = course.title;
    els.syllabusBody.innerHTML = `
      <div class="syllabus">
        <p class="syllabus-summary">${escapeHtml(course.summary)}</p>
        <p class="syllabus-meta">Led by <strong>${escapeHtml(course.instructor)}</strong> · ${fmtHours(course.hours)} hrs total · Updated ${escapeHtml(course.updated)}</p>
        <ol class="modules">
          ${course.modules
            .map(
              (module, index) => `
            <li>
              <span class="mod-no">M${index + 1}</span>
              <div class="mod-text"><p>${escapeHtml(module.title)}</p><p>${escapeHtml(module.detail)}</p></div>
              <span class="mod-hours">${module.hours} hrs</span>
            </li>`,
            )
            .join('')}
        </ol>
      </div>`;

    let action;
    if (verifying) action = `<button type="button" class="btn btn-primary is-busy" aria-disabled="true" aria-busy="true" data-focus-key="dlg-enroll"><span class="spinner" aria-hidden="true"></span>Verifying…</button>`;
    else if (record) action = `<button type="button" class="btn btn-outline" data-action="toggle-enroll" data-id="${course.id}" data-focus-key="dlg-enroll">Unenroll</button>`;
    else if (full) action = `<button type="button" class="btn btn-primary" disabled>Cohort full</button>`;
    else action = `<button type="button" class="btn btn-primary" data-action="toggle-enroll" data-id="${course.id}" data-focus-key="dlg-enroll">Enroll in Track</button>`;

    els.syllabusFoot.innerHTML = `
      <span class="seats">${left} of ${course.seatsTotal} seats left</span>
      <button type="button" class="btn btn-outline" data-action="close-dialog">Close</button>
      ${action}`;
  }

  /** Run a render function and put keyboard focus back on the same logical control afterwards. */
  function preserveFocus(render) {
    const active = document.activeElement;
    const focusKey = active && active.dataset ? active.dataset.focusKey : null;
    render();
    if (focusKey && (!active || !active.isConnected)) {
      const next = document.querySelector(`[data-focus-key="${cssEscape(focusKey)}"]`);
      if (next && !next.disabled) {
        next.focus({ preventScroll: true });
      } else if (focusKey.startsWith('unenroll-') || focusKey.startsWith('remove-goal-')) {
        els.learningPanel.focus({ preventScroll: true });
      }
    }
  }

  /** Re-render everything that depends on state. */
  function renderAll() {
    preserveFocus(() => {
      renderHero();
      renderBadges();
      renderCatalog();
      renderLedger();
      renderLearning();
      renderCompareAfter();
      if (ui.syllabusId && els.syllabusDialog.open) renderSyllabus();
    });
  }

  /* ------------------------------------------------------------------------
     Enrollment workflow (with verification simulation)
     ------------------------------------------------------------------------ */
  function scheduleVerification(id, delay) {
    window.clearTimeout(verificationTimers.get(id));
    const timer = window.setTimeout(() => {
      verificationTimers.delete(id);
      const record = state.enrollments[id];
      if (!record || record.status !== 'verifying') return;
      record.status = 'confirmed';
      record.verifiedAt = new Date().toISOString();
      saveState();
      renderAll();
      toast('success', `Seat confirmed for ${id}`, `${COURSE_MAP.get(id).title} · hold ref ${record.holdRef}`);
    }, delay);
    verificationTimers.set(id, timer);
  }

  function resumeVerifications(firstLoad) {
    enrolledIds().forEach((id) => {
      if (state.enrollments[id].status === 'verifying') {
        scheduleVerification(id, firstLoad ? 2800 : 1200);
      }
    });
  }

  function enroll(id) {
    const course = COURSE_MAP.get(id);
    if (!course || state.enrollments[id]) return;
    if (seatsLeft(id) <= 0) {
      toast('error', 'Cohort full', `${id} has no seats left. Try another track.`);
      return;
    }
    state.enrollments[id] = {
      status: 'verifying',
      holdRef: makeHoldRef(),
      enrolledAt: new Date().toISOString(),
      verifiedAt: null,
      modulesDone: course.modules.map(() => false),
    };
    saveState();
    renderAll();
    toast('info', `Enrolled in ${id}`, 'Verifying seat availability…', 2600);
    scheduleVerification(id, 1500 + Math.round(Math.random() * 900));
  }

  function unenroll(id) {
    const course = COURSE_MAP.get(id);
    if (!course || !state.enrollments[id]) return;
    window.clearTimeout(verificationTimers.get(id));
    verificationTimers.delete(id);
    delete state.enrollments[id];
    saveState();
    renderAll();
    toast('info', `Unenrolled from ${id}`, 'Your seat has been released.');
  }

  function toggleEnroll(id) {
    if (state.enrollments[id]) unenroll(id);
    else enroll(id);
  }

  /* ------------------------------------------------------------------------
     Dialogs
     ------------------------------------------------------------------------ */
  function openSyllabus(id) {
    if (!COURSE_MAP.has(id)) return;
    ui.syllabusId = id;
    renderSyllabus();
    if (!els.syllabusDialog.open) els.syllabusDialog.showModal();
  }

  function closeDialogs() {
    $$('dialog[open]').forEach((dialog) => dialog.close());
  }

  els.syllabusDialog.addEventListener('close', () => {
    ui.syllabusId = null;
  });
  [els.syllabusDialog, els.goalDialog].forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  /* ------------------------------------------------------------------------
     Goal form: validation + submit simulation
     ------------------------------------------------------------------------ */
  const goalFields = {
    title: $('#goal-title'),
    category: $('#goal-category'),
    hours: $('#goal-hours'),
  };
  const goalMessages = {
    title: $('#goal-title-msg'),
    category: $('#goal-category-msg'),
    hours: $('#goal-hours-msg'),
  };
  const goalTouched = { title: false, category: false, hours: false };
  let goalSubmitting = false;

  function validateGoal() {
    const errors = {};
    const title = goalFields.title.value.trim();
    if (!title) errors.title = 'Give your goal a short title.';
    else if (title.length < 3) errors.title = 'Use at least 3 characters.';
    else if (title.length > 80) errors.title = 'Keep it under 80 characters.';
    else if (state.goals.some((goal) => goal.title.trim().toLowerCase() === title.toLowerCase())) {
      errors.title = 'You already have a goal with this title.';
    }

    if (!CATEGORIES.includes(goalFields.category.value)) errors.category = 'Choose a category.';

    const rawHours = goalFields.hours.value.trim();
    const hours = Number(rawHours);
    if (rawHours === '') errors.hours = 'Enter target hours.';
    else if (!Number.isFinite(hours)) errors.hours = 'Hours must be a number.';
    else if (hours < 1 || hours > 100) errors.hours = 'Target must be between 1 and 100 hours.';
    else if (Math.round(hours * 2) / 2 !== hours) errors.hours = 'Use half-hour steps, for example 2.5.';
    return errors;
  }

  function paintGoalField(key, errors) {
    const field = goalFields[key];
    const message = goalMessages[key];
    let fieldState = 'idle';
    if (goalTouched[key]) fieldState = errors[key] ? 'error' : 'valid';

    field.setAttribute('aria-invalid', String(fieldState === 'error'));
    if (fieldState === 'valid') field.dataset.state = 'valid';
    else delete field.dataset.state;

    message.classList.toggle('is-error', fieldState === 'error');
    message.classList.toggle('is-valid', fieldState === 'valid');
    if (fieldState === 'error') message.innerHTML = `${icon('alert')}<span>${escapeHtml(errors[key])}</span>`;
    else if (fieldState === 'valid') message.innerHTML = `${icon('checkCircle')}<span>Looks good</span>`;
    else message.textContent = message.dataset.hint || '';
  }

  function paintGoalForm() {
    const errors = validateGoal();
    Object.keys(goalFields).forEach((key) => paintGoalField(key, errors));
    return errors;
  }

  function resetGoalForm() {
    els.goalForm.reset();
    Object.keys(goalTouched).forEach((key) => {
      goalTouched[key] = false;
    });
    goalSubmitting = false;
    els.goalSubmit.disabled = false;
    els.goalSubmit.textContent = 'Add to My Learning';
    els.goalSubmit.removeAttribute('aria-busy');
    paintGoalForm();
  }

  function openGoalDialog() {
    closeDrawer(false);
    resetGoalForm();
    if (!els.goalDialog.open) els.goalDialog.showModal();
    goalFields.title.focus();
  }

  Object.entries(goalFields).forEach(([key, field]) => {
    const eventName = key === 'category' ? 'change' : 'input';
    field.addEventListener(eventName, () => {
      goalTouched[key] = true;
      paintGoalForm();
    });
    field.addEventListener('blur', () => {
      goalTouched[key] = true;
      paintGoalForm();
    });
  });

  els.goalDialog.addEventListener('close', resetGoalForm);

  els.goalForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (goalSubmitting) return;
    Object.keys(goalTouched).forEach((key) => {
      goalTouched[key] = true;
    });
    const errors = paintGoalForm();
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      goalFields[firstInvalid].focus();
      toast('error', 'Goal not added', 'Fix the highlighted fields and try again.');
      return;
    }

    const goal = {
      id: makeId('goal'),
      title: goalFields.title.value.trim(),
      category: goalFields.category.value,
      hours: Math.round(Number(goalFields.hours.value) * 10) / 10,
      done: false,
      createdAt: new Date().toISOString(),
    };

    goalSubmitting = true;
    els.goalSubmit.disabled = true;
    els.goalSubmit.setAttribute('aria-busy', 'true');
    els.goalSubmit.innerHTML = '<span class="spinner" aria-hidden="true"></span>Adding…';

    window.setTimeout(() => {
      if (!goalSubmitting || !els.goalDialog.open) return;
      state.goals.push(goal);
      saveState();
      els.goalDialog.close();
      renderAll();
      toast('success', 'Goal added', `${goal.title} · ${fmtGoalHours(goal.hours)} hrs added to My Learning.`);
    }, 650);
  });

  /* ------------------------------------------------------------------------
     Search + filters
     ------------------------------------------------------------------------ */
  function updateSearchClear() {
    els.searchClear.hidden = els.searchInput.value === '';
  }

  els.searchInput.addEventListener('input', () => {
    ui.query = els.searchInput.value;
    updateSearchClear();
    if (!ui.loading) {
      renderCatalog();
    }
  });
  els.searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && els.searchInput.value) {
      event.preventDefault();
      clearSearch();
    }
  });
  els.searchForm.addEventListener('submit', (event) => event.preventDefault());

  function clearSearch() {
    ui.query = '';
    els.searchInput.value = '';
    updateSearchClear();
    renderCatalog();
    els.searchInput.focus({ preventScroll: true });
  }

  function focusSearch() {
    closeDrawer(false);
    els.searchInput.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
    els.searchInput.focus({ preventScroll: true });
  }

  function resetFilters() {
    ui.query = '';
    ui.filter = ALL;
    els.searchInput.value = '';
    updateSearchClear();
    renderCatalog();
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    const tag = target && target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (target && target.isContentEditable)) return;
    if ($('dialog[open]') || els.drawerRoot.classList.contains('is-open')) return;
    event.preventDefault();
    focusSearch();
  });

  /* ------------------------------------------------------------------------
     Mobile drawer
     ------------------------------------------------------------------------ */
  function openDrawer() {
    els.drawerRoot.removeAttribute('inert');
    els.drawerRoot.classList.add('is-open');
    els.menuBtn.setAttribute('aria-expanded', 'true');
    els.drawerClose.focus({ preventScroll: true });
  }

  function closeDrawer(returnFocus = true) {
    if (!els.drawerRoot.classList.contains('is-open')) return;
    els.drawerRoot.classList.remove('is-open');
    els.drawerRoot.setAttribute('inert', '');
    els.menuBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus && els.menuBtn.offsetParent !== null) els.menuBtn.focus({ preventScroll: true });
  }

  document.addEventListener('keydown', (event) => {
    if (!els.drawerRoot.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDrawer();
      return;
    }
    if (event.key === 'Tab') {
      const focusable = $$('a[href], button:not([disabled])', els.drawer);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.matchMedia('(min-width: 768px)').addEventListener('change', (query) => {
    if (query.matches) closeDrawer(false);
  });

  /* ------------------------------------------------------------------------
     Before / After slider
     ------------------------------------------------------------------------ */
  const stage = $('#compare-stage');
  const handle = $('#compare-handle');
  const segBefore = $('#seg-before');
  const segAfter = $('#seg-after');
  const POS_MIN = 6;
  const POS_MAX = 94;
  let comparePos = 50;
  let snapTimer = 0;

  function setComparePos(value, snap = false) {
    comparePos = Math.min(POS_MAX, Math.max(POS_MIN, value));
    if (snap && !prefersReducedMotion()) {
      stage.classList.add('is-snapping');
      window.clearTimeout(snapTimer);
      snapTimer = window.setTimeout(() => stage.classList.remove('is-snapping'), 560);
    }
    stage.style.setProperty('--pos', `${comparePos}%`);
    handle.setAttribute('aria-valuenow', String(Math.round(comparePos)));
    let text = 'Half before, half after';
    if (comparePos >= 85) text = 'Showing the before view';
    else if (comparePos <= 15) text = 'Showing the after view';
    else if (comparePos > 55) text = 'Mostly before';
    else if (comparePos < 45) text = 'Mostly after';
    handle.setAttribute('aria-valuetext', text);
    segBefore.setAttribute('aria-pressed', String(comparePos >= 85));
    segAfter.setAttribute('aria-pressed', String(comparePos <= 15));
  }

  function posFromEvent(event) {
    const rect = stage.getBoundingClientRect();
    return rect.width > 0 ? ((event.clientX - rect.left) / rect.width) * 100 : 50;
  }

  let dragging = false;
  stage.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragging = true;
    stage.classList.add('is-dragging');
    stage.classList.remove('is-snapping');
    try {
      stage.setPointerCapture(event.pointerId);
    } catch (error) {
      /* pointer already released */
    }
    setComparePos(posFromEvent(event));
    handle.focus({ preventScroll: true });
  });
  stage.addEventListener('pointermove', (event) => {
    if (dragging) setComparePos(posFromEvent(event));
  });
  const endDrag = (event) => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');
    try {
      stage.releasePointerCapture(event.pointerId);
    } catch (error) {
      /* already released */
    }
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  handle.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 10 : 4;
    let next = null;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = comparePos - step;
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = comparePos + step;
    else if (event.key === 'Home') next = POS_MIN;
    else if (event.key === 'End') next = POS_MAX;
    if (next === null) return;
    event.preventDefault();
    setComparePos(next, true);
  });

  /* ------------------------------------------------------------------------
     Cursor beam + scroll progress
     ------------------------------------------------------------------------ */
  const heroWrap = $('#top');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let beamTarget = { x: 0, y: 0 };
  let beamCurrent = { x: 0, y: 0 };
  let beamFrame = 0;

  function stepBeam() {
    beamCurrent.x += (beamTarget.x - beamCurrent.x) * 0.16;
    beamCurrent.y += (beamTarget.y - beamCurrent.y) * 0.16;
    heroWrap.style.setProperty('--mx', `${beamCurrent.x.toFixed(1)}px`);
    heroWrap.style.setProperty('--my', `${beamCurrent.y.toFixed(1)}px`);
    const close = Math.abs(beamTarget.x - beamCurrent.x) < 0.5 && Math.abs(beamTarget.y - beamCurrent.y) < 0.5;
    beamFrame = close ? 0 : window.requestAnimationFrame(stepBeam);
  }

  heroWrap.addEventListener('pointermove', (event) => {
    if (!finePointer.matches || prefersReducedMotion() || event.pointerType !== 'mouse') return;
    const rect = heroWrap.getBoundingClientRect();
    beamTarget = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    if (!heroWrap.classList.contains('beam-live')) {
      beamCurrent = { ...beamTarget };
      heroWrap.classList.add('beam-live');
    }
    if (!beamFrame) beamFrame = window.requestAnimationFrame(stepBeam);
  });
  heroWrap.addEventListener('pointerleave', () => {
    heroWrap.classList.remove('beam-live');
  });

  const progressBar = $('#scroll-progress');
  let scrollQueued = false;
  function updateScrollProgress() {
    scrollQueued = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }
  window.addEventListener(
    'scroll',
    () => {
      if (scrollQueued) return;
      scrollQueued = true;
      window.requestAnimationFrame(updateScrollProgress);
    },
    { passive: true },
  );
  window.addEventListener('resize', updateScrollProgress, { passive: true });

  /* ------------------------------------------------------------------------
     Reset demo data
     ------------------------------------------------------------------------ */
  function resetDemo() {
    verificationTimers.forEach((timer) => window.clearTimeout(timer));
    verificationTimers.clear();
    closeDialogs();
    closeDrawer(false);

    state = createSeed();
    ui.query = '';
    ui.filter = ALL;
    els.searchInput.value = '';
    updateSearchClear();
    saveState();

    ui.loading = true;
    renderAll();
    window.setTimeout(() => {
      ui.loading = false;
      renderAll();
      resumeVerifications(true);
      toast('success', 'Demo data reset', 'Restored the 4 sample records.');
    }, prefersReducedMotion() ? 0 : 500);
  }

  /* ------------------------------------------------------------------------
     Global event delegation
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const { action, id } = target.dataset;

    switch (action) {
      case 'copy':
        handleCopy(target);
        break;
      case 'preview':
        openSyllabus(id);
        break;
      case 'toggle-enroll':
        toggleEnroll(id);
        break;
      case 'unenroll':
        unenroll(id);
        break;
      case 'remove-goal': {
        const goal = state.goals.find((item) => item.id === id);
        state.goals = state.goals.filter((item) => item.id !== id);
        saveState();
        renderAll();
        if (goal) toast('info', 'Goal removed', goal.title);
        break;
      }
      case 'filter':
        ui.filter = target.dataset.filter;
        preserveFocus(renderCatalog);
        break;
      case 'reset-filters':
        preserveFocus(resetFilters);
        break;
      case 'clear-search':
        clearSearch();
        break;
      case 'open-search':
        focusSearch();
        break;
      case 'open-goal':
        openGoalDialog();
        break;
      case 'open-drawer':
        openDrawer();
        break;
      case 'close-drawer':
        closeDrawer(target.tagName !== 'A');
        break;
      case 'close-dialog': {
        const dialog = target.closest('dialog');
        if (dialog) dialog.close();
        break;
      }
      case 'compare-snap':
        setComparePos(Number(target.dataset.pos), true);
        break;
      case 'reset-demo':
        resetDemo();
        break;
      default:
        break;
    }
  });

  document.addEventListener('change', (event) => {
    const input = event.target.closest('[data-change]');
    if (!input) return;
    const { id } = input.dataset;

    if (input.dataset.change === 'module') {
      const record = state.enrollments[id];
      const index = Number(input.dataset.index);
      if (!record || record.status !== 'confirmed' || !Number.isInteger(index) || index < 0 || index >= record.modulesDone.length) return;
      record.modulesDone[index] = input.checked;
      saveState();
      renderAll();
      const done = record.modulesDone.filter(Boolean).length;
      if (input.checked && done === record.modulesDone.length) {
        toast('success', 'Track complete', `${COURSE_MAP.get(id).title} — all modules done.`);
      }
    } else if (input.dataset.change === 'goal') {
      const goal = state.goals.find((item) => item.id === id);
      if (!goal) return;
      goal.done = input.checked;
      saveState();
      renderAll();
      if (goal.done) toast('success', 'Goal completed', goal.title, 2800);
    }
  });

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  $$('[data-icon]').forEach((node) => {
    node.innerHTML = icon(node.dataset.icon);
  });
  setComparePos(50);
  updateSearchClear();
  updateScrollProgress();
  renderAll();

  window.setTimeout(() => {
    ui.loading = false;
    renderAll();
    resumeVerifications(loaded.seeded);
  }, prefersReducedMotion() ? 0 : 650);
})();