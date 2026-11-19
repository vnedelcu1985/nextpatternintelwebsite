/*
 * Next Pattern Intel: page logic.
 * class Component holds the state and returns the values that fill the
 * {{holes}} in index.html (see renderVals). assets/js/runtime.js renders it.
 */
const PIECES = ['We don’t', 'hand you', 'answers.', 'We build', 'them', 'with you.'];
const NOTE_COL = [['#E98973', '#2B2B2B'], ['#D8D2C2', '#454545'], ['#454545', '#F9F7F0'], ['#D2E6D8', '#1E5F3B'], ['#FFFDF8', '#454545'], ['#278048', '#F9F7F0']];
const SLOT_XY = [[-1, -0.5], [0, -0.5], [1, -0.5], [-1, 0.5], [0, 0.5], [1, 0.5]];
const SCAT_WIDE = [[87, 52], [11, 18], [90, 84], [13, 52], [89, 17], [10, 85]];
const SCAT_NARROW = [[50, 87], [18, 12], [82, 88], [82, 12], [50, 14], [18, 86]];
const ROT_FREE = [-6, 5, -3, 7, -5, 4];
const ROT_HOME = [-1.2, 0.8, -0.6, 1, -0.8, 1.4];
const STEPS = [
  { title: 'Baseline', text: 'Understand where you are today: the current state, in your words and in the data.', color: '#454545' },
  { title: 'Principles', text: 'Agree the principles that will guide every decision, and tie them to the value your business delivers.', color: '#454545' },
  { title: 'Map the process', text: 'Map how the work, the information and the value flow: every step, handoff and decision. Not a value stream map, but a shared picture everyone can see themselves in.', color: '#278048' },
  { title: 'Deconstruct', text: 'Take the problem apart, with you in the room. Find the misalignment, the waste and the load.', color: '#9E5139' },
  { title: 'Reconstruct', text: 'Rebuild it together on the wall, testing ideas until the right approach holds.', color: '#278048', rethink: true },
  { title: 'Deliver', text: 'Focused delivery in short, agile sprints, with your team doing the work alongside us.', color: '#454545' },
  { title: 'Reflect', text: 'Measure what changed against the baseline, check the principles still hold, and decide what to take apart next.', color: '#454545' }
];
const BANDS = [
  { name: 'Strategic', speed: 'Moves quarterly. Hears the briefing', say: '“We’re going all in on AI.”', npiSpeed: 'Senses it as it happens', y: 0.125 },
  { name: 'Tactical', speed: 'Moves weekly. Hears the update', say: '“We need AI tools.”', npiSpeed: 'Senses it as it happens', y: 0.375 },
  { name: 'Operational', speed: 'Moves daily. Lives every signal', say: 'Rework, workarounds, delays', npiSpeed: 'Senses it, and shapes the response', y: 0.625 },
  { name: 'Foundational', speed: 'Slow to change, never settled', say: 'New tools on data that doesn’t match', npiSpeed: 'Every shift is visible', y: 0.875 }
];
const CASE_AI = [
  { stage: 'Strategic', who: 'The executive leader', dist: 'Three steps from the cause', off: 18, decision: true,
    usual: 'We’re going all in on AI.', usualNote: 'The result: no cost savings, nothing moves faster, and the same problems are still there, with new ones on top.',
    npi: 'Redesign the workflows and cut the waste first. Then bring in AI where it fits the work and the growth.', npiNote: 'The result: lower costs, faster work, and AI that takes weight off.' },
  { stage: 'Tactical', who: 'Directors and managers', dist: 'Two steps from the cause', off: 12,
    usual: 'We’re falling behind. We need AI tools to keep up.', usualChip: 'A tools problem',
    npi: 'The bottleneck isn’t the tools. It’s how the work flows.', npiChip: 'A workflow problem' },
  { stage: 'Operational', who: 'The teams doing the work', dist: 'One step from the cause', off: 6,
    usual: 'Everyone is stretched. Things take too long.',
    npi: 'Workflows don’t line up between teams. Handoffs stall, work gets redone, and waste is high.' },
  { stage: 'Foundational', who: 'Systems and information', dist: 'Where it starts', off: 0,
    usual: 'The same information lives in five places and never quite matches. The systems were built one fix at a time.',
    npi: 'The same information lives in five places and never quite matches. The systems were built one fix at a time.' }
];
const ROWS = [
  { D: 110, Wn: 90, hold: 70, sc: 2.1 },
  { D: 55, Wn: 34, hold: 0, sc: 1 },
  { D: 0, Wn: 1, hold: 0, sc: 0.42 },
  { D: 0, Wn: 1, hold: 0, sc: 2.1, f: true }
];
const VIS = 440, CAP = 1400;

const HERO_NOTES = {
  stuck: ['Revenue up, profit flat', 'Everyone at full capacity', 'Ten priorities, no focus', 'Workarounds everywhere', 'Decisions wait on one person'],
  grow: ['Grow without the waste', 'Where do we go next?', 'More output, same team', 'Not sure how to start', 'Growth that holds']
};
const HERO_LAYOUT = [
  { x: 8, y: 6, r: -4, bg: '#E98973', fg: '#2B2B2B', speed: 0.18, depth: 26 },
  { x: 38, y: 0, r: 3, bg: '#D8D2C2', fg: '#454545', speed: 0.1, depth: 14 },
  { x: 72, y: 12, r: -2, bg: '#454545', fg: '#F9F7F0', speed: 0.26, depth: 34 },
  { x: 20, y: 50, r: 5, bg: '#D2E6D8', fg: '#1E5F3B', speed: 0.06, depth: 10 },
  { x: 54, y: 54, r: -3, bg: '#FFFDF8', fg: '#454545', speed: 0.22, depth: 22 }
];
const HERO_LAYOUT_GROW = [
  { x: 20, y: 4, r: -3 }, { x: 48, y: -4, r: 4 }, { x: 75, y: 2, r: -2 }, { x: 28, y: 22, r: 3 }, { x: 60, y: 24, r: -4 }
];
const LENS = {
  stuck: {
    text: 'Work is slowing down, costs keep climbing, and every fix adds another layer. We find the waste and misalignment holding you in place, then clear a focused path forward.',
    hear: 'Stuck rarely looks like one big problem. It sounds like this.',
    foot: 'Stuck? Let’s find out why.',
    quotes: [
      '“Revenue is up. Profit isn’t.”',
      '“We hired more people, and everyone is still at full capacity.”',
      '“Everything is a priority, so nothing is.”',
      '“My best people are burning out on workarounds.”'
    ]
  },
  grow: {
    text: 'You’re ready for the next stage, but the next step isn’t clear. We help you find it and take it, without scaling the waste, so your processes, your people and your leadership can carry the growth.',
    hear: 'Ready to grow sounds different. It’s ambition, with a question underneath.',
    foot: 'Ready to grow? Let’s find the way.',
    quotes: [
      '“We want to grow without our costs growing at the same rate.”',
      '“We know it’s time to grow. We don’t know where to start.”',
      '“There’s waste in how we work, and I want it gone before we scale.”',
      '“We have options. We’re not sure which one to bet on.”'
    ]
  }
};
const WHO = [
  { title: 'Founders and CEOs', text: 'You own the outcome, and you feel the gap between the plan and the work.', color: '#454545' },
  { title: 'Growing companies', text: 'Typically $3–10M, growing faster than the systems underneath. Past the early stage, before the cracks become structural.', color: '#9E5139' },
  { title: 'Organizations facing change', text: 'A new technology like AI, a merger, new regulation. When the ground shifts, you need room to adapt.', color: '#278048' }
];
const SERVICES = [
  { title: 'Organizational alignment assessment', text: 'We look across your strategic, tactical, operational and foundational layers and the value they deliver, along with your people and your leadership, to find where alignment breaks down.', get: 'one clear picture, and what to fix first.', color: '#454545', photo: 'Walking the floor with the team', img: 'assets/img/service-assessment.jpg', tint: '#D8D2C2', side: 'Both sides of the gap', sideC: '#454545' },
  { title: 'Leadership alignment', text: 'Our core work. One-on-one coaching that aligns how leaders lead with where the organization is going.', get: 'leaders who can carry the change.', color: '#9E5139', photo: 'A one-on-one coaching conversation', img: 'assets/img/service-leadership.jpg', tint: '#F0C2B4', side: 'The leader’s side', sideC: '#9E5139' },
  { title: 'Process mapping and waste reduction', text: 'We map how the work, the information and the value really flow, with the people who do it, and cut the steps that add nothing.', get: 'capacity freed up and money recovered.', color: '#278048', photo: 'Mapping the process together at the whiteboard', img: 'assets/img/service-process.jpg', tint: '#D9EBDF', side: 'The organization’s side', sideC: '#278048' },
  { title: 'Focused delivery', text: 'A few clear principles, tied to the value your business delivers, put into practice in short cycles with your team.', get: 'change that shows up in the work.', color: '#454545', photo: 'The team working through a sprint review', img: 'assets/img/service-delivery.jpg', tint: '#C2D6C3', side: 'The organization’s side', sideC: '#278048' },
  { title: 'Strategic foresight', text: 'When things are going well is the time to look ahead. We read the early signals, explore the futures that could unfold, and build the capacity to respond before change arrives.', get: 'options ready before you need them.', color: '#8A6A2F', photo: 'Looking out through a stone archway at rolling hills in morning light', img: 'assets/img/service-foresight.jpg', art: 'radial-gradient(circle at 50% 100%, #E2B970 0 13%, rgba(226,185,112,0.5) 13.4% 24%, rgba(226,185,112,0.28) 24.4% 37%, rgba(226,185,112,0.14) 37.4% 52%, transparent 52.4%), repeating-linear-gradient(0deg, rgba(138,106,47,0.10) 0 1px, transparent 1px 26px)', tint: '#F1E3C2', side: 'Looking ahead', sideC: '#8A6A2F' }
];
const FLOW = [
  { t: 'Request comes in', v: true },
  { t: 'Logged in a spreadsheet', v: false },
  { t: 'Emailed to a manager', v: false },
  { t: 'Checked against policy', v: true },
  { t: 'Printed for signature', v: false },
  { t: 'Signed and scanned', v: false },
  { t: 'Approved', v: true },
  { t: 'Re-keyed into the system', v: false },
  { t: 'Approved again', v: false },
  { t: 'Delivered', v: true }
];
const PRINCIPLES = [
  { title: 'Everything is connected', text: 'A change in one layer moves every other. We map the connections before we touch the parts.', icon: 'M14 18 L46 14 L32 46 Z M18 18 a4 4 0 1 1 -8 0 a4 4 0 1 1 8 0 M50 14 a4 4 0 1 1 -8 0 a4 4 0 1 1 8 0 M36 46 a4 4 0 1 1 -8 0 a4 4 0 1 1 8 0', color: '#E98973' },
  { title: 'Listen to the signals', text: 'Living systems sense before they respond. We start with what the people closest to the work already know.', icon: 'M4 38 C12 38 14 20 22 20 C30 20 30 48 38 48 C46 48 48 30 60 30', color: '#278048' },
  { title: 'Close the loop', text: 'Every change gets feedback from the people it touches, soon enough to adjust.', icon: 'M50 34 A18 18 0 1 1 40 17 M38 8 L41 17 L32 20', color: '#E98973' },
  { title: 'Create conditions, not control', text: 'You can’t command a living system to grow. We build clarity, capacity and trust, and let people take it from there.', icon: 'M32 56 L32 30 M32 36 C23 36 17 30 17 21 C26 21 32 27 32 36 M32 30 C32 21 38 15 47 15 C47 24 41 30 32 30', color: '#278048' },
  { title: 'Leave room for what emerges', text: 'Slack isn’t waste. The capacity you protect today is how you adapt tomorrow.', icon: 'M26 32 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M16 32 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0 M6 32 a26 26 0 1 0 52 0', color: '#E98973' }
];
const MX_LEAD = [
  ['Directing', 'tells people what to do and keeps control of decisions'],
  ['Managing', 'builds structure, process and routines so work runs reliably'],
  ['Engaging', 'involves people in decisions and in setting direction'],
  ['Empowering', 'develops others and gives them room to lead'],
  ['Inspiring', 'leads through purpose and example']
];
const MX_ORG = [
  ['Controlled', 'runs top-down on rules, and people wait to be told', 'Compliance'],
  ['Structured', 'runs on clear roles, processes and standards', 'Consistency'],
  ['Collaborative', 'works across silos toward shared goals', 'Ownership'],
  ['Empowered', 'makes decisions close to the work, and teams own the results', 'Performance'],
  ['Self-improving', 'builds improvement into how the work gets done', 'Culture of excellence']
];
const MX_TEXT = {
  leadFar: { feels: 'Frustrated. They can see where the organization should go, but every push meets friction, so they end up doing the work themselves.', senses: 'Whiplash. New direction keeps arriving before the systems, skills and capacity exist to carry it. People nod, then fall back to the old way.', challenge: 'The vision outruns the organization’s capacity. Change gets announced, not absorbed, and the load lands on people who were already full.', start: 'build the organization’s capacity to catch up: map the work, take out the waste, and set a pace the system can hold.' },
  leadNear: { feels: 'Impatient, but hopeful. Progress is real, just slower than they’d like.', senses: 'Stretched. Willing, but asked to move a little faster than their tools and habits allow.', challenge: 'A healthy tension that turns into strain if the leader adds the next change before the last one has settled.', start: 'focus the next step: fewer priorities, finished properly, so the organization levels up and the gap closes.' },
  alignedLow: { feels: 'In control, because everything goes through them.', senses: 'Safe, but dependent. Decisions wait for the top.', challenge: 'Stable, but stuck. Nothing grows beyond what the leader can personally carry.', start: 'grow both together: build shared ownership in the organization while the leader learns to let go.' },
  alignedMid: { feels: 'Connected. The team is engaged and working together.', senses: 'Involved and trusted.', challenge: 'Good alignment that can quietly plateau. Growth needs both sides to take the next step together.', start: 'pick one stretch move for the leader and one for the organization, and pace them together.' },
  alignedHigh: { feels: 'Free to look ahead instead of managing the day to day.', senses: 'Trusted to own the work and improve it as they go.', challenge: 'Success can hide new signals. Staying here takes deliberate attention, especially when something unexpected arrives.', start: 'keep the signals flowing and the load light, so there’s room for what emerges.' },
  orgNear: { feels: 'A little behind. Sometimes surprised by what the team has already decided.', senses: 'Ready for more trust than they’re getting. Some decisions take longer than they need to.', challenge: 'Good people start working around the leader, and approval becomes the bottleneck.', start: 'coach the leader to step up a level, and hand over the decisions the organization is ready to own.' },
  orgFar: { feels: 'Out of step. Managing what used to need managing, and controlling what no longer needs it.', senses: 'Held back. Capable teams wait for permission, and the best people start to leave.', challenge: 'The leader becomes the ceiling. Capacity the organization has built goes unused, and that waste is invisible from the top.', start: 'leadership alignment first: one-on-one coaching so the leader can lead the organization they actually have.' }
};
const LEAD = ['Directing', 'Managing', 'Engaging', 'Empowering', 'Inspiring'];
const ORG = ['Controlled', 'Structured', 'Collaborative', 'Empowered', 'Self-improving'];

const TABS = [
  { key: 'what', label: 'What we do' },
  { key: 'how', label: 'How we work' },
  { key: 'events', label: 'Events' },
  { key: 'contact', label: 'Let’s talk' }
];
const CONTACT_EMAIL = 'info@nextpatternintel.com';
const NEXT_STEPS = [
  { n: '01', t: 'We read your note', d: 'Reviewed directly by our principals, never routed to a sales rep.' },
  { n: '02', t: 'A 30-minute working conversation', d: 'No slide deck. We listen to where the friction or growth bottleneck sits.' },
  { n: '03', t: 'A clear first move', d: 'You leave with an honest read on whether a diagnostic, the Sensing & Shaping Series or the Dialogue Series fits.' }
];
const MSG_HINT = {
  stuck: 'For example: revenue is up, but decisions stall between layers and margins keep shrinking.',
  grow: 'For example: we’re scaling fast and want to clear operational bottlenecks before we add headcount.',
  dialogue: 'For example: I’d like to hear about upcoming executive Dialogue Series dates.',
  workshop: 'For example: we’re planning a leadership offsite and want to map how our teams work together.'
};

const UPCOMING = [
  { date: '[Date]', kind: 'Dialogue Series', topic: '[Topic of the conversation]', place: '[City]', reason: 'dialogue' },
  { date: '[Date]', kind: 'Sensing & Shaping Series', topic: '[Session theme]', place: '[City]', reason: 'workshop' },
  { date: '[Date]', kind: 'Dialogue Series', topic: '[Topic of the conversation]', place: '[City]', reason: 'dialogue' }
];
const REASONS = [
  { key: 'stuck', label: 'We’re stuck' },
  { key: 'grow', label: 'We’re ready to grow' },
  { key: 'dialogue', label: 'The Dialogue Series' },
  { key: 'workshop', label: 'The Sensing & Shaping Series' },
  { key: 'other', label: 'Something else' }
];
const FIELDS = [
  { name: 'name', label: 'Your name', type: 'text', auto: 'name' },
  { name: 'email', label: 'Email', type: 'email', auto: 'email' },
  { name: 'org', label: 'Organization', type: 'text', auto: 'organization' },
  { name: 'role', label: 'Role', type: 'text', auto: 'organization-title' }
];
class Component extends DCLogic {
  componentDidMount() {
    this._reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this._onResize = () => { this.measureSoon(); this.sizeNet(); this._parDirty = true; this.parallaxSoon(); this.measureHero(); };
    window.addEventListener('resize', this._onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { this.measureSoon(); this.measureHero(); });
    this.setState({ tab: 'what', lens: 'stuck', flow: 'asis', closed: !!this._reduce });
    if (!this._reduce) this._t = setTimeout(() => this.setState({ closed: true }), 350);
    this._onScroll = () => {
      const y = window.scrollY, dy = y - (this._lastY || 0); this._lastY = y;
      const st = this.state || {};
      const sc = st.scrolled ? y > 16 : y > 54;
      let hide = !!st.hideHead;
      if (window.innerWidth < 760 && !st.menuOpen) { if (y > 90 && dy > 4) hide = true; else if (dy < -4 || y <= 90) hide = false; } else hide = false;
      if (sc !== !!st.scrolled || hide !== !!st.hideHead) this.setState({ scrolled: sc, hideHead: hide });
      this.parallaxSoon();
    };
    this._onMouse = (e) => { this._mx = (e.clientX / window.innerWidth - 0.5) * 2; this._my = (e.clientY / window.innerHeight - 0.5) * 2; this.parallaxSoon(); };
    if (!this._reduce) window.addEventListener('mousemove', this._onMouse, { passive: true });
    window.addEventListener('scroll', this._onScroll, { passive: true });
    this._onTrack = this._onTrack || ((e) => { const t = e.target; if (t && t.hasAttribute && t.hasAttribute('data-track')) { const sec = t.closest('[data-hs]'); if (sec) this.hsTint(sec, t, t.scrollLeft / Math.max(1, t.scrollWidth - t.clientWidth)); } });
    document.addEventListener('scroll', this._onTrack, { passive: true, capture: true });
    this._onKey = this._onKey || ((e) => { const st = this.state || {}; if (e.key === 'Escape' && (st.menuOpen || st.posterOpen)) this.setState({ menuOpen: false, posterOpen: false }); });
    document.addEventListener('keydown', this._onKey);
    setTimeout(() => this.parallaxSoon(), 50);
  }
  lvIdx() { const t = this._lv; return t && t.clientWidth ? Math.round(t.scrollLeft / t.clientWidth) : 0; }
  lvGo(i) {
    const t = this._lv; if (!t) return;
    t.scrollTo({ left: i * t.clientWidth, behavior: this._reduce ? 'auto' : 'smooth' });
  }
  lvAttach(el) {
    if (el === this._lv) return;
    if (this._lv && this._lvOff) this._lvOff();
    this._lv = el; this._lvOff = null;
    if (!el) return;
    const last = PRINCIPLES.length;
    const sync = () => {
      const i = Math.min(last, this.lvIdx()), sec = el.parentElement;
      if (sec && sec.getAttribute('data-i') !== String(i)) {
        sec.setAttribute('data-i', String(i));
        const sp = sec.querySelector('[data-lv-spine]');
        if (sp) sp.setAttribute('aria-label', i === 0 ? 'Show our principles' : i === last ? 'Back to the start' : 'Next principle');
      }
    };
    const wheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY) || window.innerWidth <= 700) return;
      const now = Date.now();
      if (this._lvLock && now < this._lvLock) return;
      const sec = el.parentElement, r = sec.getBoundingClientRect(), vh = window.innerHeight;
      if (r.top > vh * 0.35 || r.bottom < vh * 0.65) return;
      const i = this.lvIdx(), down = e.deltaY > 0;
      if ((down && i < last) || (!down && i > 0)) {
        this._lvLock = now + 600;
        this.lvGo(down ? i + 1 : i - 1);
      }
    };
    el.addEventListener('wheel', wheel, { passive: true });
    el.addEventListener('scroll', sync, { passive: true });
    sync();
    this._lvOff = () => { el.removeEventListener('wheel', wheel); el.removeEventListener('scroll', sync); };
  }
  measureHero() {
    const b = this._heroBox, w = this._stuckWrapEl;
    if (!b || !b.isConnected) return;
    const st = this.state || {};
    const prev = st.heroM || {};
    const r = b.getBoundingClientRect();
    let sr = prev.sr;
    if (w && w.isConnected) { const q = w.getBoundingClientRect(); sr = q.right - r.left; }
    const clientW = typeof document !== 'undefined' && document.documentElement ? document.documentElement.clientWidth : window.innerWidth;
    const m = { cl: Math.round(r.left), sr: Math.round(sr || 620), bw: Math.round(r.width), vw: Math.round(clientW) };
    if (m.cl !== prev.cl || m.sr !== prev.sr || m.bw !== prev.bw || m.vw !== prev.vw) this.setState({ heroM: m });
  }
  setupReveal(el) {
    if (this._revealRoot === el) return;
    this._revealRoot = el;
    if (this._ro) this._ro.disconnect();
    if (this._mo) this._mo.disconnect();
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window) || !('MutationObserver' in window)) return;
    el.setAttribute('data-anim', '');
    this._ro = new IntersectionObserver((en) => {
      en.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute('data-in', ''); this._seen.add(e.target); this._ro.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    if (!this._seen) this._seen = new WeakSet();
    const scan = () => el.querySelectorAll('.np-h:not([data-in]), .np-s:not([data-in])').forEach((n) => {
      if (this._seen.has(n)) { n.setAttribute('data-in', ''); return; }
      if (n.__npObs !== this._ro) { n.__npObs = this._ro; this._ro.observe(n); }
    });
    scan();
    this.parallaxSoon();
    this._mo = new MutationObserver(() => { this._parDirty = true; clearTimeout(this._scanT); this._scanT = setTimeout(() => { scan(); this.parallaxSoon(); }, 30); });
    this._mo.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-in'] });
  }
  parallaxSoon() {
    if (this._parRaf) return;
    this._parRaf = requestAnimationFrame(() => { this._parRaf = null; this.hscroll(); if (!this._reduce) this.parallax(); });
  }
  hscroll() {
    const root = this._revealRoot || this._root; if (!root) return;
    const vw = window.innerWidth, vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight;
    root.querySelectorAll('[data-hs]').forEach((sec) => {
      const track = sec.querySelector('[data-track]'); if (!track) return;
      const pin = !this._reduce && vw >= 900 && vh >= 560 && vh < 1600 && docH > vh + 400;
      const mode = pin ? 'pin' : 'swipe';
      if (sec.getAttribute('data-mode') !== mode) sec.setAttribute('data-mode', mode);
      if (!pin) { if (sec.style.height) sec.style.height = ''; if (track.style.transform) track.style.transform = ''; this.hsTint(sec, track, track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth)); return; }
      const extra = Math.max(0, track.scrollWidth - vw);
      const h = (vh + extra) + 'px';
      if (sec.style.height !== h) sec.style.height = h;
      const r = sec.getBoundingClientRect();
      const pr = Math.min(1, Math.max(0, -r.top / Math.max(1, extra)));
      track.style.transform = `translate3d(${(-pr * extra).toFixed(1)}px, 0, 0)`;
      const bar = sec.querySelector('[data-hs-bar]'); if (bar) bar.style.transform = `scaleX(${pr.toFixed(3)})`;
      this.hsTint(sec, track, pr);
    });
  }
  hsTint(sec, track, pr) {
    if (!sec.hasAttribute('data-hs-tint')) return;
    const cols = Array.prototype.map.call(track.querySelectorAll('[data-bg]'), (n) => n.getAttribute('data-bg')).filter(Boolean);
    if (!cols.length) return;
    const f = Math.min(1, Math.max(0, pr)) * (cols.length - 1), i = Math.floor(f), t = f - i;
    const hx = (c) => [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16));
    const a = hx(cols[i]), b = hx(cols[Math.min(cols.length - 1, i + 1)]);
    const e = t * t * (3 - 2 * t);
    const rgb = a.map((v, k) => Math.round(v + (b[k] - v) * e));
    const bg = `rgb(${rgb.join(',')})`;
    if (sec.style.backgroundColor !== bg) sec.style.backgroundColor = bg;
  }
  parallax() {
    const root = this._revealRoot; if (!root) return;
    if (!this._parEls || this._parDirty) {
      const list = [];
      root.querySelectorAll('[data-speed]').forEach((n) => list.push([n, parseFloat(n.getAttribute('data-speed')) || 0, parseFloat(n.getAttribute('data-depth')) || 0]));
      root.querySelectorAll('[data-par]').forEach((g) => Array.prototype.forEach.call(g.children, (c, i) => list.push([c, [0.06, -0.03, 0.04, -0.05][i % 4], 0])));
      this._parEls = list; this._parDirty = false;
    }
    const vh = window.innerHeight, mx = this._mx || 0, my = this._my || 0;
    const updates = [];
    for (let i = 0; i < this._parEls.length; i++) {
      const o = this._parEls[i], n = o[0];
      if (!n.isConnected) continue;
      const r = n.getBoundingClientRect();
      const y0 = r.top - (n.__py || 0);
      if (y0 > vh + 300 || y0 + r.height < -300) continue;
      const c = y0 + r.height / 2 - vh / 2;
      const y = -c * o[1] + my * o[2] * 0.6, x = mx * o[2];
      updates.push([n, y, `${x.toFixed(1)}px ${y.toFixed(1)}px`]);
    }
    for (let j = 0; j < updates.length; j++) {
      const u = updates[j];
      u[0].__py = u[1];
      u[0].style.translate = u[2];
    }
  }
  startDrag(i, e) {
    const st = this.state || {};
    if ((st.placed || [])[i] || !this._board) return;
    const rect = this._board.getBoundingClientRect();
    const el = e.currentTarget;
    const nw = el ? el.offsetWidth : 160, nh = el ? el.offsetHeight : 140;
    const narrow = rect.width < 760;
    const scat = narrow ? SCAT_NARROW : SCAT_WIDE;
    const base = (st.free || [])[i] || scat[i];
    const start = { x: e.clientX, y: e.clientY };
    let moved = false;
    const move = (ev) => {
      const dx = ev.clientX - start.x, dy = ev.clientY - start.y;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true;
      ev.preventDefault();
      this.setState({ drag: { i: i, x: base[0] + dx / rect.width * 100, y: base[1] + dy / rect.height * 100 } });
    };
    const up = (ev) => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      if (!moved) return;
      this._dragged = true;
      setTimeout(() => { this._dragged = false; }, 50);
      const px = base[0] / 100 * rect.width + ev.clientX - start.x, py = base[1] / 100 * rect.height + ev.clientY - start.y;
      const sx = rect.width / 2 + SLOT_XY[i][0] * (nw + 18), sy = rect.height / 2 + SLOT_XY[i][1] * (nh + 18);
      const s2 = this.state || {};
      if (Math.hypot(px - sx, py - sy) < Math.max(60, nw * 0.6)) {
        const n = (s2.placed || []).slice(); n[i] = true;
        this.setState({ placed: n, drag: null });
      } else {
        const f = (s2.free || []).slice(); f[i] = [Math.max(4, Math.min(96, px / rect.width * 100)), Math.max(6, Math.min(94, py / rect.height * 100))];
        this.setState({ free: f, drag: null });
      }
    };
    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', up);
  }
  componentWillUnmount() { window.removeEventListener('scroll', this._onScroll); document.removeEventListener('scroll', this._onTrack, true); document.removeEventListener('keydown', this._onKey); clearTimeout(this._copyT); window.removeEventListener('mousemove', this._onMouse); cancelAnimationFrame(this._parRaf); if (this._ro) this._ro.disconnect(); if (this._mo) this._mo.disconnect(); clearTimeout(this._w1); clearTimeout(this._w2); clearTimeout(this._t); if (this._io) this._io.disconnect(); if (this._nio) this._nio.disconnect(); this.stopNet(); clearTimeout(this._intro); window.removeEventListener('resize', this._onResize); if (this._lvOff) this._lvOff(); }

  startNet() {
    if (this._netRaf || !this._cv) return;
    if (!this.sig) {
      this.sig = { raw: [], spike: [], since: 0 };
      for (let i = 0; i < 1300; i++) this.pushSample();
    }
    this._lastNetT = 0;
    this._netAcc = 0;
    const INTERVAL = 50; // 50ms per sample (20 samples/sec = 1/3rd of 60 FPS speed)
    const loop = (t) => {
      this._netRaf = requestAnimationFrame(loop);
      if (!this._reduce) {
        if (!this._lastNetT) this._lastNetT = t;
        const dt = Math.min(100, t - this._lastNetT);
        this._lastNetT = t;
        this._netAcc = (this._netAcc || 0) + dt;
        while (this._netAcc >= INTERVAL) {
          this.pushSample();
          this._netAcc -= INTERVAL;
        }
      }
      this.drawNet(t || 0, (this._netAcc || 0) / INTERVAL);
    };
    this._netRaf = requestAnimationFrame(loop);
  }
  stopNet() { cancelAnimationFrame(this._netRaf); this._netRaf = null; }
  sizeNet() {
    const cv = this._cv; if (!cv) return;
    const rc = cv.getBoundingClientRect(); const d = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.max(1, Math.round(rc.width * d)); cv.height = Math.max(1, Math.round(rc.height * d)); this._d = d;
  }
  pushSample() {
    const g = this.sig;
    if (!g.fs) { g.fs = []; g.f = 0.35; g.fw = 0; g.fw1 = 0; g.fsince = 70; g.load = 0; g.mini = 0; g.seq = 0; }
    const seq = g.seq++;
    const idx = g.raw.length;
    let v = 0.2 + 0.06 * Math.sin(seq / 37) + 0.04 * Math.sin(seq / 9.1) + (Math.random() - 0.5) * 0.16;
    g.fsince++;
    if (!g.left && g.fsince > 95 && (Math.random() < 0.012 || g.fsince > 190)) {
      let nf = g.f;
      while (Math.abs(nf - g.f) < 0.2) nf = 0.18 + Math.random() * 0.64;
      g.f = nf; g.fsince = 0; g.left = 16; g.spike.push(idx); g.load = 0.22;
    }
    if (g.left) { const k = 16 - g.left; v += 0.66 * (1 - Math.abs(k - 7.5) / 8.5); g.left--; }
    if (!g.mini && Math.random() < 0.06) g.mini = 6;
    if (g.mini) { const k = 6 - g.mini; v += 0.3 * (1 - Math.abs(k - 2.5) / 3.5); g.mini--; }
    v += g.load; g.load *= 0.985;
    g.fw1 = (g.fw1 || 0) * 0.9 + (Math.random() - 0.5) * 0.01;
    g.fw = (g.fw || 0) * 0.85 + g.fw1 * 0.15;
    const wob = 0.028 * Math.sin(seq / 24) + 0.014 * Math.sin(seq / 12) + g.fw;
    g.raw.push(Math.max(0, Math.min(1, v)));
    g.fs.push(Math.max(0.04, Math.min(0.96, g.f + wob)));
    if (g.raw.length > CAP) { const cut = g.raw.length - CAP; g.raw.splice(0, cut); g.fs.splice(0, cut); g.spike = g.spike.map((x) => x - cut).filter((x) => x >= 0); }
  }
  drawNet(t, frac = 0) {
    const cv = this._cv; if (!cv || !this.sig) return;
    const ctx = cv.getContext('2d'); const W = cv.width, H = cv.height, d = this._d || 1;
    const npi = !!(this.state || {}).npi;
    const raw = this.sig.raw, n = raw.length;
    if (!this._pre || this._pre.length < n + 1) this._pre = new Float64Array(CAP + 2);
    const pre = this._pre;
    pre[0] = 0;
    for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + raw[i];
    const mean = (a, b) => { a = Math.max(0, a); b = Math.min(n - 1, b); return b < a ? raw[Math.max(0, Math.min(n - 1, b))] : (pre[b + 1] - pre[a]) / (b - a + 1); };
    const N = ROWS.length, last = N - 1;
    const off = 124 * d, span = W - off - 12 * d, rowH = H / N, pad = rowH * 0.16;
    const winOf = (R) => Math.max(20, Math.round(VIS * (npi && !R.f ? ROWS[2].sc : R.sc)));
    const fs = this.sig.fs || [];
    const val = (R, s) => {
      if (R.f) return fs[Math.max(0, Math.min(fs.length - 1, s))] || 0;
      const p = npi ? { D: 0, Wn: 1, hold: 0 } : R;
      let t = s - p.D;
      if (p.hold) t = t - ((t % p.hold) + p.hold) % p.hold;
      return mean(t - p.Wn + 1, t);
    };
    const yOf = (L, v) => L * rowH + pad + (rowH - 2 * pad) * (1 - v);
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(69,69,69,0.12)'; ctx.lineWidth = d; ctx.setLineDash([4 * d, 6 * d]);
    for (let L = 1; L < N; L++) { ctx.beginPath(); ctx.moveTo(0, L * rowH); ctx.lineTo(W, L * rowH); ctx.stroke(); }
    ctx.setLineDash([]);
    ROWS.forEach((R, L) => {
      const Vk = winOf(R), st0 = n - Vk - 1;
      const step = span / (Vk - 1);
      const shiftX = frac * step;
      ctx.strokeStyle = 'rgba(69,69,69,0.1)'; ctx.lineWidth = d;
      ctx.beginPath(); ctx.moveTo(off, yOf(L, 0)); ctx.lineTo(W - 12 * d, yOf(L, 0)); ctx.stroke();
      ctx.strokeStyle = R.f ? '#278048' : npi ? '#9E5139' : (L === 2 ? '#454545' : `rgba(69,69,69,${[0.55, 0.7][L]})`);
      ctx.lineWidth = (R.f ? 2.6 : L === 2 || npi ? 2 : 1.8) * d; ctx.lineJoin = 'round';
      ctx.save();
      ctx.beginPath();
      ctx.rect(off, 0, span, H);
      ctx.clip();
      ctx.beginPath();
      for (let k = 0; k <= Vk; k++) { const v = val(R, st0 + k); const x = off + k * step - shiftX, y = yOf(L, v); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke();
      ctx.restore();
    });
    const maxWin = Math.max.apply(null, ROWS.map(winOf));
    const sp = this.sig.spike.filter((s) => s + 8 >= n - maxWin - 140 && s + 8 < n);
    const ptsOf = (s0) => ROWS.map((R, L) => {
      const idx = R.f ? s0 : s0 + 8 + (npi ? 0 : R.D + (R.hold || 0));
      const Vk = winOf(R), k = idx - (n - Vk - 1);
      if (k < 0 || k > Vk) return null;
      const step = span / (Vk - 1);
      const x = off + k * step - frac * step;
      if (x < off || x > off + span) return null;
      return [x, yOf(L, val(R, idx)), R.f ? 1 : val(R, idx)];
    });
    let pick = -1;
    for (let j = sp.length - 1; j >= 0; j--) { if (ptsOf(sp[j]).every(Boolean)) { pick = j; break; } }
    if (pick < 0) pick = sp.length - 1;
    const rowPick = ROWS.map((R, L) => { for (let j = sp.length - 1; j >= 0; j--) { if (ptsOf(sp[j])[L]) return j; } return -1; });
    const WHEN = npi ? ['Week 1', 'Week 1', 'Day 1', 'Day 1'] : ['Next quarter', 'Week 4', 'Day 1', 'Day 1'];
    sp.forEach((s0, j) => {
      const pts = ptsOf(s0), hot = npi && j === pick;
      const hotL = (L) => npi && L !== last ? hot : rowPick[L] === j;
      ctx.strokeStyle = hot ? 'rgba(158,81,57,0.6)' : 'rgba(158,81,57,0)'; ctx.lineWidth = 1.5 * d; ctx.setLineDash([5 * d, 5 * d]);
      ctx.beginPath(); let started = false;
      for (let L = last - 1; L >= 0; L--) { const p = pts[L]; if (!p) { started = false; continue; } if (started) ctx.lineTo(p[0], p[1]); else { ctx.moveTo(p[0], p[1]); started = true; } }
      ctx.stroke(); ctx.setLineDash([]);
      pts.forEach((p, L) => {
        if (!p) return;
        const h = hotL(L);
        ctx.fillStyle = h ? '#9E5139' : 'rgba(158,81,57,0.3)';
        ctx.beginPath(); ctx.arc(p[0], p[1], (h ? 5 : 3.5) * d, 0, 6.283); ctx.fill();
      });
      {
        ctx.font = `700 ${13 * d}px "Inter Tight", sans-serif`;
        pts.forEach((p, L) => {
          if (!p || !hotL(L)) return;
          const t = WHEN[L], w = ctx.measureText(t).width, x = Math.min(p[0] + 10 * d, W - w - 14 * d), y = Math.max(yOf(L, 1) + 12 * d, p[1] - 9 * d);
          ctx.fillStyle = 'rgba(249,247,240,0.9)'; ctx.fillRect(x - 4 * d, y - 13 * d, w + 8 * d, 18 * d);
          ctx.fillStyle = L === last ? '#278048' : '#9E5139'; ctx.fillText(t, x, y);
        });
      }
    });
  }
  measureSoon() {
    const b = this._board; if (!b) return;
    const narrow = b.getBoundingClientRect().width < 760;
    if (narrow !== (this.state || {}).narrow) this.setState({ narrow: narrow });
  }
  setTab(t, extra) {
    if ((this.state || {}).tab === t) { if (extra) this.setState(extra); return; }
    const go = () => {
      const r = this._root;
      const top = r && r.isConnected ? r.getBoundingClientRect().top + window.scrollY : 0;
      if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'instant' });
      this.setState(Object.assign({ tab: t, menuOpen: false }, extra || {}));
    };
    go();
  }
  goEvents(anchor) {
    this.setTab('events');
    setTimeout(() => { const el = document.getElementById(anchor); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' }); }, 160);
  }
  sendMessage(e) {
    if (e && e.preventDefault) e.preventDefault();
    const st = this.state || {};
    const c = st.contact || {};
    const clean = (s, max) => String(s || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
    const email = clean(c.email, 254);
    const name = clean(c.name, 120);
    const role = clean(c.role, 120);
    const org = clean(c.org, 160);
    const msg = String(st.cMsg || '').replace(/\r\n/g, '\n').trim().slice(0, 4000);
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    if (!okEmail || !msg) {
      this.setState({ cError: !okEmail ? (email ? 'Check the email address. It should look like name@company.com.' : 'Add your email so we can reply.') : 'Tell us a little about what’s going on.', sent: false });
      return;
    }
    const reason = REASONS.find((r) => r.key === st.reason);
    const subject = 'Next Pattern Intel: ' + (reason ? reason.label : 'a first conversation');
    const who = [name, role, org].filter(Boolean).join(', ');
    const body = [msg, '', who, email].filter((x, i) => i < 2 || x).join('\n');
    window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    this.setState({ cError: '', sent: true });
  }
  eventsVals() {
    return {
      moving: !this._reduce,
      askDialogue: this._ad || (this._ad = () => this.setTab('contact', { reason: 'dialogue' })),
      askWorkshop: this._aw || (this._aw = () => this.setTab('contact', { reason: 'workshop' })),
      posterOpen: !!(this.state || {}).posterOpen,
      openPoster: this._op || (this._op = () => this.setState({ posterOpen: true })),
      closePoster: this._cp || (this._cp = () => this.setState({ posterOpen: false })),
      closePosterBg: this._cpb || (this._cpb = (e) => { if (e && e.target === e.currentTarget) this.setState({ posterOpen: false }); }),
      upcoming: UPCOMING.map((u) => ({
        date: u.date, kind: u.kind, topic: u.topic, place: u.place,
        kindStyle: `flex: 0 0 170px; font-family: ${u.reason === 'dialogue' ? "'Allison', cursive" : "'Josefin Sans', sans-serif"}; font-size: ${u.reason === 'dialogue' ? '42px' : '23px'}; line-height: 1; font-weight: 400; color: ${u.reason === 'dialogue' ? '#9E5139' : '#1E5F3B'}`,
        ask: () => this.setTab('contact', { reason: u.reason })
      }))
    };
  }
  copyEmail() {
    const done = () => { this.setState({ copied: true }); clearTimeout(this._copyT); this._copyT = setTimeout(() => this.setState({ copied: false }), 2000); };
    const fallback = () => { try { const t = document.createElement('textarea'); t.value = CONTACT_EMAIL; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); done(); } catch (e) {} };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(CONTACT_EMAIL).then(done, fallback); else fallback();
  }
  contactVals() {
    const st = this.state || {};
    const c = st.contact || {};
    const err = st.cError || '';
    const line = (bad) => `padding: 8px 2px 10px; border: none; border-bottom: 2px solid ${bad ? '#9E5139' : '#454545'}; background: transparent; font-family: inherit; font-size: 19px; font-weight: 400; color: #454545; border-radius: 0`;
    if (!this._fch) this._fch = {};
    return {
      send: this._snd || (this._snd = (e) => this.sendMessage(e)),
      reasons: REASONS.map((r) => {
        const on = st.reason === r.key;
        return {
          label: r.label,
          pressed: on ? 'true' : 'false',
          pick: () => this.setState({ reason: on ? null : r.key }),
          mark: on ? '✓' : '+',
          markStyle: `display:inline-block; width:14px; text-align:center; font-weight:700; color:${on ? '#E98973' : '#9E5139'}`,
          style: `min-height: 46px; padding: 10px 18px 10px 14px; display: inline-flex; align-items: center; gap: 8px; border-radius: 9999px; border: 1.5px solid ${on ? '#454545' : '#CFC8BA'}; background: ${on ? '#454545' : '#F9F7F0'}; color: ${on ? '#F9F7F0' : '#454545'}; font-family: inherit; font-size: 16px; font-weight: 600; cursor: pointer; transition: background 0.2s, color 0.2s, border-color 0.2s`
        };
      }),
      fields: FIELDS.map((f) => {
        const bad = f.name === 'email' && !!err && err.indexOf('email') >= 0;
        if (!this._fch[f.name]) this._fch[f.name] = (e) => this.setState({ contact: Object.assign({}, (this.state || {}).contact || {}, { [f.name]: e.target.value }), cError: '' });
        return { label: f.label, name: f.name, type: f.type, auto: f.auto, value: c[f.name] || '', change: this._fch[f.name], invalid: bad ? 'true' : 'false', style: line(bad) };
      }),
      email: CONTACT_EMAIL,
      mailHref: 'mailto:' + CONTACT_EMAIL,
      copyLabel: st.copied ? 'Copied' : 'Copy email',
      copyStyle: `min-height: 36px; padding: 6px 14px; border-radius: 9999px; border: 1.5px solid ${st.copied ? '#DDEBE0' : 'rgba(249,247,240,0.4)'}; background: ${st.copied ? '#DDEBE0' : 'transparent'}; color: ${st.copied ? '#1E5F3B' : '#F9F7F0'}; font-family: inherit; font-size: 14px; font-weight: 600; cursor: pointer; transition: background 0.2s, border-color 0.2s`,
      copyEmail: this._ce || (this._ce = () => this.copyEmail()),
      nextSteps: NEXT_STEPS.map((x, i) => {
        const b = 0.9 + i * 1.5, d = (t) => `--d: ${(b + t).toFixed(2)}s`;
        return { num: String(i + 1), t: x.t, d: x.d, notLast: i < NEXT_STEPS.length - 1, last: i === NEXT_STEPS.length - 1, dCircle: d(0), dNum: d(0.25), dTitle: d(0.35), dUl: d(1.15), dText: d(0.85), dArrow: d(1.1), dHead: d(1.45) };
      }),
      msgPlaceholder: MSG_HINT[st.reason] || 'For example: revenue is up, but margins keep shrinking.',
      cMsg: st.cMsg || '',
      onMsg: this._om || (this._om = (e) => this.setState({ cMsg: e.target.value, cError: '' })),
      msgInvalid: err && err.indexOf('going on') >= 0 ? 'true' : 'false',
      msgStyle: `padding: 14px 16px; border: 1.5px solid ${err && err.indexOf('going on') >= 0 ? '#9E5139' : '#A39E94'}; background: #F9F7F0; font-family: inherit; font-size: 18px; font-weight: 400; line-height: 1.45; color: #454545; resize: vertical; border-radius: 12px`,
      hasError: !!err,
      errorText: err,
      sent: !!st.sent && !err
    };
  }
  whatVals() {
    const st = this.state || {};
    const lens = st.lens || 'stuck';
    const stuck = lens === 'stuck';
    const closed = !!st.closed;
    const L = LENS[lens];
    const flow = st.flow || 'asis';
    const ease = 'cubic-bezier(0.65, 0, 0.35, 1)';
    const hm = st.heroM;
    const shut = stuck && closed;
    const wall = (side) => {
      let left, tx = side === 'left' ? '0' : '-100%', op = 1;
      const isMobile = (hm && hm.vw < 760) || (typeof window !== 'undefined' && window.innerWidth < 760);
      if (!hm) {
        left = side === 'left' ? '0px' : (shut ? '60%' : '100%');
        op = shut ? 1 : 0;
      } else if (shut) {
        left = (side === 'left' ? 0 : hm.sr) + 'px';
      } else if (isMobile) {
        // Mobile: left bar 4px inside screen edge, right bar 10px inside screen edge (never off screen)
        left = side === 'left' ? 'calc(-5vw + 4px)' : 'calc(100% + 5vw - 10px)';
      } else {
        // Desktop: bars on the sides with 36px breathing room framing ready to grow
        left = side === 'left' ? '-36px' : 'calc(100% + 36px)';
      }
      return `position:absolute; z-index:0; top:6%; bottom:2%; left:${left}; width:clamp(6px, 0.8vw, 12px); background:#E98973; opacity:${op}; transform:translateX(${tx}); transition:left 1.15s ${ease}, opacity 0.6s ease`;
    };
    const btn = (on) => `min-height:48px; padding:10px 0; border:none; background:none; font-family:inherit; font-size:clamp(18px, 1.5vw, 21px); font-weight:${on ? 700 : 500}; color:${on ? '#454545' : '#6B6762'}; text-decoration:underline; text-decoration-color:${on ? '#9E5139' : 'transparent'}; text-decoration-thickness:4px; text-underline-offset:10px; cursor:pointer; transition:color 0.3s, text-decoration-color 0.3s`;
    const nWaste = FLOW.filter((f) => !f.v).length;
    const nValue = FLOW.length - nWaste;
    return {
      heroBoxRef: this._hbr || (this._hbr = (el) => { this._heroBox = el; if (el) setTimeout(() => this.measureHero(), 30); }),
      stuckWrapRef: this._swr || (this._swr = (el) => { this._stuckWrapEl = el; if (el) setTimeout(() => this.measureHero(), 30); }),
      growLiftRef: this._glr || (this._glr = (el) => { this._growLiftEl = el; }),
      stuckShown: stuck ? 'false' : 'true',
      growShown: stuck ? 'true' : 'false',
      stuckWrap: `grid-area:1 / 1; justify-self:start; position:relative; z-index:1; display:inline-block; padding:0 clamp(18px, 2.4vw, 36px); opacity:${stuck ? 1 : 0}; transition:opacity 0.5s ease ${stuck ? '0.25s' : '0s'}`,
      stuckWord: `display:block; white-space:nowrap; font-size:clamp(104px, 18vw, 260px); line-height:0.82; font-weight:700; letter-spacing:-0.075em; color:#454545`,
      sqState: shut ? 'on' : stuck ? 'pre' : 'off',
      wallL: wall('left'),
      wallR: wall('right'),
      growLift: `display:inline-block; transform-origin:0% 85%; transform:translateY(${stuck ? '0.22em' : '-0.06em'}) scale(${stuck ? 0.5 : (typeof window !== 'undefined' && window.innerWidth >= 760 ? 1.4 : 1.3)}); letter-spacing:${stuck ? -0.12 : 0.06}em; transition:transform 1.6s cubic-bezier(0.3, 1.35, 0.45, 1) ${stuck ? '0s' : '0.35s'}, letter-spacing 1.6s cubic-bezier(0.2, 0.8, 0.2, 1) ${stuck ? '0s' : '0.35s'}`,
      growWord: `grid-area:1 / 1; position:relative; z-index:1; align-self:end; display:block; font-size:clamp(34px, 10.4vw, 146px); line-height:0.9; padding-bottom:0.14em; font-weight:600; letter-spacing:${stuck ? -0.08 : -0.02}em; color:#278048; opacity:${stuck ? 0 : 1}; transition:letter-spacing 1.1s ${ease}, opacity 0.5s ease ${stuck ? '0s' : '0.15s'}`,
      lensStuck: stuck,
      lensGrow: !stuck,
      heroNotesStuck: HERO_NOTES.stuck.map((t, i) => this.heroNote(t, i)),
      heroNotesGrow: HERO_NOTES.grow.map((t, i) => this.heroNote(t, i, true)),
      lensText: L.text,
      stuckPressed: stuck ? 'true' : 'false',
      growPressed: stuck ? 'false' : 'true',
      btnStuck: btn(stuck),
      btnGrow: btn(!stuck),
      setStuck: () => this.setState({ lens: 'stuck', closed: true }),
      setGrow: () => this.setState({ lens: 'grow' }),
      hearIntro: L.hear,
      quotes: L.quotes.map((t, i) => ({
        t: t,
        style: `margin:0; max-width:30ch; font-size:clamp(24px, 2.7vw, 40px); line-height:1.08; font-weight:${i === 0 ? 650 : 700}; letter-spacing:-0.01em; color:${i === 0 ? (stuck ? '#454545' : '#1E5F3B') : '#454545'}; transition:color 0.4s`
      })),
      who: WHO.map((w) => ({ title: w.title, text: w.text, bar: `width:56px; height:6px; background:${w.color}` })),
      services: SERVICES.map((s) => ({ title: s.title, tint: s.tint, text: s.text, get: s.get, side: s.side, sideStyle: `font-size:13px; font-weight:700; color:${s.sideC}`, photoLabel: s.photo, photo: s.img ? `position:relative; aspect-ratio:16 / 10; background:${s.tint} url(${s.img}) center / cover no-repeat` : `position:relative; aspect-ratio:16 / 10; background-color:${s.tint}; background-image:${s.art}`, hStyle: `margin:0; padding-left:14px; border-left:5px solid ${s.color}; font-size:clamp(22px, 1.8vw, 27px); line-height:1.1; font-weight:650; letter-spacing:-0.01em` })),
      flowAria: flow === 'lean' ? `The same process with only the ${nValue} steps that add value.` : `An example process with ${FLOW.length} steps.`,
      flow: FLOW.map((f, i) => {
        const gone = flow === 'lean' && !f.v;
        const marked = flow !== 'asis' && !f.v;
        const last = i === FLOW.length - 1;
        return {
          t: f.t,
          li: `display:flex; align-items:center; max-width:${gone ? 0 : 340}px; opacity:${gone ? 0 : 1}; overflow:${gone ? 'hidden' : 'visible'}; white-space:nowrap; transition:max-width 0.8s ${ease} ${gone ? i * 0.04 : 0}s, opacity 0.4s ease`,
          box: `position:relative; display:inline-block; padding:12px 16px; font-size:clamp(16px, 1.3vw, 19px); font-weight:${f.v ? 700 : 500}; color:${marked ? '#9C978E' : '#F9F7F0'}; border:1.5px solid ${f.v && flow !== 'asis' ? '#A9C6D9' : 'rgba(249,247,240,0.35)'}; background:${f.v && flow !== 'asis' ? 'rgba(169,198,217,0.12)' : 'transparent'}; transition:color 0.4s, border-color 0.4s, background 0.4s`,
          strike: `opacity:${marked ? 1 : 0}; stroke-dasharray:1; stroke-dashoffset:${marked ? 0 : 1}; transition:opacity 0.1s, stroke-dashoffset 0.45s ease-out ${marked && flow === 'mapped' ? i * 0.12 : 0}s`,
          join: last ? 'display:none' : 'display:inline-block; width:clamp(14px, 1.6vw, 26px); height:1.5px; background:rgba(249,247,240,0.5); flex:none'
        };
      }),
      flowCount: flow === 'asis' ? `${FLOW.length} steps. How many add value?` : flow === 'mapped' ? `${nValue} of ${FLOW.length} steps add value. The rest is waste.` : `${nValue} steps. Same outcome, without the waste.`,
      canMap: flow === 'asis',
      canTrim: flow === 'mapped',
      canReset: flow === 'lean',
      doMap: () => this.setState({ flow: 'mapped' }),
      doTrim: () => this.setState({ flow: 'lean' }),
      doReset: () => this.setState({ flow: 'asis' }),
      leadScale: LEAD.map((t, i) => ({ t: t, cell: `font-size:clamp(13px, 1.25vw, 18px); font-weight:${i === 3 ? 650 : 500}; color:${i === 3 ? '#454545' : '#6B6762'}; overflow-wrap:anywhere; line-height:1.2`, bar: `display:block; height:${i === 3 ? 14 : 4}px; margin-bottom:${i === 3 ? 10 : 20}px; background:${i <= 3 ? '#9E5139' : '#EBC9BC'}` })),
      orgScale: ORG.map((t, i) => ({ t: t, cell: `font-size:clamp(13px, 1.25vw, 18px); font-weight:${i === 1 ? 650 : 500}; color:${i === 1 ? '#454545' : '#6B6762'}; overflow-wrap:anywhere; line-height:1.2`, bar: `display:block; height:${i === 1 ? 14 : 4}px; margin-bottom:${i === 1 ? 10 : 20}px; background:${i <= 1 ? '#278048' : '#BCD0DE'}` })),
      footHead: L.foot
    };
  }
  mxVals() {
    const st = this.state || {};
    const li = typeof st.mxL === 'number' ? st.mxL : 3;
    const oi = typeof st.mxO === 'number' ? st.mxO : 1;
    const diff = li - oi;
    const key = diff >= 2 ? 'leadFar' : diff === 1 ? 'leadNear' : diff === 0 ? (li <= 1 ? 'alignedLow' : li === 2 ? 'alignedMid' : 'alignedHigh') : diff === -1 ? 'orgNear' : 'orgFar';
    const T = MX_TEXT[key];
    const art = (w) => (/^[AEIOU]/.test(w) ? 'An ' : 'A ');
    const opt = (list, idx, side) => list.map((o, i) => {
      const on = i === idx;
      const col = side === 'lead' ? '#9E5139' : '#278048';
      const pale = side === 'lead' ? '#EBC9BC' : '#BCD0DE';
      const below = side === 'lead' ? i <= idx : i <= idx;
      return {
        t: o[0],
        tag: o[2] || '',
        on: on ? 'true' : 'false',
        pick: () => this.setState(side === 'lead' ? { mxL: i } : { mxO: i }),
        btn: `display:flex; flex-direction:column; align-items:stretch; gap:8px; min-height:56px; padding:0 0 8px; border:none; background:none; text-align:left; font-family:inherit; color:#454545; cursor:pointer`,
        bar: `display:block; height:${on ? 14 : 4}px; margin-bottom:${on ? 0 : 10}px; background:${below ? col : pale}; transition:height 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), margin 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.35s`,
        name: `font-size:clamp(11.5px, 1.25vw, 18px); line-height:1.2; font-weight:${on ? 700 : 500}; color:${on ? '#454545' : '#6B6762'}; -webkit-hyphens:auto; hyphens:auto; overflow-wrap:normal; word-break:normal`,
        tagStyle: `font-size:13px; color:${on ? col : '#9C978E'}; font-weight:600`
      };
    });
    const lo = Math.min(li, oi), hi = Math.max(li, oi);
    const bandColor = diff > 0 ? 'rgba(158,81,57,0.18)' : diff < 0 ? 'rgba(39,128,72,0.2)' : 'transparent';
    return {
      mxLead: opt(MX_LEAD, li, 'lead'),
      mxOrg: opt(MX_ORG, oi, 'org'),
      mxBand: diff === 0
        ? `position:absolute; top:0; bottom:0; left:calc(${(li + 0.5) * 20}% - 1.5px); width:3px; background:#454545; transition:left 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)`
        : `position:absolute; top:0; bottom:0; left:${(lo + 0.5) * 20}%; width:${(hi - lo) * 20}%; background:repeating-linear-gradient(135deg, ${bandColor} 0 2px, transparent 2px 10px); border-left:2px dashed ${diff > 0 ? '#9E5139' : '#278048'}; border-right:2px dashed ${diff > 0 ? '#9E5139' : '#278048'}; box-sizing:border-box; transition:left 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)`,
      mxBandLabel: `position:absolute; top:50%; left:${((lo + hi + 1) / 2) * 20}%; transform:translate(-50%, -50%); margin:0; padding:4px 10px; background:#F9F7F0; white-space:nowrap; font-size:clamp(14px, 1.3vw, 18px); font-weight:650; color:${diff > 0 ? '#9E5139' : diff < 0 ? '#278048' : '#454545'}; transition:left 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)`,
      mxGapLabel: diff === 0 ? 'In step' : diff === 1 ? 'Leader a step ahead' : diff > 1 ? 'Leader far ahead' : diff === -1 ? 'Organization a step ahead' : 'Organization far ahead',
      mxTitle: `${art(MX_LEAD[li][0])}${MX_LEAD[li][0].toLowerCase()} leader in ${art(MX_ORG[oi][0]).trim().toLowerCase()} ${MX_ORG[oi][0].toLowerCase()} organization`,
      mxDefs: `The leader ${MX_LEAD[li][1]}. The organization ${MX_ORG[oi][1]}, with a culture of ${MX_ORG[oi][2].toLowerCase().replace('culture of ', '')}.`,
      mxFeels: T.feels,
      mxSenses: T.senses,
      mxChallenge: T.challenge,
      mxStart: T.start,
      mxPanel: `display:flex; flex-direction:column; gap:22px; padding:clamp(22px, 2.6vw, 36px); background:#FFFDF8; border-left:5px solid ${diff > 0 ? '#9E5139' : diff < 0 ? '#278048' : '#454545'}; box-shadow:0 18px 30px -26px rgba(69,69,69,0.5); transition:border-color 0.4s`
    };
  }
  heroNote(t, i, grow) {
    const L = grow ? Object.assign({}, HERO_LAYOUT[i], HERO_LAYOUT_GROW[i]) : HERO_LAYOUT[i];
    return {
      t: t,
      speed: String(L.speed),
      depth: String(L.depth),
      wrap: `position:absolute; left:${L.x}%; top:${L.y}%; width:${grow ? 'clamp(112px, 8.6vw, 136px)' : 'clamp(124px, 10.5vw, 166px)'}; z-index:${[2, 1, 3, 1, 2][i]}`,
      style: `--r:${L.r}deg; --d:${(0.15 + i * 0.13).toFixed(2)}s; box-sizing:border-box; aspect-ratio:1 / 0.92; padding:16px; display:flex; align-items:flex-end; background-color:${L.bg}; background-image:linear-gradient(to bottom, rgba(0,0,0,0.07), rgba(0,0,0,0) 20%); color:${L.fg}; box-shadow:0 18px 26px -18px rgba(69,69,69,0.55), 0 1px 2px rgba(69,69,69,0.1); font-size:clamp(15px, 1.3vw, 19px); line-height:1.15; font-weight:600; letter-spacing:-0.015em`
    };
  }
  sigVals() {
    const st = this.state || {};
    const view = st.sigView || 'distance';
    const npi = !!st.npi;
    const step = npi ? 3 : view === 'speed' ? 2 : 1;
    const seen = st.sigSeen || { 1: true };
    const go = (k) => {
      const s2 = this.state || {};
      const sn = Object.assign({}, s2.sigSeen || { 1: true }); sn[k] = true;
      if (k === 1) this.setState({ sigView: 'distance', npi: false, sigSeen: sn });
      else if (k === 2) this.setState({ sigView: 'speed', npi: false, sigSeen: sn });
      else this.setState({ npi: true, sigSeen: sn });
    };
    if (!this._sgo) this._sgo = [null, () => go(1), () => go(2), () => go(3)];
    const nextK = [1, 2, 3].find((k) => !seen[k]);
    const STEPS3 = [
      ['Distance', 'How the signal is seen at each level'],
      ['Speed', 'How fast the impact is felt'],
      ['Sensing and shaping', 'How we work with the signals']
    ];
    const sw = (on) => `min-height:40px; padding:6px 0; border:none; background:none; font-family:inherit; font-size:15px; font-weight:${on ? 700 : 500}; color:${on ? '#454545' : '#6B6762'}; text-decoration:underline; text-decoration-color:${on ? '#9E5139' : 'transparent'}; text-decoration-thickness:3px; text-underline-offset:7px; cursor:pointer`;
    return {
      sigSteps: STEPS3.map((t, i) => {
        const k = i + 1, on = step === k, isNext = !on && nextK === k;
        return {
          n: String(k), title: t[0], sub: t[1],
          sel: on ? 'true' : 'false',
          go: this._sgo[k],
          cls: isNext ? 'np-pulse' : '',
          nextTag: isNext ? 'Next' : '',
          nextStyle: isNext ? 'font-size:12px; font-weight:700; color:#FFFFFF; background:#E98973; padding:2px 8px' : 'display:none',
          style: `display:flex; align-items:center; gap:14px; min-height:76px; padding:14px 18px; border:1.5px solid ${on ? '#454545' : isNext ? '#E98973' : '#D8D2C2'}; background:${on ? '#454545' : '#FFFDF8'}; color:${on ? '#F9F7F0' : '#454545'}; text-align:left; font-family:inherit; cursor:pointer; transition:background 0.3s, color 0.3s, border-color 0.3s`,
          numStyle: `flex:none; width:36px; height:36px; display:flex; align-items:center; justify-content:center; font-size:17px; font-weight:700; background:${on ? '#E98973' : seen[k] ? '#D8D2C2' : '#F9F7F0'}; color:${on ? '#2B2B2B' : '#454545'}; border:${on || seen[k] ? 'none' : '1.5px solid #D8D2C2'}`,
          subStyle: `font-size:14px; line-height:1.35; color:${on ? '#E4DED2' : '#6B6762'}`
        };
      }),
      principles: this._prv || (this._prv = PRINCIPLES.map((p, i) => Object.assign({}, p, { n: `${i + 1} of ${PRINCIPLES.length}`, label: `Principle ${i + 1} of ${PRINCIPLES.length}: ${p.title}` }))),
      lvRef: this._lvr || (this._lvr = (el) => this.lvAttach(el)),
      lvNext: this._lvn || (this._lvn = () => { const i = this.lvIdx(); this.lvGo(i >= PRINCIPLES.length ? 0 : i + 1); }),
      showViewSwitch: false,
      vsDist: sw(view === 'distance'),
      vsSpeed: sw(view === 'speed'),
      showDistanceKeep: this._sdk || (this._sdk = () => this.setState({ sigView: 'distance' })),
      showSpeedKeep: this._ssk || (this._ssk = () => this.setState({ sigView: 'speed' })),
      sigNextLabel: step === 1 ? 'Next: how fast it’s felt' : step === 2 ? 'Next: sensing and shaping' : 'Start again',
      sigNext: step === 1 ? this._sgo[2] : step === 2 ? this._sgo[3] : this._sgo[1],
      sigNextStyle: `min-height:48px; padding:12px 22px; border:none; background:${step === 3 ? 'transparent' : '#9E5139'}; color:${step === 3 ? '#454545' : '#F9F7F0'}; ${step === 3 ? 'text-decoration:underline; text-underline-offset:6px;' : ''} font-family:inherit; font-size:16px; font-weight:600; cursor:pointer`
    };
  }
  howVals() {
    const st = this.state || {};
    const placed = st.placed || [true, true, true, true, true, true];
    const intro = !st.started;
    const done = placed.every(Boolean) && !intro;
    const narrow = !!st.narrow;
    const scat = narrow ? SCAT_NARROW : SCAT_WIDE;
    const slotPos = (i) => `left:calc(50% + ${SLOT_XY[i][0]} * (var(--nw) + 18px)); top:calc(50% + ${SLOT_XY[i][1]} * (var(--nw) * 0.9 + 18px))`;
    const notes = PIECES.map((t, i) => {
      const on = placed[i];
      const free = (st.free || [])[i];
      const dragging = st.drag && st.drag.i === i;
      const pos = on ? slotPos(i) : dragging ? `left:${st.drag.x}%; top:${st.drag.y}%` : `left:${(free || scat[i])[0]}%; top:${(free || scat[i])[1]}%`;
      const isNext = !on && placed.indexOf(false) === i && !st.drag;
      const c = NOTE_COL[i];
      return {
        t: t,
        aria: on ? t : 'Place the note: ' + t,
        place: () => { if (this._dragged || intro) return; const n = placed.slice(); n[i] = true; this.setState({ placed: n }); },
        down: (e) => { if (!intro) this.startDrag(i, e); },
        style: `position:absolute; ${pos}; width:var(--nw); height:calc(var(--nw) * 0.9); box-sizing:border-box; margin:0; padding:calc(var(--nw) * 0.1); display:flex; align-items:flex-end; border:none; background-color:${c[0]}; background-image:linear-gradient(to bottom, rgba(0,0,0,0.07), rgba(0,0,0,0) 20%); color:${c[1]}; text-align:left; font:inherit; cursor:${on ? 'default' : dragging ? 'grabbing' : 'grab'}; touch-action:${on ? 'auto' : 'none'}; z-index:${dragging ? 5 : on ? 1 : 2}; box-shadow:${dragging ? '0 28px 34px -18px rgba(69,69,69,0.55)' : '0 14px 18px -14px rgba(69,69,69,0.5), 0 1px 2px rgba(69,69,69,0.12)'}; transform:translate(-50%, -50%) rotate(${dragging ? 0 : on ? ROT_HOME[i] : ROT_FREE[i]}deg) scale(${dragging ? 1.06 : 1}); transition:${dragging ? 'transform 0.2s, box-shadow 0.2s' : 'left 0.75s cubic-bezier(0.2, 0.8, 0.2, 1), top 0.75s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.75s, box-shadow 0.4s'}; animation:${isNext ? 'nudge 3.2s 1.5s ease-in-out infinite' : 'none'}`,
        textStyle: 'display:block; font-size:calc(var(--nw) * 0.15); line-height:1.05; font-weight:600; letter-spacing:-0.02em'
      };
    });
    const slots = PIECES.map((t, i) => ({
      style: `position:absolute; ${slotPos(i)}; width:var(--nw); height:calc(var(--nw) * 0.9); box-sizing:border-box; transform:translate(-50%, -50%); border:2px dashed #CFC8BA; opacity:${placed[i] ? 0 : 1}; transition:opacity 0.5s`
    }));
    const count = placed.filter(Boolean).length;
    const drawn = !!st.drawn;
    return {
      netRef: this._nref || (this._nref = (el) => { this._cv = el; if (el) this.sizeNet(); else this.stopNet(); }),
      netWrapRef: this._nwref || (this._nwref = (el) => {
        if (!el) return;
        if (this._nio) this._nio.disconnect();
        if (!('IntersectionObserver' in window)) { this.sizeNet(); this.startNet(); return; }
        this._nio = new IntersectionObserver((en) => { if (en.some((e) => e.isIntersecting)) { this.sizeNet(); this.startNet(); } else this.stopNet(); }, { threshold: 0.05 });
        this._nio.observe(el);
      }),
      bands: BANDS.map((b) => ({ name: b.name, speed: st.npi ? b.npiSpeed : b.speed, say: b.say, sayStyle: `font-size:13px; font-weight:600; line-height:1.25; color:${st.npi ? '#9AA5AD' : '#9E5139'}; text-decoration:${st.npi ? 'line-through' : 'none'}; margin-top:2px`, style: `position:absolute; left:0; top:${b.y * 100}%; transform:translateY(-50%); max-width:122px; display:flex; flex-direction:column; gap:2px; line-height:1.2; pointer-events:none` })),
      netAria: st.npi ? 'The AI example as a live signal at four levels. With Next Pattern Intel, every level senses the same signal as it happens.' : 'The AI example as a live signal at four levels. The foundational line wobbles and shifts as new tools land on inconsistent data. Operations lives every signal on day one. Tactical hears it in the weekly update around week four, and the strategic level hears a retold version in the quarterly briefing.',
      caseNote: 'An organization responding to AI.',
      isDistance: !!st.npi || (st.sigView || 'distance') === 'distance',
      isSpeed: !!st.npi || st.sigView === 'speed',
      bothViews: !!st.npi,
      distPressed: (st.sigView || 'distance') === 'distance' ? 'true' : 'false',
      speedPressed: st.sigView === 'speed' ? 'true' : 'false',
      showDistance: this._sd || (this._sd = () => this.setState({ sigView: 'distance' })),
      showSpeed: this._ss || (this._ss = () => this.setState({ sigView: 'speed' })),
      distBtn: `min-height:44px; padding:10px 20px; border:none; background:${(st.sigView || 'distance') === 'distance' ? '#454545' : 'transparent'}; color:${(st.sigView || 'distance') === 'distance' ? '#F9F7F0' : '#454545'}; font-family:inherit; font-size:16px; font-weight:600; cursor:pointer; transition:background 0.25s, color 0.25s`,
      speedBtn: `min-height:44px; padding:10px 20px; border:none; background:${st.sigView === 'speed' ? '#454545' : 'transparent'}; color:${st.sigView === 'speed' ? '#F9F7F0' : '#454545'}; font-family:inherit; font-size:16px; font-weight:600; cursor:pointer; transition:background 0.25s, color 0.25s`,
      viewLead: st.npi ? 'We sense the signals where they start, as they happen, so every level works from the same picture. Then we shape them together into the decision that fits the problem.' : (st.sigView || 'distance') === 'distance' ? 'One situation, followed all the way up. The further it travels from the work, the softer it gets.' : 'The same organization, going all in on AI. Here’s when each level actually feels it.',
      climb: CASE_AI.map((c, ci) => {
        const npi = !!st.npi;
        const fade = npi ? 1 : [1, 0.6, 0.8, 1][ci];
        const chip = npi ? c.npiChip : c.usualChip;
        const note = npi ? c.npiNote : c.usualNote;
        return {
          stage: c.stage, who: c.who, dist: c.dist,
          distStyle: `margin-top:4px; font-size:13px; font-weight:600; color:${c.off ? '#9E5139' : '#278048'}`,
          card: `margin-left:${npi ? 0 : c.off}%; padding:${c.decision ? '22px 24px' : '18px 22px'}; background:${c.decision ? (npi ? '#DDEBE0' : '#F6DDD4') : '#FFFDF8'}; box-shadow:0 14px 24px -20px rgba(69,69,69,0.5); display:flex; flex-direction:column; gap:8px; transition:margin-left 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.4s`,
          chip: chip || '',
          chipStyle: chip ? `align-self:flex-start; padding:3px 10px; font-size:12px; font-weight:700; color:#F9F7F0; background:${npi ? '#9E5139' : '#278048'}` : 'display:none',
          text: npi ? c.npi : c.usual,
          textStyle: `margin:0; font-size:${c.decision ? 'clamp(20px, 1.8vw, 24px)' : '18px'}; line-height:1.4; font-weight:${c.decision ? 650 : 500}; color:#454545; opacity:${fade}; filter:blur(${npi || fade === 1 ? 0 : ((1 - fade) * 1.4).toFixed(2)}px); transition:opacity 0.6s, filter 0.6s`,
          note: note || '',
          noteStyle: note ? `margin:0; font-size:16px; font-weight:700; color:${npi ? '#1E5F3B' : '#9E5139'}` : 'display:none'
        };
      }),
      chartCaption: st.npi ? 'Sensing and shaping: every level senses the same signal as it happens, and we shape the response together, in the workflows and the data first, not another tool.' : 'Signals happen every day where the work is. Each level up hears its own retold version: the weekly update, then the quarterly briefing. By the time it reaches the top, it’s a story about AI, not the signal itself.',
      notes6: notes,
      slots: slots,
      hint: count === 0 ? 'Drag or tap each note onto the wall.' : `${count} of 6 on the wall. Keep going.`,
      boardRef: this._bref || (this._bref = (el) => { this._board = el; if (!el) return; this.measureSoon(); if (!this._introSet) { this._introSet = true; this._intro = setTimeout(() => this.setState({ placed: [false, false, false, false, false, false], started: true }), 1400); } }),
      done: done,
      notDone: !done && !intro,
      placeAll: () => this.setState({ placed: [true, true, true, true, true, true], started: true }),
      scatter: () => this.setState({ placed: [false, false, false, false, false, false], free: [] }),
      methodRef: this._mref || (this._mref = (el) => {
        if (!el || (this.state || {}).drawn) return;
        if (this._io) this._io.disconnect();
        if (!('IntersectionObserver' in window)) { this.setState({ drawn: true }); return; }
        this._io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { this.setState({ drawn: true }); this._io.disconnect(); } }, { threshold: 0.15 });
        this._io.observe(el);
      }),
      steps: STEPS.map((s, i) => ({
        n: String(i + 1),
        title: s.title,
        text: s.text,
        color: s.color,
        rethink: !!s.rethink,
        notLast: i < STEPS.length - 1,
        draw: `stroke-dasharray:1; stroke-dashoffset:${drawn ? 0 : 1}; transition:stroke-dashoffset 0.7s ${0.2 + i * 0.35}s ease-out`,
        drawLine: `stroke-dasharray:1; stroke-dashoffset:${drawn ? 0 : 1}; transition:stroke-dashoffset 0.5s ${0.45 + i * 0.35}s ease-out`
      }))
    };
  }
  renderVals() {
    const tab = (this.state || {}).tab || 'what';
    const tabStyle = (on) => `min-height:48px; padding:10px 0; border:none; background:none; font-family:inherit; font-size:17px; font-weight:${on ? 700 : 500}; color:${on ? '#454545' : '#6B6762'}; text-decoration:underline; text-decoration-color:${on ? '#9E5139' : 'transparent'}; text-decoration-thickness:3px; text-underline-offset:9px; cursor:pointer; transition:color 0.3s, text-decoration-color 0.3s`;
    if (!this._go) this._go = {};
    TABS.forEach((t) => { if (!this._go[t.key]) this._go[t.key] = () => this.setTab(t.key); });
    const ctaStyle = (on) => `min-height:44px; padding:10px 20px; border:none; background:${on ? '#9E5139' : '#454545'}; color:#F9F7F0; font-family:inherit; font-size:16px; font-weight:600; cursor:pointer; transition:background 0.3s`;
    return Object.assign({}, this.howVals(), this.sigVals(), this.whatVals(), this.mxVals(), this.eventsVals(), this.contactVals(), {
      rootRef: this._rref || (this._rref = (el) => { this._root = el; if (el) this.setupReveal(el); }),
      menuOpen: !!(this.state || {}).menuOpen,
      menuExpanded: (this.state || {}).menuOpen ? 'true' : 'false',
      menuAria: (this.state || {}).menuOpen ? 'Close menu' : 'Open menu',
      closeMenu: this._cm || (this._cm = () => this.setState({ menuOpen: false })),
      toggleMenu: this._tm || (this._tm = () => this.setState({ menuOpen: !(this.state || {}).menuOpen, hideHead: false })),
      mtabs: TABS.filter((t) => t.key !== 'contact').map((t) => ({ label: t.label, cur: tab === t.key ? 'page' : 'false', go: () => { this.setState({ menuOpen: false }); this.setTab(t.key); }, style: `padding:14px 4px; border:none; border-bottom:1px solid #E2DCD0; background:none; text-align:left; font-family:inherit; font-size:24px; font-weight:${tab === t.key ? 650 : 500}; letter-spacing:-0.015em; color:${tab === t.key ? '#9E5139' : '#454545'}; cursor:pointer` })),
      rootStyle: `background: ${tab === 'contact' ? '#454545' : '#F9F7F0'}; color: #454545; font-family: 'Inter Tight', system-ui, sans-serif; transition: background 0.4s`,
      headWrap: `position:sticky; top:0; z-index:50; padding:${((this.state || {}).scrolled || tab === 'contact') ? '10px 2vw 0' : '0'}; transform:${(this.state || {}).hideHead ? 'translateY(-120%)' : 'none'}; transition:padding 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), transform 0.4s cubic-bezier(0.2, 0.7, 0.2, 1)`,
      headStyle: (() => { const sc = !!(this.state || {}).scrolled || tab === 'contact'; const nar = typeof window !== 'undefined' && window.innerWidth < 760; return `max-width:${sc ? '1240px' : '1320px'}; margin:0 auto; padding:${sc ? (nar ? '8px 12px' : '10px 28px') : '22px 5vw'}; box-sizing:border-box; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px 32px; background:${sc ? 'rgba(249,247,240,0.86)' : 'rgba(249,247,240,0)'}; -webkit-backdrop-filter:${sc ? 'blur(14px)' : 'none'}; backdrop-filter:${sc ? 'blur(14px)' : 'none'}; box-shadow:${sc ? '0 18px 40px -24px rgba(69,69,69,0.45), 0 0 0 1px rgba(69,69,69,0.06)' : 'none'}; transition:max-width 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), padding 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), background 0.45s, box-shadow 0.45s`; })(),
      logoStyle: `display:block; flex:none; width:${(typeof window !== 'undefined' && window.innerWidth < 760) ? ((this.state || {}).scrolled ? '40px' : '48px') : ((this.state || {}).scrolled ? 'clamp(52px, 4.4vw, 62px)' : 'clamp(66px, 6vw, 84px)')}; aspect-ratio:540 / 417; text-decoration:none; transform:translateZ(0); backface-visibility:hidden; transition:width 0.45s cubic-bezier(0.2, 0.7, 0.2, 1)`,
      tabs: TABS.map((t) => ({ id: 'tab-' + t.key, label: t.label, sel: tab === t.key ? 'true' : 'false', go: this._go[t.key], style: t.key === 'contact' ? ctaStyle(tab === t.key) : tabStyle(tab === t.key) })),
      isWhat: tab === 'what',
      isHow: tab === 'how',
      isEvents: tab === 'events',
      isContact: tab === 'contact',
      showMiniFooter: tab === 'events' || tab === 'contact',
      panelLabel: 'tab-' + tab,
      toWhat: this._go.what,
      toHow: this._go.how,
      toContact: this._go.contact,
      toDialogue: this._tdl || (this._tdl = () => this.goEvents('dialogue')),
      toWorkshops: this._twk || (this._twk = () => this.goEvents('workshops'))
    });
  }
}

window.startSite(Component);
