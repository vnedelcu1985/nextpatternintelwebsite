/*
 * Next Pattern Intel: page logic.
 * class Component holds the state and returns the values that fill the
 * {{holes}} in index.html (see renderVals). assets/js/runtime.js renders it.
 */
const PIECES = ['We don’t', 'hand you', 'answers.', 'We build', 'them', 'with you.'];
const NOTE_COL = [['#EE8A71', '#2B2B2B'], ['#F6D77A', '#2B2F36'], ['#1B2A44', '#FFFFFF'], ['#A9CBE8', '#1B2A44'], ['#9FD3CF', '#17363B'], ['#EE8A71', '#2B2B2B']];
const NOTE_COL_DARK = [['#EFA27F', '#262626'], ['#E9C97F', '#262626'], ['#A9C9E3', '#262626'], ['#ABCDB1', '#262626'], ['#DDCDB4', '#262626'], ['#F2B98A', '#262626']];
const SLOT_XY = [[-1, -0.5], [0, -0.5], [1, -0.5], [-1, 0.5], [0, 0.5], [1, 0.5]];
const SCAT_WIDE = [[80, 54], [10, 16], [91, 84], [20, 50], [91, 16], [10, 85]];
const SCAT_NARROW = [[50, 87], [18, 12], [82, 88], [82, 12], [50, 14], [18, 86]];
const ROT_FREE = [-6, 5, -3, 7, -5, 4];
const ROT_HOME = [-1.2, 0.8, -0.6, 1, -0.8, 1.4];
const STEPS = [
  { title: 'Understand', text: 'Who you are, what you stand for, and how you really work. Your principles, your identity, and the value you deliver, in your words and in the data.', color: '#454545' },
  { title: 'Map', text: 'Lay out what matters, whether that’s the work, the decisions, the signals, or the possible futures, so everyone sees the same picture.', color: '#1F6F78' },
  { title: 'Deconstruct', text: 'Take the problem apart, with you in the room. Find the misalignment, the waste, and the load.', color: '#9E5139' },
  { title: 'Reconstruct', text: 'Rebuild it together on the wall, testing ideas until the right approach holds.', color: '#1F6F78', rethink: true },
  { title: 'Deliver', text: 'Deliver in short, focused sprints, with your team doing the work alongside us.', color: '#454545' },
  { title: 'Reflect', text: 'Measure what changed against where you started, check that it holds, and decide where to look next.', color: '#454545' }
];
const SG_LEVELS = [
  { name: 'Strategic', who: 'The leadership team', rot: 1.5,
    usual: 'We’re going all in on AI.', stamp: 'Annual plan',
    npi: 'Fix the workflows first, then bring in AI where it pays off.', npiStamp: 'Week 2' },
  { name: 'Tactical', who: 'Directors and managers', rot: -1.2,
    usual: 'We’re falling behind. We need AI tools to keep up.', stamp: 'End of quarter', chip: 'A tools problem',
    npi: 'It isn’t the tools. It’s how the work flows.', npiStamp: 'Week 1', npiChip: 'A workflow problem' },
  { name: 'Operational', who: 'The teams doing the work', rot: 1,
    usual: 'Everyone is stretched. Things take too long.', stamp: 'Week 2',
    npi: 'Handoffs stall between teams, and work gets redone.', npiStamp: 'Week 1' },
  { name: 'Foundational', who: 'Systems and information', rot: -1.8,
    usual: 'The same information lives in five places and never quite matches.', stamp: 'Day 1',
    npi: 'The same information lives in five places and never quite matches.', npiStamp: 'Day 1' }
];
const SG_STEPS = [
  { title: 'It starts in the work.', body: 'Day one, the people closest to the systems feel it first. The same information lives in five places, and nothing quite matches.' },
  { title: 'One level up, it’s a feeling.', body: 'The teams don’t report scattered information. They report being stretched. The cause has already dropped out of the message.' },
  { title: 'Two levels up, it’s a tools problem.', body: 'Managers hear that work is slow and reach for something they can buy, like new AI tools.' },
  { title: 'At the top, it’s a decision.', body: 'By the annual plan, the leadership team commits to going all in on AI. It’s a sensible call on the signal they received. The original signal never made the trip.' },
  { title: 'Misaligned layers create the load.', body: 'Each layer acted on its own version of the problem. Workarounds, rework, and new tools pile up. That’s the load, and it’s where the money goes.', result: 'The AI budget went up, and the work didn’t get any faster. The answer was to align the layers and standardise the foundations first.' },
  { title: 'With Next Pattern Intel, every layer sees the same signal.', body: 'We follow the signal from the work to the top with you, align the layers, and standardise the systems and information first. Then AI goes in where it pays off and brings the savings and the speed.', result: 'Lower costs, faster work, and AI that reduces the load.' }
];
const SG_ARROW_R = 'M5 12h13M13 6l6 6-6 6';
const SG_ARROW_U = 'M12 19V6M6 12l6-6 6 6';

const HERO_NOTES = {
  stuck: ['Revenue up, profit flat', 'Everyone at full capacity', 'Ten priorities, no focus', 'Workarounds everywhere', 'Decisions wait on one person'],
  grow: ['Profit grows with revenue', 'Room to take on more', 'Clear priorities', 'Work that flows', 'Decisions where the work is']
};
const HERO_LAYOUT = [
  { x: 7,  y: 2,  r: -4, mx: 14, my: 14, mr: -7, bg: '#EE8A71', fg: '#2B2B2B', dbg: '#EFA27F', dfg: '#262626', speed: 0.14, depth: 20 },
  { x: 37, y: 0,  r: 3,  mx: 38, my: 6,  mr: 5,  bg: '#F6D77A', fg: '#2B2F36', dbg: '#E9C97F', dfg: '#262626', speed: 0.08, depth: 12 },
  { x: 67, y: 3,  r: -3, mx: 58, my: 18, mr: -3, bg: '#1B2A44', fg: '#FFFFFF', dbg: '#A9C9E3', dfg: '#262626', speed: 0.2,  depth: 28 },
  { x: 26, y: 56, r: 4,  mx: 22, my: 46, mr: 6,  bg: '#A9CBE8', fg: '#1B2A44', dbg: '#ABCDB1', dfg: '#262626', speed: 0.06, depth: 10 },
  { x: 56, y: 55, r: -4, mx: 46, my: 48, mr: -5, bg: '#9FD3CF', fg: '#17363B', dbg: '#DDCDB4', dfg: '#262626', speed: 0.16, depth: 18 }
];
const HERO_LAYOUT_GROW = [
  { x: 10, y: 46,   r: 0, mx: 0,  my: 68, mr: 0 },
  { x: 27, y: 37.5, r: 0, mx: 35, my: 53, mr: 0 },
  { x: 44, y: 29,   r: 0, mx: 3,  my: 29, mr: 0 },
  { x: 61, y: 20.5, r: 0, mx: 37, my: 19, mr: 0 },
  { x: 78, y: 12,   r: 0, mx: 70, my: 11, mr: 0 }
];
const HERO_CHARTS_STUCK = [
  'M 2 5 C 12 4.5, 22 7.5, 32 9.5 L 42 12',
  'M 2 8.5 C 11 8, 22 8.8, 32 8.3 L 42 8.6',
  'M 2 7 C 10 9.5, 20 6, 31 9 L 42 10.5',
  'M 2 6.5 C 13 6.8, 24 8.2, 33 10.5 L 42 12',
  'M 2 9 C 12 8.4, 24 9.2, 34 8.8 L 42 9.5'
];
const HERO_CHARTS_GROW = [
  'M 2 13 C 12 12.2, 23 9.5, 33 6 L 42 3',
  'M 2 13.5 C 11 11.5, 24 9, 34 5.5 L 42 2.5',
  'M 2 12.5 C 12 10.8, 22 8, 33 5.2 L 42 2.5',
  'M 2 13.2 C 13 12, 23 8.5, 34 5.8 L 42 3.2',
  'M 2 13 C 12 11.2, 24 7.8, 33 4.8 L 42 2.2'
];
const LENS = {
  stuck: {
    text: 'You’re working harder for the same result. Revenue is up, but profit isn’t keeping pace, and no fix ever seems to be the right one. That’s the load your organisation carries. We reduce it, so your people get their time back, and you have the room to move again.',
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
    text: 'You know where you want to go, but the next step isn’t clear. Growing on top of today’s load only makes it heavier. We reduce the load first, so your people, your processes, and your leadership can carry the growth.',
    hear: 'Ready to grow sounds different. It’s ambition, with a question underneath.',
    foot: 'Ready to grow? Let’s find the way.',
    quotes: [
      '“We’re ready to grow, but our systems aren’t.”',
      '“Every new client adds more work than it should.”',
      '“We want to scale without simply adding more people.”',
      '“We’re not sure our team can handle what’s next.”'
    ]
  }
};
const WHO = [
  { title: 'Founders and executives', text: 'You own the outcome, and you feel the gap between the plan and the work.', color: '#454545' },
  { title: 'Organisations ready to grow', text: 'You know where you want to go. We make sure the way you work can carry you there, without the inefficiencies growing with you.', color: '#9E5139' },
  { title: 'Organisations that feel stuck', text: 'You’re working harder for the same result. We find the bottlenecks and misalignment holding you back, and reduce the load.', color: '#1F6F78' }
];
const AA_OFTEN_FIND = [
  'Approvals that pass through three people when one would do.',
  'The same information entered in two or three systems.',
  'Work that waits on one person before anything moves.',
  'Teams doing the same task in different ways.'
];
const SERVICES = [
  {
    title: 'Optimisation and waste reduction',
    text: 'We map how the work really flows with the people who do it, cut what adds nothing, and standardise what works.',
    get: 'The duplication and unnecessary steps taken out of your processes, typically improving work efficiency by 20 to 30%, with the time and money back to put into the work that moves you forward.',
    getGrow: 'Processes built to scale, so growth adds output, not duplication, extra steps, or cost, and your team’s time goes into the work that grows the business.',
    color: '#1F6F78', photo: 'Mapping the process together at the whiteboard', img: '/assets/img/service-process.jpg', tint: '#D9EBDF', side: 'Design and execution', sideC: '#1F6F78'
  },
  {
    title: 'A tailored plan',
    text: 'Before delivery starts, we decide what your organisation can actually deliver, what comes first, and the signals that will show it’s working. We de-risk the strategy before it fails, not after.',
    get: 'Before delivery starts, we decide what your organisation can actually deliver, what comes first, and the signals that will show it’s working. We de-risk the strategy before it fails, not after.',
    getGrow: 'Before delivery starts, we decide what your organisation can actually deliver, what comes first, and the signals that will show it’s working. We de-risk the strategy before it fails, not after.',
    color: '#454545', photo: 'Hands arranging sticky notes into a sequence of steps on a whiteboard', img: '/assets/img/service-plan.jpg?v=20261121-5', tint: '#DCE3E8', side: 'Strategy', sideC: '#454545'
  },
  {
    title: 'Focused delivery',
    text: 'Once the work starts, we keep it focused. We track time and cost against the value you expected, so if delivery starts costing more than it returns, we catch it early and adjust.',
    get: 'Once the work starts, we keep it focused. We track time and cost against the value you expected, so if delivery starts costing more than it returns, we catch it early and adjust.',
    getGrow: 'Once the work starts, we keep it focused. We track time and cost against the value you expected, so if delivery starts costing more than it returns, we catch it early and adjust.',
    color: '#454545', photo: 'The team working through a sprint review', img: '/assets/img/service-delivery.jpg', tint: '#C2D6C3', side: 'Execution', sideC: '#1F6F78'
  },
  {
    title: 'Leadership alignment',
    text: 'Our core work. One-on-one coaching for the leaders who set the direction.',
    get: 'A leadership team pulling in the same direction again, with clear ownership and faster decisions, built through one-on-one coaching, facilitated group sessions, and mapping who decides what.',
    getGrow: 'A leadership team ready for the next stage, with clear ownership as you add people and decisions made closer to the work, built through coaching, group sessions, and mapping who decides what.',
    color: '#9E5139', photo: 'A one-on-one coaching conversation', img: '/assets/img/service-leadership.jpg', tint: '#F0C2B4', side: 'Design', sideC: '#9E5139'
  },
  {
    title: 'Strategic foresight',
    text: 'We read the early signals and explore what could unfold, while things are still going well.',
    get: 'A clear view of the market shifts and signals worth watching, and what they could mean for you in the near term, so you know where to put the time and money you’ve freed up.',
    getGrow: 'A clear view of the market shifts and signals worth watching, and what they could mean for you in the near term, so you invest your growth where it counts.',
    color: '#8A6A2F', photo: 'Looking out through a stone archway at rolling hills in morning light', img: '/assets/img/service-foresight.jpg', art: 'radial-gradient(circle at 50% 100%, #E2B970 0 13%, rgba(226,185,112,0.5) 13.4% 24%, rgba(226,185,112,0.28) 24.4% 37%, rgba(226,185,112,0.14) 37.4% 52%, transparent 52.4%), repeating-linear-gradient(0deg, rgba(138,106,47,0.10) 0 1px, transparent 1px 26px)', tint: '#F1E3C2', side: 'Strategy', sideC: '#8A6A2F' }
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
  { title: 'Everything is connected', text: 'A change in one layer moves all the others. We map the connections before we touch the parts.', icon: 'M14 18 L46 14 L32 46 Z M18 18 a4 4 0 1 1 -8 0 a4 4 0 1 1 8 0 M50 14 a4 4 0 1 1 -8 0 a4 4 0 1 1 8 0 M36 46 a4 4 0 1 1 -8 0 a4 4 0 1 1 8 0', color: '#E98973' },
  { title: 'Listen to the signals', text: 'Living systems sense before they respond. We start with what the people closest to the work already know.', icon: 'M4 38 C12 38 14 20 22 20 C30 20 30 48 38 48 C46 48 48 30 60 30', color: '#1F6F78' },
  { title: 'Close the loop', text: 'Every change gets feedback from the people it touches, soon enough to adjust.', icon: 'M50 34 A18 18 0 1 1 40 17 M38 8 L41 17 L32 20', color: '#E98973' },
  { title: 'Create conditions, not control', text: 'You can’t command a living system to grow. We build clarity, capacity, and trust, then let people take it from there.', icon: 'M32 56 L32 30 M32 36 C23 36 17 30 17 21 C26 21 32 27 32 36 M32 30 C32 21 38 15 47 15 C47 24 41 30 32 30', color: '#1F6F78' },
  { title: 'Leave room for what emerges', text: 'Slack isn’t waste. The capacity you protect today is how you adapt tomorrow.', icon: 'M26 32 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M16 32 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0 M6 32 a26 26 0 1 0 52 0', color: '#E98973' }
];
const MX_LEAD = [
  ['Directing', 'tells people what to do and keeps control of decisions'],
  ['Managing', 'builds structure, process, and routines so work runs reliably'],
  ['Engaging', 'involves people in decisions and in setting direction'],
  ['Empowering', 'develops others and gives them room to lead'],
  ['Inspiring', 'leads through purpose and example']
];
const MX_LEAD_SAYS = ['“I set the direction and make most of the calls.”', '“I built the process, and I make sure it’s followed.”', '“I bring people into the big decisions.”', '“My people make the calls. I coach.”', '“People act on the purpose without me in the room.”'];
const MX_ORG = [
  ['Reactive', 'is always firefighting and finds problems late', 'Firefighting'],
  ['Stable', 'runs reliably, but everyone is at full capacity', 'At capacity'],
  ['Efficient', 'has cleared waste and duplication, freeing some room', 'Room freed'],
  ['Adaptive', 'has room to spare and absorbs change well', 'Room to spare'],
  ['Anticipating', 'puts its spare capacity into what’s emerging', 'Looking ahead']
];
const MX_ORG_SAYS = ['“We’re always putting out fires.”', '“Everything runs, but there’s no room.”', '“We’ve cleared the clutter. There’s some room now.”', '“We can take on what’s next.”', '“We spend time on what’s coming, not just today.”'];
const NARRATION = {
  gap: { src: '/assets/audio/gap-narration.mp3', len: 'about 25 sec', title: 'Listen to a short walk-through of the gap' },
  signals: { src: '/assets/audio/signals-narration.mp3', len: 'about 35 sec', title: 'Listen to a short walk-through of the signals' },
  events: { src: '/assets/audio/events-narration.mp3', len: 'about 45 sec', title: 'Listen to a short walk-through of our events' }
};
const MX_TEXT = {
  leadFar: { feels: 'Frustrated. They can see where the organisation should go, but every push meets resistance, so they end up doing the work themselves.', senses: 'Overloaded. New priorities keep arriving before there’s room to absorb them, and people start to burn out.', challenge: 'Performance comes at the cost of health. Mistakes, rework, and turnover rise, and the strategy never quite lands.', start: 'build what the organisation can do. Clear the waste and unnecessary steps, free up capacity, and pace the asks to match.' },
  leadNear: { feels: 'Impatient, but hopeful. Progress is real, just slower than they’d like.', senses: 'Stretched. Willing, but working a little beyond what their time and tools allow.', challenge: 'A healthy stretch that turns into strain if the next change arrives before the last one has settled.', start: 'focus the next step, with fewer priorities finished properly, while freeing up the capacity to carry the one after.' },
  alignedLow: { feels: 'In control, with most decisions going through them.', senses: 'Busy, but clear on direction. Most of the time goes into keeping things running.', challenge: 'A solid starting point. It holds until growth asks for more than either side can do.', start: 'grow both together. Free up the organisation’s time while the leader learns to hand off decisions.' },
  alignedMid: { feels: 'Connected. The team is engaged and working together.', senses: 'Steady, with some room to improve how the work gets done.', challenge: 'Good alignment that can quietly plateau. Growth needs both sides to take the next step together.', start: 'pick one stretch move for the leader and one for the organisation, and pace them together.' },
  alignedHigh: { feels: 'Free to look ahead instead of managing the day-to-day.', senses: 'Room to spare, and time to spend on what’s coming next.', challenge: 'Success can hide new signals. Staying here takes deliberate attention, especially when something unexpected arrives.', start: 'keep the signals flowing and the load light, so there’s room for what emerges.' },
  orgNear: { feels: 'A little behind. Sometimes surprised by what the team could already handle.', senses: 'Ready to take on more than it’s being asked to. Some of its capacity sits idle.', challenge: 'The organisation isn’t used to its full potential. Freed-up time drifts back into busywork.', start: 'put the organisation’s spare capacity to work, with clear priorities and decisions handed closer to the work.' },
  orgFar: { feels: 'Out of step. Still managing what no longer needs managing.', senses: 'Held back. Capable teams wait for permission, and the best people start to leave.', challenge: 'Potential goes to waste. Capacity the organisation has built goes unused, and that cost is invisible from the top.', start: 'leadership alignment first, through one-on-one coaching and mapping who decides what, so the leader can draw on what the organisation can do.' }
};
const LEAD = ['Directing', 'Managing', 'Engaging', 'Empowering', 'Inspiring'];
const ORG = ['Reactive', 'Stable', 'Efficient', 'Adaptive', 'Anticipating'];

const TABS = [
  { key: 'what', label: 'Home', href: '/' },
  { key: 'how', label: 'How we work', href: '/how-we-work' },
  { key: 'thinking', label: 'Our thinking', href: '/our-thinking/' },
  { key: 'events', label: 'Events', href: '/events' },
  { key: 'story', label: 'Our story', href: '/our-story/' },
  { key: 'contact', label: 'Let’s talk', href: '/lets-talk' }
];
const ROUTES = { what: '/', how: '/how-we-work', thinking: '/our-thinking/', events: '/events', story: '/our-story/', contact: '/lets-talk' };
const ROUTE_META = {
  what: { title: 'Next Pattern Intel — Make strategy, design, and execution work as one', path: '/', desc: 'Next Pattern Intel is an Ottawa-based boutique firm dedicated to strategy, design, and execution. We find and remove the bottlenecks that slow growing businesses down, reduce the load through optimisation and waste reduction, and help leaders find their next step.' },
  how: { title: 'How we work — Next Pattern Intel', path: '/how-we-work', desc: 'Our principles shape how we listen. The signals show us where to look. Our six-step process builds the answer with you.' },
  thinking: { title: 'Our thinking | Next Pattern Intel', path: '/our-thinking/', desc: 'Short, interactive reads on why organisations get stuck, how signals change on the way up, and how small tasks add up.' },
  events: { title: 'Events — Next Pattern Intel', path: '/events', desc: 'The Dialogue series and the Sensing and Shaping series from Next Pattern Intel.' },
  contact: { title: 'Let’s talk — Next Pattern Intel', path: '/lets-talk', desc: 'Reach out to Next Pattern Intel in Ottawa and across Canada to request your Alignment Assessment or ask about an event.' }
};
const THINKING_QUESTIONS = [
  'Why do good organisations get stuck?',
  'Why does growth always cost more than planned?',
  'Why does all the effort never move the organisation forward?',
  'What isn’t reaching the top?'
];
const THINKING_ARTICLES = [
  {
    slug: 'what-are-signals',
    url: '/our-thinking/what-are-signals/',
    topicKey: 'signals',
    topic: 'Signals',
    title: 'What are signals?',
    summary: 'How information changes on its way to the top, and why good decisions fail.',
    readTime: '4-minute read',
    readShort: '4-minute read',
    borderColor: '#1B2A44',
    kind: 'signals',
    body: [
      'A signal is anything that tells you how the work is really going. A delay, a workaround, a complaint, a number that doesn’t add up.',
      'Every organisation works in layers. Leadership sets the direction. Management organises and oversees the work. The people doing the work deliver it. Underneath sit the systems and information everyone relies on.',
      'Direction travels down through those layers. Signals travel back up.',
      'Signals start where the work happens. On their way to the top, they get summarised, softened, averaged, and delayed. Nobody does this on purpose. Each layer passes on what seems most important from where it stands.',
      'By the time a signal reaches leadership, it can look very different. Leaders aren’t making bad decisions. They’re making good decisions on signals that have changed on the way up.',
      'Follow one signal below and watch it change.'
    ],
    howToUse: 'Step through the story, and watch how one signal changes as it moves up the layers.',
    limits: 'Real signals don’t travel in a straight line. They come from many places at once, and some get lost entirely. That’s why we map every signal, not just one.',
    takeaway: 'Better decisions start with signals that reach the top unchanged.'
  },
  {
    slug: 'growing-at-the-same-pace',
    url: '/our-thinking/growing-at-the-same-pace/',
    topicKey: 'leadership',
    topic: 'Leadership and the organisation',
    title: 'Are you growing at the same pace?',
    summary: 'Each side grows in stages. See how well yours fit.',
    readTime: '3-minute read',
    readShort: '3-minute read',
    borderColor: '#E98973',
    kind: 'gap',
    body: [
      'Every organisation grows in stages. So does the way its leaders decide and act.',
      'When the two move at the same pace, things work. Decisions land, people have room, and change sticks.',
      'When leadership moves faster than the organisation can follow, people feel stretched. Good ideas stall, and the best people start to burn out.',
      'When the organisation is ready for more than leadership is asking, its potential sits unused.',
      'Neither side is wrong. It’s about fit. Try it below.'
    ],
    howToUse: 'Pick where your leadership is today, then where your organisation is. Then see how well they fit.',
    limits: 'This is a conversation starter, not a diagnosis. Real organisations are uneven. One team may be ahead while another is behind. The assessment looks at each part separately.',
    takeaway: 'Growth works best when leadership and the organisation move together.'
  },
  {
    slug: 'how-small-tasks-add-up',
    url: '/our-thinking/how-small-tasks-add-up/',
    topicKey: 'waste',
    topic: 'Waste',
    title: 'How one small task adds up',
    summary: 'A few minutes here and there can quietly cost you weeks a year.',
    readTime: '3-minute read',
    readShort: '3-minute read',
    borderColor: '#1F6F78',
    kind: 'calc',
    body: [
      'Most waste doesn’t look like waste. It looks like a few minutes here and there.',
      'Re-entering the same information. Waiting for one more approval. Fixing a mistake from a handoff. On its own, each one feels too small to matter.',
      'But small tasks repeat. They repeat every week, for every person who does them. Add it up, and a few minutes can turn into weeks of work a year.',
      'Try it with a task from your own week.'
    ],
    howToUse: 'Set how many people, and how many minutes a day.',
    limits: 'These numbers are a rough guide, not an audit. Not every repeated task is waste. Some checks protect you, and removing them would cost more. And fixing one task rarely fixes the problem. Small tasks usually come from how the work is set up, so the real gains come from fixing the flow, not just one step. The goal isn’t to cut people. It’s to give their time back to the work that matters.',
    takeaway: 'Small tasks are rarely small. They’re a sign of how the work is set up.'
  },
  {
    slug: 'every-organisation-has-a-production-line',
    url: '/our-thinking/every-organisation-has-a-production-line/',
    topicKey: 'workflow',
    topic: 'Workflow',
    title: 'Every organisation has a production line',
    pageTitle: 'Every organisation has a production line | Next Pattern Intel',
    summary: 'You may not make anything, but work still moves like a line.',
    metaDesc: 'You may not make anything, but work still moves through your organisation like a line. Here’s how it breaks under pressure, and what changes when it’s redesigned.',
    readTime: '3-minute read',
    readShort: '3-minute read',
    borderColor: '#8A6A2F',
    kind: 'line',
    body: [
      'You may not make anything. But work still arrives, gets checked, gets decided, and gets passed on: a request, an application, an invoice, a client file, a new hire. That’s a workflow. And like any production line, it has bottlenecks, rework, and a limit to what people can carry.',
      'Most organisations never look at it that way. So the waste stays invisible, and the answer becomes more people, more hours, or more pressure.',
      { lead: 'One example.', p: 'In an operation Valentin led before co-founding Next Pattern Intel, a small, stretched team was carrying a heavy, high-stakes workload with constant turnover. By redesigning the workflow with the people who did the work, about a quarter of the operating cost was freed up, errors fell by more than 90%, output more than doubled in a shorter working day, and new staff became productive in a quarter of the time.' },
      'Then a sudden surge hit, with a backlog expected to take more than a week of overtime. The team cleared it in a single shift, without a single error.',
      'It’s a well-known pattern in operations: speed up any step except the slowest one, and you just move the pile.',
      'Push the line below, and decide how you’d fix it.'
    ],
    howToUse: 'Follow one invoice through the line.',
    limits: 'This is a simple line with four steps. Real workflows branch, loop, and overlap, and the bottleneck isn’t always where you expect. That’s why we map yours with the people who do the work.',
    takeaway: 'Performance and people’s health aren’t a trade-off. Find the workflow, design it around what people can carry, and both improve.'
  }
];
function splitArticleParas(body) {
  if (!Array.isArray(body) || !body.length) return { col1: [], col2: [] };
  const norm = body.map((item) => (typeof item === 'string'
    ? { hasLead: false, lead: '', p: item, len: item.length }
    : { hasLead: !!item.lead, lead: item.lead || '', p: item.p || '', len: (item.lead ? item.lead.length + 1 : 0) + (item.p || '').length }));
  if (norm.length === 1) return { col1: [], col2: norm };
  const total = norm.reduce((a, b) => a + b.len, 0);
  let bestK = 1;
  let bestDiff = Infinity;
  let acc = 0;
  for (let k = 1; k < norm.length; k++) {
    acc += norm[k - 1].len;
    const diff = Math.abs(total - 2 * acc);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestK = k;
    }
  }
  return {
    col1: norm.slice(0, bestK),
    col2: norm.slice(bestK)
  };
}
const PL_LINES = {
  today: {
    steps: [
      { name: 'Received', slotKey: 'start' },
      { name: 'Checked', slotKey: 'check' },
      { name: 'Approved', slotKey: 'approve', isApproval: true },
      { name: 'Paid', slotKey: 'end' }
    ],
    focusIdx: 2
  },
  ai: {
    steps: [
      { name: 'Received', slotKey: 'start' },
      { name: 'AI checks', slotKey: 'check', isAiStep: true },
      { name: 'Approved', slotKey: 'approve', isApproval: true },
      { name: 'Paid', slotKey: 'end' }
    ],
    focusIdx: 2
  },
  redesigned: {
    steps: [
      { name: 'Received', slotKey: 'start' },
      { name: 'Checked and approved', slotKey: 'merged', isMerged: true },
      { name: 'Paid', slotKey: 'end' }
    ],
    focusIdx: 1
  },
  'redesigned-ai': {
    steps: [
      { name: 'Received', slotKey: 'start' },
      { name: 'Checked and approved', slotKey: 'merged', isMerged: true, hasAiTab: true },
      { name: 'Paid', slotKey: 'end' }
    ],
    focusIdx: 1
  }
};
const PL_FIXES = [
  { key: 'asis', label: 'As it is', captionLabel: 'as it is' },
  { key: 'people', label: 'More people', captionLabel: 'more people' },
  { key: 'ai', label: 'Add AI', captionLabel: 'add AI' },
  { key: 'redesign', label: 'Redesign', captionLabel: 'redesign' },
  { key: 'redesign-ai', label: 'Redesign + AI', captionLabel: 'redesign + AI' }
];
const PL_WEEKS = [
  { key: 'normal', label: 'Normal', captionLabel: 'Normal week', ariaLabel: 'normal week' },
  { key: 'busy', label: 'Busy', captionLabel: 'Busy week', ariaLabel: 'busy week' },
  { key: 'surge', label: 'Surge', captionLabel: 'Surge week', ariaLabel: 'surge week' }
];
const PL_SCENARIOS = {
  asis: {
    normal: { line: 'today', queues: [0, 0, 1, 0], load: 85, outcome: 'Flows', outcomeKey: 'flows', result: 'A normal week. It works, just.', second: '' },
    busy: { line: 'today', queues: [1, 2, 9, 0], load: 105, outcome: 'Stalls', outcomeKey: 'stalls', result: 'A busy week. Work piles up at approval.', second: '1 in 12 invoices sent back to the start.' },
    surge: { line: 'today', queues: [3, 6, 24, 0], load: 130, outcome: 'Backs up', outcomeKey: 'backs-up', result: 'A surge. The backlog grows faster than you can clear it.', second: 'Overtime becomes the only answer.' }
  },
  people: {
    normal: { line: 'today', queues: [0, 0, 0, 0], load: 65, outcome: 'Flows', outcomeKey: 'flows', result: 'Calm, but you’re paying for people you don’t need yet.', second: '' },
    busy: { line: 'today', queues: [0, 1, 6, 0], load: 90, outcome: 'Stalls', outcomeKey: 'stalls', result: 'A little better. The pile still forms at approval.', second: 'The new people can’t approve.' },
    surge: { line: 'today', queues: [0, 1, 22, 0], load: 115, outcome: 'Backs up', outcomeKey: 'backs-up', result: 'More people, same bottleneck.', second: 'Costs go up, and the pile is still stuck at approval.' }
  },
  ai: {
    normal: { line: 'ai', queues: [0, 0, 2, 0], load: 75, outcome: 'Flows', outcomeKey: 'flows', result: 'On a quiet week, AI saves time.', second: 'Its mistakes are easy to catch.' },
    busy: { line: 'ai', queues: [0, 0, 16, 0], load: 110, outcome: 'Backs up', outcomeKey: 'backs-up', result: 'AI pushes work to approval faster than people can approve it.', second: '' },
    surge: { line: 'ai', queues: [0, 0, 31, 0], load: 125, outcome: 'Backs up', outcomeKey: 'backs-up', result: 'AI checks faster, so work reaches approval even faster.', second: 'The pile grows, its mistakes come back too, and you’re paying for the tools.' }
  },
  redesign: {
    normal: { line: 'redesigned', queues: [0, 0, 0], load: 55, outcome: 'Flows', outcomeKey: 'flows', result: 'Calm, with time to spare for improvement.', second: '' },
    busy: { line: 'redesigned', queues: [0, 1, 0], load: 80, outcome: 'Flows', outcomeKey: 'flows', result: 'Busy, and still flowing.', second: '' },
    surge: { line: 'redesigned', queues: [2, 5, 0], load: 105, outcome: 'Stalls', outcomeKey: 'stalls', result: 'Same surge, redesigned. It clears in a day.', second: 'Two steps became one: fewer handoffs, fewer errors.' }
  },
  'redesign-ai': {
    normal: { line: 'redesigned-ai', queues: [0, 0, 0], load: 45, outcome: 'Flows', outcomeKey: 'flows', result: 'Time freed for the work that matters.', second: '' },
    busy: { line: 'redesigned-ai', queues: [0, 0, 0], load: 65, outcome: 'Flows', outcomeKey: 'flows', result: 'A busy week feels like a normal one.', second: '' },
    surge: { line: 'redesigned-ai', queues: [0, 1, 0], load: 80, outcome: 'Flows', outcomeKey: 'flows', result: 'Now AI helps, because it’s built into a step that already flows.', second: 'Redesign first, then build AI in.' }
  }
};
const PL_TILTS = [-1.5, 1, -1, 1.5];
const PL_MINI_TILTS = [-8, 6, -5, 9, -7, 4, -9, 7, -4, 8, -6, 5];
const CALC_BOUNDS = {
  calcPeople: { rawKey: 'calcPeopleRaw', min: 1, max: 500, step: 1, def: 12 },
  calcMin: { rawKey: 'calcMinRaw', min: 5, max: 120, step: 5, def: 10 },
  calcRate: { rawKey: 'calcRateRaw', min: 20, max: 300, step: 5, def: 50 }
};
const HASH_TAB = {
  'going-on': 'what', 'going-on-h': 'what', 'whats-really-going-on': 'what', 'who-we-are': 'what', 'whoare-h': 'what', 'hear-h': 'what', hearing: 'what', whoare: 'what', 'what-you-get': 'what', 'what-changes': 'what', what: 'what', 'what-we-do-next': 'what', assessment: 'what', 'alignment-assessment': 'what', 'the-alignment-assessment': 'what', tailored: 'what', who: 'what',
  'how-map': 'how', 'how-it-fits-together': 'how', howmap: 'how', roadmap: 'how', 'map-h': 'how', principles: 'how', 'living-system': 'how', 'people-h': 'how', people: 'how', signals: 'how', 'sg-h': 'how', method: 'how', process: 'how', 'two-ways': 'how', 'two-ways-to-work-with-us': 'how', 'two-ways-we-can-work-together': 'how', ways: 'how', 'ways-h': 'how',
  articles: 'thinking', 'thinking-list': 'thinking', 'our-thinking': 'thinking', gap: 'thinking',
  dialogue: 'events', workshops: 'events', upcoming: 'events', 'upcoming-h': 'events', footer: 'events'
};
const HASH_ALIAS = {
  hearing: 'who-we-are',
  'hear-h': 'who-we-are',
  'going-on': 'who-we-are',
  'going-on-h': 'who-we-are',
  'whats-really-going-on': 'who-we-are',
  whoare: 'who-we-are',
  'alignment-assessment': 'assessment',
  'the-alignment-assessment': 'assessment',
  'what-we-do-next': 'what',
  'how-it-fits-together': 'how-map',
  howmap: 'how-map',
  roadmap: 'how-map',
  'thinking-list': 'articles',
  people: 'principles',
  'living-system': 'principles',
  process: 'method',
  ways: 'two-ways',
  'two-ways-to-work-with-us': 'two-ways',
  'two-ways-we-can-work-together': 'two-ways'
};
const CONTACT_EMAIL = 'info@nextpatternintel.com';
const NEXT_STEPS = [
  { n: '01', t: 'You reach out.', d: 'Request an assessment, ask about an event, or just tell us where you are.' },
  { n: '02', t: 'We understand who you are.', d: 'Your principles, your identity, and where you are today, before anything is proposed.' },
  { n: '03', t: 'A clear next step.', d: 'Your assessment scope, your confirmed seat, or an honest answer if we’re not the right fit.' }
];
const MSG_HINT = {
  'The Alignment Assessment': 'Tell us a little about what’s happening in your organisation.',
  'The Dialogue series': 'For example, I’d like to hear about upcoming Dialogue series dates.',
  'The Sensing and Shaping series': 'For example, we’re planning a leadership offsite and want to map how our teams work together.',
  'General enquiry': 'Tell us what you’d like to talk about.'
};
const MSG_HINT_DEFAULT = 'A few sentences is plenty.';

const UPCOMING = [
  { date: '[Date]', kind: 'Dialogue Series', topic: '[Topic of the conversation]', place: '[City]', reason: 'dialogue' },
  { date: '[Date]', kind: 'Sensing and Shaping Series', topic: '[Session theme]', place: '[City]', reason: 'workshop' },
  { date: '[Date]', kind: 'Dialogue Series', topic: '[Topic of the conversation]', place: '[City]', reason: 'dialogue' }
];
const REASONS = [
  'The Alignment Assessment',
  'The Dialogue series',
  'The Sensing and Shaping series',
  'General enquiry'
];
const FIELDS = [
  { name: 'name', label: 'Your name', type: 'text', auto: 'name' },
  { name: 'email', label: 'Email', type: 'email', auto: 'email' },
  { name: 'org', label: 'Organisation', type: 'text', auto: 'organization' },
  { name: 'role', label: 'Role', type: 'text', auto: 'organization-title' }
];
class Component extends DCLogic {
  constructor() {
    super();
    this._reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const initTab = this.tabFromLoc();
    const initArticle = this.articleFromLoc();
    const initHeroKey = this.currentHeroKey(initTab, initArticle);
    const initHeroSeen = initHeroKey ? this.enterHero(initHeroKey) : false;
    const howInitPatch = (initTab === 'how' && initHeroSeen) ? { placed: [true, false, false, false, false, false], started: true, howDemo: 'done' } : null;
    if (howInitPatch) this._introSet = true;
    const initClosed = !!this._reduce || (initTab === 'what' && initHeroSeen);
    const pre = initTab === 'contact' ? this.contactPrefillFromLoc(null, {}) : {};
    let th = 'light';
    try { th = localStorage.getItem('npi-theme') === 'dark' ? 'dark' : 'light'; } catch (e) {}
    this.state = Object.assign({
      tab: initTab,
      articleSlug: initArticle,
      lens: 'stuck',
      flow: 'asis',
      closed: initClosed,
      lensInteracted: false,
      theme: th,
      calcPeople: 12,
      calcMin: 10,
      calcRate: 50,
      calcShowCost: false,
      calcPeopleRaw: null,
      calcMinRaw: null,
      calcRateRaw: null,
      plStep: 1,
      plFix: 'asis',
      plWeek: 'normal',
      plSource: 'story',
      plGridOpen: false
    }, pre, howInitPatch || {});
  }
  articleFromLoc(loc) {
    const l = loc || (typeof window !== 'undefined' ? window.location : null);
    if (!l) return '';
    const p = (l.pathname || '/').replace(/\/+$/, '') || '/';
    const m = p.match(/^\/our-thinking\/([^/]+)$/);
    if (m) {
      const slug = m[1].toLowerCase();
      if (THINKING_ARTICLES.some((a) => a.slug === slug)) return slug;
    }
    return '';
  }
  contactPrefillFromLoc(loc, curSt) {
    const l = loc || (typeof window !== 'undefined' ? window.location : null);
    if (!l || !l.search) return {};
    try {
      const sp = new URLSearchParams(l.search);
      const rRaw = (sp.get('reason') || '').trim().toLowerCase();
      const lRaw = (sp.get('lens') || '').trim().toLowerCase();
      let reason = '';
      if (rRaw === 'assessment' || rRaw === 'the alignment assessment' || rRaw === 'alignment-assessment') reason = 'The Alignment Assessment';
      else if (rRaw === 'dialogue' || rRaw === 'the dialogue series') reason = 'The Dialogue series';
      else if (rRaw === 'sensing' || rRaw === 'workshops' || rRaw === 'sensing-and-shaping' || rRaw === 'the sensing and shaping series') reason = 'The Sensing and Shaping series';
      else if (rRaw === 'general' || rRaw === 'general enquiry') reason = 'General enquiry';
      let assessmentLens = '';
      if (lRaw === 'stuck') assessmentLens = 'stuck';
      else if (lRaw === 'grow' || lRaw === 'ready-to-grow') assessmentLens = 'grow';
      else if (reason === 'The Alignment Assessment' && curSt && curSt.lensInteracted) {
        assessmentLens = curSt.lens === 'grow' ? 'grow' : 'stuck';
      }
      const patch = {};
      if (reason) patch.reason = reason;
      if (reason === 'The Alignment Assessment' || assessmentLens) patch.assessmentLens = assessmentLens;
      return patch;
    } catch (e) {
      return {};
    }
  }
  tabFromLoc(loc) {
    const l = loc || (typeof window !== 'undefined' ? window.location : null);
    if (!l) return 'what';
    const p = (l.pathname || '/').replace(/\/+$/, '') || '/';
    if (p === '/how-we-work') return 'how';
    if (p === '/our-thinking' || p.indexOf('/our-thinking/') === 0) return 'thinking';
    if (p === '/events') return 'events';
    if (p === '/lets-talk') return 'contact';
    const raw = (l.hash || '').replace(/^#/, '').toLowerCase();
    const h = HASH_ALIAS[raw] || raw;
    if (h && HASH_TAB[h]) return HASH_TAB[h];
    return 'what';
  }
  syncHead(tab, articleSlug) {
    if (typeof document === 'undefined') return;
    const slug = typeof articleSlug === 'string' ? articleSlug : ((this.state || {}).articleSlug || '');
    const art = tab === 'thinking' && slug ? THINKING_ARTICLES.find((a) => a.slug === slug) : null;
    if (art) {
      document.title = art.pageTitle || (art.title + ' | Our thinking | Next Pattern Intel');
      const can = document.querySelector('link[rel="canonical"]');
      if (can) can.setAttribute('href', 'https://www.nextpatternintel.com' + art.url);
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute('content', art.metaDesc || art.summary);
      return;
    }
    const m = ROUTE_META[tab] || ROUTE_META.what;
    document.title = m.title;
    const can = document.querySelector('link[rel="canonical"]');
    if (can) can.setAttribute('href', 'https://www.nextpatternintel.com' + m.path);
    const desc = document.querySelector('meta[name="description"]');
    if (desc && m.desc) desc.setAttribute('content', m.desc);
  }
  saveHistoryScroll() {
    if (typeof window === 'undefined' || !window.history || location.protocol === 'file:') return;
    try {
      const prev = (window.history.state && typeof window.history.state === 'object') ? window.history.state : {};
      const y = Math.round(window.scrollY || window.pageYOffset || 0);
      if (prev.npiScrollY !== y) window.history.replaceState(Object.assign({}, prev, { npiScrollY: y }), '');
    } catch (e) {}
  }
  pushRoute(t, hash, replace, customUrl) {
    if (typeof window === 'undefined' || !window.history || location.protocol === 'file:') return;
    const base = customUrl || (ROUTES[t] || '/');
    const h = hash ? (hash.charAt(0) === '#' ? hash : '#' + hash) : '';
    const nextUrl = base + h;
    const curUrl = (location.pathname || '/') + (location.search || '') + (location.hash || '');
    if (curUrl === nextUrl) return;
    if (!replace) this.saveHistoryScroll();
    try { window.history[replace ? 'replaceState' : 'pushState']({ tab: t, hash: h }, '', nextUrl); } catch (e) {}
  }
  scrollToHash(hash, instant) {
    const raw = String(hash || '').replace(/^#/, '').toLowerCase();
    if (!raw || raw === 'top') { window.scrollTo({ top: 0, behavior: instant ? 'instant' : 'smooth' }); return true; }
    const id = HASH_ALIAS[raw] || raw;
    let el = document.getElementById(id);
    if (!el && id === 'talk') el = document.getElementById('footer');
    if (!el && id === 'footer') el = document.getElementById('talk');
    if (!el) return false;
    try { this.hscroll(); } catch (e) {}
    const sm = parseFloat(getComputedStyle(el).scrollMarginTop);
    const off = !isNaN(sm) ? sm : (/^(SECTION|FOOTER)$/i.test(el.tagName) ? 0 : 88);
    const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - off);
    if (instant) {
      const rootEl = document.documentElement;
      const prev = rootEl.style.scrollBehavior;
      rootEl.style.scrollBehavior = 'auto';
      this._lastY = y;
      window.scrollTo(0, y);
      rootEl.style.scrollBehavior = prev;
    } else {
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    return true;
  }
  isPlainNav(e) {
    return !e || (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && (typeof e.button !== 'number' || e.button === 0));
  }
  goRoute(t, e) {
    if (t === 'story') {
      if ((this.state || {}).menuOpen) this.setState({ menuOpen: false });
      return;
    }
    if (e && e.currentTarget && e.currentTarget.tagName === 'A' && !this.isPlainNav(e)) return;
    if (e && e.preventDefault) e.preventDefault();
    if (t === 'thinking') {
      this.setTab('thinking', { menuOpen: false, articleSlug: '' }, '', '/our-thinking/');
      return;
    }
    this.setTab(t, { menuOpen: false, articleSlug: '' });
  }
  openArticle(slug, e) {
    if (e && e.currentTarget && e.currentTarget.tagName === 'A' && !this.isPlainNav(e)) return;
    if (e && e.preventDefault) e.preventDefault();
    const art = THINKING_ARTICLES.find((a) => a.slug === slug);
    if (!art) return;
    this.setTab('thinking', { menuOpen: false, articleSlug: art.slug }, '', art.url);
  }
  backToThinking(e) {
    if (e && e.currentTarget && e.currentTarget.tagName === 'A' && !this.isPlainNav(e)) return;
    if (e && e.preventDefault) e.preventDefault();
    this.setTab('thinking', { menuOpen: false, articleSlug: '' }, '#articles', '/our-thinking/');
    requestAnimationFrame(() => this.scrollToHash('#articles', true));
    setTimeout(() => this.scrollToHash('#articles', true), 60);
  }
  goHomeLogo(e) {
    if (e && e.currentTarget && e.currentTarget.tagName === 'A' && !this.isPlainNav(e)) return;
    if (e && e.preventDefault) e.preventDefault();
    this.setTab('what', { menuOpen: false });
  }
  currentHeroKey(tab, art) {
    const t = tab || (this.state || {}).tab || 'what';
    const a = art !== undefined ? art : ((this.state || {}).articleSlug || '');
    if (t === 'thinking' && a) return '';
    return (t === 'what' || t === 'how' || t === 'thinking' || t === 'events' || t === 'contact') ? t : '';
  }
  isBackForwardNav() {
    try {
      const nav = typeof performance !== 'undefined' && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      return !!(nav && nav.type === 'back_forward');
    } catch (e) { return false; }
  }
  readHeroSeen(key) {
    if (!key) return false;
    try { return sessionStorage.getItem('npi-hero-' + key) === '1'; } catch (e) { return false; }
  }
  writeHeroSeen(key) {
    if (!key) return;
    try { sessionStorage.setItem('npi-hero-' + key, '1'); } catch (e) {}
  }
  enterHero(key) {
    this._heroVisitSeen = this._heroVisitSeen || {};
    if (!key) return false;
    const seen = !!this._reduce || this.isBackForwardNav() || this.readHeroSeen(key);
    this._heroVisitSeen[key] = seen;
    this.writeHeroSeen(key);
    return seen;
  }
  isHeroSeen(key) {
    return !!(key && this._heroVisitSeen && this._heroVisitSeen[key]);
  }
  componentDidMount() {
    this._t0 = performance.now();
    let th = 'light';
    try { th = localStorage.getItem('npi-theme') === 'dark' ? 'dark' : 'light'; } catch (e) {}
    document.documentElement.setAttribute('data-theme', th);
    this._reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this._onResize = () => { this.measureSoon(); this._parDirty = true; this.parallaxSoon(); this.measureHero(); };
    window.addEventListener('resize', this._onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { this.measureSoon(); this.measureHero(); });
    const initTab = this.tabFromLoc();
    const initArticle = this.articleFromLoc();
    const initPre = initTab === 'contact' ? this.contactPrefillFromLoc(null, this.state) : {};
    this.syncHead(initTab, initArticle);
    if (typeof window !== 'undefined' && (window.location.pathname || '/') === '/' && window.location.hash && initTab !== 'what') {
      this.pushRoute(initTab, window.location.hash, true);
    }
    const initHeroKey = this.currentHeroKey(initTab, initArticle);
    const initHeroSeen = initHeroKey ? this.isHeroSeen(initHeroKey) : false;
    const im = this.introMode();
    const howInitPatch = (initTab === 'how' && initHeroSeen) ? { placed: [true, false, false, false, false, false], started: true, howDemo: 'done' } : null;
    if (howInitPatch) this._introSet = true;
    const initClosed = !!this._reduce || (initTab === 'what' && initHeroSeen);
    this.setState(Object.assign({ tab: initTab, articleSlug: initArticle, lens: 'stuck', flow: 'asis', closed: initClosed, lensInteracted: false, theme: th, heroNextHide: false, heroNextBob: false, contactLoadedAt: Date.now() }, initPre, howInitPatch || {}));
    if (initTab === 'what' && !initClosed) {
      this._t = setTimeout(() => this.setState({ closed: true }), im === 'm' ? 6100 : im === 'd' ? 6050 : 350);
    }
    this._t0 = performance.now();
    if (im) this._introT = setTimeout(() => { this.setState({ introDone: true }); if (this._board) this.boardStart(); }, im === 'm' ? 5850 : 5800);
    if (im === 'd') { this.introPlace(); requestAnimationFrame(() => this.introPlace()); }
    this.startHeroBob();
    this._onScroll = () => {
      const y = window.scrollY, dy = y - (this._lastY || 0); this._lastY = y;
      const st = this.state || {};
      const sc = st.scrolled ? y > 16 : y > 54;
      let hide = !!st.hideHead;
      if (window.innerWidth < 760 && !st.menuOpen) { if (y > 90 && dy > 4) hide = true; else if (dy < -4 || y <= 90) hide = false; } else hide = false;
      const vh = window.innerHeight || 800;
      const nextHide = y > vh * 0.4;
      if (y > 4 && this._heroBobT) { clearTimeout(this._heroBobT); this._heroBobT = null; }
      const clearBob = y > 4 && !!st.heroNextBob;
      if (sc !== !!st.scrolled || hide !== !!st.hideHead || nextHide !== !!st.heroNextHide || clearBob) {
        this.setState({ scrolled: sc, hideHead: hide, heroNextHide: nextHide, heroNextBob: clearBob ? false : st.heroNextBob });
      }
      clearTimeout(this._saveScrollT);
      this._saveScrollT = setTimeout(() => this.saveHistoryScroll(), 120);
      this.parallaxSoon();
      this.fabScroll();
    };
    this._onPageHideSave = () => { this.saveHistoryScroll(); };
    window.addEventListener('pagehide', this._onPageHideSave);
    this._onPageShow = (e) => {
      if (e && e.persisted) {
        const hk = this.currentHeroKey();
        if (hk && !this.isHeroSeen(hk)) {
          this._heroVisitSeen = this._heroVisitSeen || {};
          this._heroVisitSeen[hk] = true;
          this.writeHeroSeen(hk);
          this.setState({});
        }
      }
    };
    window.addEventListener('pageshow', this._onPageShow);
    this._onMouse = (e) => { this._mx = (e.clientX / window.innerWidth - 0.5) * 2; this._my = (e.clientY / window.innerHeight - 0.5) * 2; this.parallaxSoon(); };
    if (!this._reduce) window.addEventListener('mousemove', this._onMouse, { passive: true });
    window.addEventListener('scroll', this._onScroll, { passive: true });
    this._onTrack = this._onTrack || ((e) => { const t = e.target; if (t && t.hasAttribute && t.hasAttribute('data-track')) { const sec = t.closest('[data-hs]'); if (sec) this.hsTint(sec, t, t.scrollLeft / Math.max(1, t.scrollWidth - t.clientWidth)); } });
    document.addEventListener('scroll', this._onTrack, { passive: true, capture: true });
    this._onKey = this._onKey || ((e) => { const st = this.state || {}; if (e.key === 'Escape' && (st.menuOpen || st.posterOpen)) { this.setState({ menuOpen: false, posterOpen: false }); requestAnimationFrame(() => this.fabScroll()); } });
    document.addEventListener('keydown', this._onKey);
    this._onPop = (e) => {
      const prevTab = (this.state || {}).tab;
      const nextTab = this.tabFromLoc();
      const nextArticle = this.articleFromLoc();
      if (prevTab === 'how' && nextTab !== 'how') this.stopHowDemo();
      this.syncHead(nextTab, nextArticle);
      this.audioStop();
      const popHeroKey = this.currentHeroKey(nextTab, nextArticle);
      const popHeroSeen = popHeroKey ? this.enterHero(popHeroKey) : false;
      const popPre = nextTab === 'contact' ? this.contactPrefillFromLoc(null, this.state) : {};
      const popHeroPatch = {};
      if (nextTab === 'what') {
        clearTimeout(this._t);
        popHeroPatch.closed = !!this._reduce || popHeroSeen;
        popHeroPatch.lensInteracted = false;
      } else if (nextTab === 'how' && popHeroSeen && !this._introSet) {
        this._introSet = true;
        popHeroPatch.placed = [true, false, false, false, false, false];
        popHeroPatch.started = true;
        popHeroPatch.howDemo = 'done';
      }
      const savedY = (e && e.state && typeof e.state.npiScrollY === 'number') ? e.state.npiScrollY : null;
      const vh = window.innerHeight || 800;
      const restoredSc = savedY !== null ? savedY > 54 : false;
      const restoredHideNext = savedY !== null ? savedY > vh * 0.4 : false;
      this.setState(Object.assign({ tab: nextTab, articleSlug: nextArticle, menuOpen: false, scrolled: restoredSc, hideHead: false, heroNextHide: restoredHideNext, heroNextBob: false }, popPre, popHeroPatch));
      if (nextTab === 'what' && !popHeroPatch.closed) {
        this._t = setTimeout(() => this.setState({ closed: true }), 350);
      }
      const h = window.location.hash;
      if (savedY !== null) {
        const restore = () => {
          const rootEl = document.documentElement;
          const prev = rootEl.style.scrollBehavior;
          rootEl.style.scrollBehavior = 'auto';
          this._lastY = savedY;
          window.scrollTo(0, savedY);
          rootEl.style.scrollBehavior = prev;
        };
        restore();
        requestAnimationFrame(() => { restore(); this.fabScroll(); this.parallaxSoon(); });
        setTimeout(() => { restore(); this.fabScroll(); this.parallaxSoon(); }, 50);
      } else if (h && h !== '#') {
        requestAnimationFrame(() => this.scrollToHash(h, true));
        setTimeout(() => this.scrollToHash(h, true), 60);
      } else {
        requestAnimationFrame(() => { this.fabScroll(); this.parallaxSoon(); });
      }
    };
    window.addEventListener('popstate', this._onPop);
    this._onHash = () => {
      const h = window.location.hash;
      if (!h) return;
      const raw = h.replace(/^#/, '').toLowerCase();
      const id = HASH_ALIAS[raw] || raw;
      const targetTab = HASH_TAB[id];
      if (targetTab && targetTab !== (this.state || {}).tab) {
        this.syncHead(targetTab);
        const hashHeroKey = this.currentHeroKey(targetTab, '');
        const hashHeroSeen = hashHeroKey ? this.enterHero(hashHeroKey) : false;
        const hashPatch = { tab: targetTab, menuOpen: false };
        if (targetTab === 'what') {
          clearTimeout(this._t);
          hashPatch.closed = !!this._reduce || hashHeroSeen;
          hashPatch.lensInteracted = false;
        } else if (targetTab === 'how' && hashHeroSeen && !this._introSet) {
          this._introSet = true;
          hashPatch.placed = [true, false, false, false, false, false];
          hashPatch.started = true;
          hashPatch.howDemo = 'done';
        }
        this.setState(hashPatch);
        if (targetTab === 'what' && !hashPatch.closed) {
          this._t = setTimeout(() => this.setState({ closed: true }), 350);
        }
        setTimeout(() => { this.pushRoute(targetTab, '#' + id, true); this.scrollToHash(id, true); }, 90);
      } else {
        if (targetTab && targetTab !== 'what' && (window.location.pathname || '/') === '/') {
          setTimeout(() => this.pushRoute(targetTab, '#' + id, true), 20);
        }
        setTimeout(() => this.scrollToHash(id, false), 20);
      }
    };
    window.addEventListener('hashchange', this._onHash);
    const initHash = typeof window !== 'undefined' ? window.location.hash : '';
    const initSavedY = (typeof window !== 'undefined' && window.history && window.history.state && typeof window.history.state.npiScrollY === 'number') ? window.history.state.npiScrollY : null;
    const isBF = this.isBackForwardNav();
    setTimeout(() => {
      this.parallaxSoon();
      this.fabScroll();
      if (isBF && initSavedY !== null) { this._lastY = initSavedY; window.scrollTo(0, initSavedY); }
      else if (initHash && initHash !== '#') this.scrollToHash(initHash, true);
    }, 60);
    if (isBF && initSavedY !== null) setTimeout(() => { this._lastY = initSavedY; window.scrollTo(0, initSavedY); }, 260);
    else if (initHash && initHash !== '#') setTimeout(() => this.scrollToHash(initHash, true), 260);
  }
  fabScroll() {
    if (window.innerWidth > 760) return;
    const fab = document.querySelector('.np-mfab'); if (!fab) return;
    const st = this.state || {}, vh = window.innerHeight, y = window.scrollY;
    // "Menu" appears once the first two sections of the page are behind you
    const secs = Array.prototype.filter.call(document.querySelectorAll('section'), (el) => el.offsetParent !== null);
    const second = secs[1];
    const past = second ? second.getBoundingClientRect().bottom < vh * 0.5 : y > vh * 1.5;
    const lbl = past && !st.menuOpen ? '1' : '0';
    if (fab.getAttribute('data-lbl') !== lbl) fab.setAttribute('data-lbl', lbl);
    // a reminder flip: logo turns into the menu icon and back
    if (this._reduce) return;
    const page = st.tab || 'what';
    this._flips = this._flips || {};
    const flip = (key) => {
      if (this._flips[page + key] || this._flipping) return;
      this._flips[page + key] = true; this._flipping = true;
      fab.setAttribute('data-flip', '1');
      this._flipT1 = setTimeout(() => { fab.setAttribute('data-flip', '0'); }, 1500);
      this._flipT2 = setTimeout(() => { this._flipping = false; }, 2300);
    };
    const what = document.getElementById('what');
    if (page === 'what' && what && what.offsetParent !== null) { const r = what.getBoundingClientRect(); if (r.top < vh * 0.6 && r.bottom > 0) flip('what'); }
    if (y + vh > document.documentElement.scrollHeight - vh * 1.2 && y > vh) flip('end');
  }
  audioToggle(key) {
    const st = this.state || {};
    this._auds = this._auds || {};
    let a = this._auds[key];
    if (st.audioOn === key && a) { a.pause(); return; }
    Object.keys(this._auds).forEach((k) => { if (k !== key) { try { this._auds[k].pause(); } catch (e) {} } });
    if (!a) {
      a = this._auds[key] = new Audio(NARRATION[key].src);
      a.preload = 'auto';
      const off = () => { if ((this.state || {}).audioOn === key) this.setState({ audioOn: null }); };
      a.addEventListener('ended', () => { a.currentTime = 0; off(); });
      a.addEventListener('pause', off);
      a.addEventListener('play', () => this.setState({ audioOn: key }));
      a.addEventListener('error', () => { off(); this.setState({ audioMissing: Object.assign({}, (this.state || {}).audioMissing, { [key]: true }) }); });
    }
    const pr = a.play();
    if (pr && pr.catch) pr.catch((err) => { if (!err || err.name !== 'AbortError') this.setState({ audioMissing: Object.assign({}, (this.state || {}).audioMissing, { [key]: true }) }); });
  }
  audioStop() { Object.values(this._auds || {}).forEach((a) => { try { a.pause(); } catch (e) {} }); }
  listenVals(key, px) {
    const st = this.state || {};
    const on = st.audioOn === key, missing = !!(st.audioMissing || {})[key];
    this._lfn = this._lfn || {};
    return {
      [px + 'Playing']: on ? 'true' : 'false',
      [px + 'ListenLabel']: missing ? 'Narration coming soon' : on ? 'Pause' : 'Listen, ' + NARRATION[key].len,
      [px + 'ListenTitle']: NARRATION[key].title,
      [px + 'ListenIcon']: on ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5.5v13l11-6.5z',
      [px + 'Listen']: this._lfn[key] || (this._lfn[key] = () => this.audioToggle(key))
    };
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
  scrollToService(idx, e) {
    if (e && e.target && e.target.closest && e.target.closest('button')) return;
    const sec = document.getElementById('what');
    if (!sec || sec.getAttribute('data-mode') !== 'pin') return;
    const track = sec.querySelector('[data-track]'); if (!track) return;
    const reals = track.querySelectorAll('.hs-panel:not(.hs-clone)');
    if (!reals.length || idx < 0 || idx >= reals.length) return;
    const first = reals[0], last = reals[reals.length - 1], target = reals[idx];
    const startC = first.offsetLeft + first.offsetWidth / 2;
    const endC = last.offsetLeft + last.offsetWidth / 2;
    const targetC = target.offsetLeft + target.offsetWidth / 2;
    const extra = Math.max(1, endC - startC);
    const pr = Math.min(1, Math.max(0, (targetC - startC) / extra));
    const secTop = sec.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.round(secTop + pr * extra), behavior: this._reduce ? 'auto' : 'smooth' });
  }
  hscroll() {
    const root = this._revealRoot || this._root; if (!root) return;
    const vw = window.innerWidth, vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight;
    root.querySelectorAll('[data-hs]').forEach((sec) => {
      const track = sec.querySelector('[data-track]'); if (!track) return;
      const pin = !this._reduce && vw >= 900 && vh >= 500 && docH > vh + 200;
      const mode = pin ? 'pin' : 'swipe';
      if (sec.getAttribute('data-mode') !== mode) sec.setAttribute('data-mode', mode);
      const allPanels = track.querySelectorAll('.hs-panel');
      if (!pin) {
        if (sec.style.height) sec.style.height = '';
        if (track.style.transform) track.style.transform = '';
        for (let k = 0; k < allPanels.length; k++) {
          const p = allPanels[k];
          if (p.style.transform) p.style.transform = '';
          if (p.style.opacity) p.style.opacity = '';
          if (p.style.zIndex) p.style.zIndex = '';
          if (p.hasAttribute('data-active')) p.removeAttribute('data-active');
        }
        this.hsTint(sec, track, track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth));
        return;
      }
      const view = track.parentElement;
      const viewW = view ? view.clientWidth : Math.min(vw, 2560);
      const reals = track.querySelectorAll('.hs-panel:not(.hs-clone)');
      const first = reals[0] || allPanels[0];
      const last = reals[reals.length - 1] || allPanels[allPanels.length - 1];
      if (!first || !last) return;
      const startC = first.offsetLeft + first.offsetWidth / 2;
      const endC = last.offsetLeft + last.offsetWidth / 2;
      const extra = Math.max(0, endC - startC);
      const h = (vh + extra) + 'px';
      if (sec.style.height !== h) sec.style.height = h;
      const r = sec.getBoundingClientRect();
      const pr = Math.min(1, Math.max(0, -r.top / Math.max(1, extra)));
      const curC = startC + pr * extra;
      const tx = viewW / 2 - curC;
      track.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;
      const step = reals.length > 1 ? Math.max(300, (endC - startC) / (reals.length - 1)) : Math.max(320, first.offsetWidth + 26);
      const w0 = first.offsetWidth || 400;
      for (let k = 0; k < allPanels.length; k++) {
        const p = allPanels[k];
        const pC = p.offsetLeft + p.offsetWidth / 2;
        const u = (pC - curC) / step;
        const au = Math.abs(u);
        const clamped = Math.min(1, au);
        const focus = 0.5 * (1 + Math.cos(clamped * Math.PI));
        const sc = 0.88 + 0.2 * focus;
        const op = 0.78 + 0.22 * focus;
        const pull = au <= 1 ? (-u * 0.02 * w0) : (-Math.sign(u) * (0.02 + (au - 1) * 0.12) * w0);
        const active = au < 0.45;
        p.style.transform = `translate3d(${pull.toFixed(1)}px, 0, 0) scale(${sc.toFixed(3)})`;
        p.style.opacity = op.toFixed(3);
        p.style.zIndex = active ? '3' : (au < 0.95 ? '2' : '1');
        if (active) { if (p.getAttribute('data-active') !== '1') p.setAttribute('data-active', '1'); }
        else if (p.hasAttribute('data-active')) p.removeAttribute('data-active');
      }
      const bar = sec.querySelector('[data-hs-bar]'); if (bar) bar.style.transform = `scaleX(${pr.toFixed(3)})`;
      this.hsTint(sec, track, pr);
    });
  }
  hsTint(sec, track, pr) {
    if (!sec.hasAttribute('data-hs-tint')) return;
    const dark = this.isDark();
    const lightCols = Array.prototype.map.call(track.querySelectorAll('[data-bg]'), (n) => n.getAttribute('data-bg')).filter(Boolean);
    if (!lightCols.length) return;
    const darkCols = ['#303030', '#2B3540', '#3B2F29', '#2E3730', '#2A3631', '#3A3529', '#362E2A'];
    const cols = dark ? lightCols.map((_, idx) => darkCols[idx % darkCols.length]) : lightCols;
    const f = Math.min(1, Math.max(0, pr)) * (cols.length - 1), i = Math.floor(f), t = f - i;
    const hx = (c) => { c = this.tc(c); return [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16)); };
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
      root.querySelectorAll('.np-hero-notes [data-speed]').forEach((n) => list.push([n, parseFloat(n.getAttribute('data-speed')) || 0, parseFloat(n.getAttribute('data-depth')) || 0]));
      this._parEls = list; this._parDirty = false;
    }
    const vh = window.innerHeight, sy = typeof window !== 'undefined' ? window.scrollY : 0, mx = this._mx || 0, my = this._my || 0;
    const updates = [];
    for (let i = 0; i < this._parEls.length; i++) {
      const o = this._parEls[i], n = o[0];
      if (!n.isConnected) continue;
      const r = n.getBoundingClientRect();
      const y0 = r.top - (n.__py || 0);
      if (y0 > vh + 300 || y0 + r.height < -300) continue;
      const y = -sy * 0.5 * o[1] + my * o[2] * 0.6, x = mx * o[2];
      updates.push([n, y, `${x.toFixed(1)}px ${y.toFixed(1)}px`]);
    }
    for (let j = 0; j < updates.length; j++) {
      const u = updates[j];
      u[0].__py = u[1];
      u[0].style.translate = u[2];
    }
  }
  startDrag(i, e) {
    if (e && e.button && e.button !== 0) return;
    const st = this.state || {};
    if (!this._board) return;
    const rect = this._board.getBoundingClientRect();
    const el = e.currentTarget;
    const nw = el ? el.offsetWidth : 160, nh = el ? el.offsetHeight : 140;
    const narrow = rect.width < 760;
    const scat = narrow ? SCAT_NARROW : SCAT_WIDE;
    const origPlaced = !!(st.placed || [])[i];
    const slotMap = (st.slotAt && st.slotAt.length === 6) ? st.slotAt : [0, 1, 2, 3, 4, 5];
    const origSlot = origPlaced ? slotMap[i] : -1;
    const base = origPlaced
      ? [(rect.width / 2 + SLOT_XY[origSlot][0] * (nw + 18)) / rect.width * 100, (rect.height / 2 + SLOT_XY[origSlot][1] * (nh + 18)) / rect.height * 100]
      : ((st.free || [])[i] || scat[i]);
    const start = { x: e.clientX, y: e.clientY };
    let moved = false;
    const move = (ev) => {
      const dx = ev.clientX - start.x, dy = ev.clientY - start.y;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      const firstMove = !moved;
      moved = true;
      this.stopHowDemo();
      ev.preventDefault();
      const nextDrag = { i: i, x: base[0] + dx / rect.width * 100, y: base[1] + dy / rect.height * 100 };
      if (firstMove && origPlaced) {
        const np = ((this.state || {}).placed || [false, false, false, false, false, false]).slice();
        np[i] = false;
        this.setState({ placed: np, drag: nextDrag });
      } else {
        this.setState({ drag: nextDrag });
      }
    };
    const up = (ev) => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      if (!moved) return;
      this._dragged = true;
      setTimeout(() => { this._dragged = false; }, 50);
      const px = base[0] / 100 * rect.width + ev.clientX - start.x, py = base[1] / 100 * rect.height + ev.clientY - start.y;
      let bestSlot = -1, bestDist = Math.max(60, nw * 0.6);
      for (let k = 0; k < SLOT_XY.length; k++) {
        const sx = rect.width / 2 + SLOT_XY[k][0] * (nw + 18), sy = rect.height / 2 + SLOT_XY[k][1] * (nh + 18);
        const d = Math.hypot(px - sx, py - sy);
        if (d < bestDist) { bestDist = d; bestSlot = k; }
      }
      const s2 = this.state || {};
      const np = (s2.placed || [false, false, false, false, false, false]).slice();
      const nextSlots = (s2.slotAt && s2.slotAt.length === 6) ? s2.slotAt.slice() : [0, 1, 2, 3, 4, 5];
      const f = (s2.free || []).slice();
      if (bestSlot >= 0) {
        const destSlot = i;
        const occ = np.findIndex((p, ni) => p && ni !== i && nextSlots[ni] === destSlot);
        if (occ >= 0) {
          if (origSlot >= 0) nextSlots[occ] = origSlot;
          else {
            np[occ] = false;
            f[occ] = f[occ] || scat[occ];
          }
        }
        np[i] = true;
        nextSlots[i] = destSlot;
        this.setState({ placed: np, slotAt: nextSlots, free: f, drag: null });
        if (bestSlot !== i) this.showBoardGuide(i);
      } else {
        np[i] = false;
        f[i] = [Math.max(4, Math.min(96, px / rect.width * 100)), Math.max(6, Math.min(94, py / rect.height * 100))];
        this.setState({ placed: np, free: f, drag: null });
      }
    };
    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  }
  showBoardGuide(slotIdx) {
    clearTimeout(this._guideT1);
    clearTimeout(this._guideT2);
    const gid = (this._guideId = (this._guideId || 0) + 1);
    this.setState({ guideNote: { slot: slotIdx, fade: false, id: gid } });
    this._guideT1 = setTimeout(() => {
      if (this._guideId !== gid) return;
      this.setState({ guideNote: { slot: slotIdx, fade: true, id: gid } });
      this._guideT2 = setTimeout(() => {
        if (this._guideId !== gid) return;
        this.setState({ guideNote: null });
      }, 450);
    }, 2600);
  }
  componentWillUnmount() { this.audioStop(); window.removeEventListener('scroll', this._onScroll); document.removeEventListener('scroll', this._onTrack, true); document.removeEventListener('keydown', this._onKey); window.removeEventListener('popstate', this._onPop); window.removeEventListener('hashchange', this._onHash); window.removeEventListener('pageshow', this._onPageShow); window.removeEventListener('pagehide', this._onPageHideSave); clearTimeout(this._saveScrollT); clearTimeout(this._copyT); window.removeEventListener('mousemove', this._onMouse); cancelAnimationFrame(this._parRaf); if (this._ro) this._ro.disconnect(); if (this._mo) this._mo.disconnect(); clearTimeout(this._t); clearTimeout(this._introT); clearTimeout(this._boardIntroT); clearTimeout(this._demoT1); clearTimeout(this._demoT2); clearTimeout(this._demoT3); clearTimeout(this._demoT4); clearTimeout(this._guideT1); clearTimeout(this._guideT2); clearTimeout(this._gxDemoT1); clearTimeout(this._gxDemoT2); clearTimeout(this._gxDemoT3); clearTimeout(this._gxDemoT4); clearTimeout(this._sgDemoT1); clearTimeout(this._sgDemoT2); clearTimeout(this._heroBobT); clearTimeout(this._flipT1); clearTimeout(this._flipT2); if (this._io) this._io.disconnect(); window.removeEventListener('resize', this._onResize); if (this._lvOff) this._lvOff(); if (this._gxOff) this._gxOff(); if (this._sgOff) this._sgOff(); }
  startHeroBob() {
    clearTimeout(this._heroBobT);
    if (this._reduce) return;
    const hk = this.currentHeroKey();
    if (hk && this.isHeroSeen(hk)) return;
    const st = this.state || {};
    if (typeof window !== 'undefined' && window.scrollY > 4) return;
    if (st.heroNextBob) this.setState({ heroNextBob: false });
    this._heroBobT = setTimeout(() => {
      this._heroBobT = null;
      if (typeof window !== 'undefined' && window.scrollY <= 4) this.setState({ heroNextBob: true });
    }, 3000);
  }
  scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: this._reduce ? 'auto' : 'smooth', block: 'start' });
  }
  stopHowDemo() {
    this._demoAbort = true;
    clearTimeout(this._demoT1); clearTimeout(this._demoT2); clearTimeout(this._demoT3); clearTimeout(this._demoT4);
    if ((this.state || {}).howDemo && this.state.howDemo !== 'done') this.setState({ howDemo: 'done' });
  }
  boardStart() {
    if (this._introSet) return;
    if (this.introMode() && !(this.state || {}).introDone) return;
    this._introSet = true;
    this._demoAbort = false;
    if (this.isHeroSeen('how') && !this._reduce) {
      this.measureSoon();
      if (!(this.state || {}).started) {
        this.setState({ placed: [true, false, false, false, false, false], started: true, howDemo: 'done' });
      }
      return;
    }
    if (this._reduce) {
      this._boardIntroT = setTimeout(() => {
        this.measureSoon();
        this.setState({
          placed: [true, false, false, false, false, false],
          started: true,
          howDemo: 'reduced',
          demoIdx: 0
        });
      }, 0);
      return;
    }
    this._boardIntroT = setTimeout(() => {
      this.measureSoon();
      this.setState({ placed: [false, false, false, false, false, false], started: true, howDemo: 'wait' });
      this._demoT1 = setTimeout(() => {
        if (this._demoAbort || (this.state || {}).tab !== 'how') return;
        this.measureSoon();
        const cur = ((this.state || {}).placed || [false, false, false, false, false, false]).slice();
        const k = cur.indexOf(false);
        if (k < 0) return;
        cur[k] = true;
        this.setState({ placed: cur, howDemo: 'glide', demoIdx: k });
        this._demoT2 = setTimeout(() => {
          if (this._demoAbort || (this.state || {}).tab !== 'how') return;
          this.setState({ howDemo: 'hold' });
          this._demoT3 = setTimeout(() => {
            if (this._demoAbort || (this.state || {}).tab !== 'how') return;
            this.setState({ howDemo: 'fade' });
            this._demoT4 = setTimeout(() => {
              if (this._demoAbort || (this.state || {}).tab !== 'how') return;
              this.setState({ howDemo: 'done' });
            }, 400);
          }, 2600);
        }, 900);
      }, 850);
    }, 550);
  }

  introMode() {
    if (this._intro === undefined) {
      this._intro = false;
      if (typeof window !== 'undefined' && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        let seen = false;
        try {
          seen = sessionStorage.getItem('npi-intro-d') === '1';
          if (!seen && typeof document !== 'undefined' && document.referrer) {
            const refHost = new URL(document.referrer, window.location.href).host;
            if (refHost && refHost === window.location.host) seen = true;
          }
          sessionStorage.setItem('npi-intro-d', '1');
        } catch (e) {}
        if (!seen) this._intro = window.innerWidth <= 760 ? 'm' : 'd';
      }
    }
    return this._intro;
  }
  introIs() { return this.introMode() === 'm'; }
  introPlace() {
    const ov = document.querySelector('.np-intro'), lg = document.querySelector('header .npi-logo');
    if (!ov || !lg) return;
    const r = lg.getBoundingClientRect();
    ov.style.setProperty('--tx', Math.round(r.left + r.width / 2) + 'px');
    ov.style.setProperty('--ty', Math.round(r.top + r.height / 2) + 'px');
    ov.style.setProperty('--tw', Math.round(r.width) + 'px');
  }

  isDark() { return typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark'; }
  tc(v) {
    if (typeof v !== 'string' || v.indexOf('var(') !== 0) return v;
    const k = v + (this.isDark() ? '|d' : '|l');
    this._tcc = this._tcc || {};
    if (!this._tcc[k]) this._tcc[k] = getComputedStyle(document.documentElement).getPropertyValue(v.slice(4, -1)).trim() || '#454545';
    return this._tcc[k];
  }
  setTheme(t) {
    const d = t === 'dark';
    document.documentElement.setAttribute('data-theme', d ? 'dark' : 'light');
    try { localStorage.setItem('npi-theme', d ? 'dark' : 'light'); } catch (e) {}
    this.setState({ theme: d ? 'dark' : 'light' });
    setTimeout(() => { try { this.hscroll(); } catch (e) {} }, 30);
  }
  gxIdx() {
    if (this._gxTargetUntil && Date.now() < this._gxTargetUntil && typeof this._gxTarget === 'number') return this._gxTarget;
    const t = this._gx; return t && t.clientWidth ? Math.round(t.scrollLeft / t.clientWidth) : 0;
  }
  gxCardH() {
    const t = this._gx; if (!t) return 0;
    const pick = t.children[0] && t.children[0].firstElementChild;
    const phone = window.innerWidth <= 700, base = 72;
    let h = pick ? pick.offsetHeight : 0, c = 0;
    Array.prototype.forEach.call(t.children, (p, i) => { if (i > 0) { const b = p.firstElementChild; if (b) { const ch = b.offsetHeight - (parseFloat(getComputedStyle(b).paddingTop) || 0); c = Math.max(c, ch); h = Math.max(h, phone ? base + ch : b.offsetHeight); } } });
    const top = phone ? Math.max(base, h - c) + 'px' : '';
    Array.prototype.forEach.call(t.children, (p, i) => { if (i > 0) { if (p.style.minHeight !== h + 'px') p.style.minHeight = h + 'px'; const b = p.firstElementChild; if (b && b.style.paddingTop !== top) b.style.paddingTop = top; } });
    return h;
  }
  gxH() {
    return this.gxCardH();
  }
  gxFit() {
    const t = this._gx; if (!t) return;
    const h = this.gxH() + 'px';
    if (t.style.height !== h) t.style.height = h;
  }
  gxSetIdx(i) {
    const t = this._gx; if (!t) return;
    const sec = t.parentElement;
    if (sec && sec.getAttribute('data-i') !== String(i)) {
      sec.setAttribute('data-i', String(i));
      const sp = sec.querySelector('[data-gx-spine]');
      if (sp) sp.setAttribute('aria-label', i === 0 ? 'Feel the gap' : i === 5 ? 'Start over' : 'Next card');
    }
  }
  gxGo(i) {
    const t = this._gx; if (!t) return;
    this._gxTarget = i;
    this._gxTargetUntil = Date.now() + (this._reduce ? 50 : 620);
    this.gxSetIdx(i);
    t.style.height = this.gxH() + 'px';
    t.scrollTo({ left: i * t.clientWidth, behavior: this._reduce ? 'auto' : 'smooth' });
  }
  gxTop(off, instant) {
    const t = this._gx; if (!t) return;
    const r = t.parentElement.getBoundingClientRect();
    window.scrollTo({ top: Math.round(window.scrollY + r.top - (off || 0)), behavior: (instant || this._reduce) ? 'instant' : 'smooth' });
  }
  gxEnd() {
    const t = this._gx; if (!t) return;
    const r = t.parentElement.getBoundingClientRect();
    window.scrollTo({ top: Math.max(0, Math.round(window.scrollY + r.bottom - window.innerHeight)), behavior: this._reduce ? 'auto' : 'smooth' });
  }
  stopGxDemo() {
    this._gxDemoAbort = true;
    clearTimeout(this._gxDemoT1); clearTimeout(this._gxDemoT2); clearTimeout(this._gxDemoT3); clearTimeout(this._gxDemoT4);
    if ((this.state || {}).gxFeelFlash) this.setState({ gxFeelFlash: false });
  }
  stopSgDemo() {
    this._sgDemoAbort = true;
    clearTimeout(this._sgDemoT1); clearTimeout(this._sgDemoT2);
    if ((this.state || {}).sgBtnFlash) this.setState({ sgBtnFlash: false });
  }
  gxShow() {
    this.stopGxDemo();
    const t = this._gx; if (!t) return;
    this._gxFrom = window.scrollY;
    const sec = t.parentElement;
    sec.setAttribute('data-open', '1');
    requestAnimationFrame(() => { this.gxGo(1); setTimeout(() => (window.innerWidth <= 700 ? this.gxEnd() : this.gxTop(70)), this._reduce ? 0 : 120); });
  }
  gxReset() {
    const t = this._gx; if (!t) return;
    const sec = t.parentElement;
    const back = typeof this._gxFrom === 'number' ? this._gxFrom : null;
    if (back !== null) window.scrollTo({ top: back, behavior: this._reduce ? 'auto' : 'smooth' });
    else this.gxTop(window.innerWidth < 760 ? 0 : 70, true);
    this.gxGo(0);
    const t0 = Date.now();
    const done = () => { if (t.scrollLeft > 2 && Date.now() - t0 < 1200) { setTimeout(done, 60); return; } sec.setAttribute('data-open', '0'); this.gxFit(); };
    setTimeout(done, this._reduce ? 0 : 220);
  }
  gxAttach(el) {
    if (el === this._gx) return;
    if (this._gx && this._gxOff) this._gxOff();
    this._gx = el; this._gxOff = null;
    if (!el) return;
    const last = 5;
    const sync = () => {
      if (this._gxTargetUntil && Date.now() < this._gxTargetUntil) return;
      const i = Math.min(last, this.gxIdx());
      this.gxSetIdx(i);
      clearTimeout(this._gxFitT); this._gxFitT = setTimeout(() => this.gxFit(), 140);
    };
    const wheel = (e) => {
      if (el.parentElement.getAttribute('data-open') !== '1') return;
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY) || window.innerWidth <= 700) return;
      const i = this.gxIdx(); if (i === 0) return;
      const now = Date.now();
      if (this._gxLock && now < this._gxLock) { e.preventDefault(); return; }
      const down = e.deltaY > 0;
      if ((down && i < last) || (!down && i > 1)) {
        e.preventDefault(); this._gxLock = now + 800;
        this.gxGo(down ? i + 1 : i - 1);
      }
    };
    const fit = () => this.gxFit();
    el.addEventListener('wheel', wheel, { passive: false });
    el.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', fit);
    this._gxRO = ('ResizeObserver' in window) ? new ResizeObserver(fit) : null;
    if (this._gxRO) Array.prototype.forEach.call(el.children, (c) => this._gxRO.observe(c.firstElementChild || c));
    let demoIO = null;
    if (!this._reduce && !this._gxDemoRan && 'IntersectionObserver' in window) {
      const target = el.querySelector('[role="radiogroup"]') || el;
      demoIO = new IntersectionObserver((entries) => {
        if (this._gxDemoRan || this._gxDemoAbort) { demoIO.disconnect(); return; }
        if (entries.some((e) => e.isIntersecting) && window.innerWidth <= 860) {
          this._gxDemoRan = true;
          demoIO.disconnect();
          this._gxDemoT1 = setTimeout(() => {
            if (this._gxDemoAbort || (this.state || {}).tab !== 'what') return;
            this.setState({ mxL: 3 });
            this._gxDemoT2 = setTimeout(() => {
              if (this._gxDemoAbort || (this.state || {}).tab !== 'what') return;
              this.setState({ mxL: 2 });
              this._gxDemoT3 = setTimeout(() => {
                if (this._gxDemoAbort || (this.state || {}).tab !== 'what') return;
                this.setState({ gxFeelFlash: true });
                this._gxDemoT4 = setTimeout(() => {
                  if ((this.state || {}).gxFeelFlash) this.setState({ gxFeelFlash: false });
                }, 1100);
              }, 550);
            }, 680);
          }, 350);
        }
      }, { threshold: 0.35 });
      demoIO.observe(target);
    }
    sync(); setTimeout(fit, 50);
    this._gxOff = () => { el.removeEventListener('wheel', wheel); el.removeEventListener('scroll', sync); window.removeEventListener('resize', fit); if (this._gxRO) this._gxRO.disconnect(); if (demoIO) demoIO.disconnect(); };
  }

  sgGo(n) {
    this.stopSgDemo();
    n = Math.max(1, Math.min(6, n));
    if (n === ((this.state || {}).sgStep || 1)) return;
    this.setState({ sgStep: n });
    const el = this._sgTxt;
    if (el) { el.classList.remove('sg-fade'); void el.offsetWidth; el.classList.add('sg-fade'); }
    const st = this._sgStage;
    if (st && window.innerWidth <= 860) {
      const r = st.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.25) window.scrollTo({ top: Math.round(window.scrollY + r.top - 10), behavior: this._reduce ? 'auto' : 'smooth' });
    }
  }
  sgAttach(el) {
    if (el === this._sgStage) return;
    if (this._sgStage && this._sgOff) this._sgOff();
    this._sgStage = el; this._sgOff = null; if (!el) return;
    let x0 = null, y0 = null;
    const ts = (e) => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; };
    const te = (e) => {
      if (x0 === null) return;
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) this.sgGo(((this.state || {}).sgStep || 1) + (dx < 0 ? 1 : -1));
    };
    const kd = (e) => { const c = (this.state || {}).sgStep || 1; if (e.key === 'ArrowRight') { this.sgGo(c + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { this.sgGo(c - 1); e.preventDefault(); } };
    el.addEventListener('touchstart', ts, { passive: true });
    el.addEventListener('touchend', te, { passive: true });
    el.addEventListener('keydown', kd);
    let sgIO = null;
    if (!this._reduce && !this._sgDemoRan && 'IntersectionObserver' in window) {
      sgIO = new IntersectionObserver((entries) => {
        if (this._sgDemoRan || this._sgDemoAbort) { sgIO.disconnect(); return; }
        if (entries.some((e) => e.isIntersecting) && window.innerWidth <= 860) {
          this._sgDemoRan = true;
          sgIO.disconnect();
          this._sgDemoT1 = setTimeout(() => {
            if (this._sgDemoAbort || (this.state || {}).tab !== 'how') return;
            this.setState({ sgBtnFlash: true });
            this._sgDemoT2 = setTimeout(() => {
              if ((this.state || {}).sgBtnFlash) this.setState({ sgBtnFlash: false });
            }, 1100);
          }, 420);
        }
      }, { threshold: 0.3 });
      sgIO.observe(el);
    }
    this._sgOff = () => { el.removeEventListener('touchstart', ts); el.removeEventListener('touchend', te); el.removeEventListener('keydown', kd); if (sgIO) sgIO.disconnect(); };
  }
  sgVals() {
    const s = (this.state || {}).sgStep || 1;
    const npi = s === 6;
    const S = SG_STEPS[s - 1];
    const rungs = SG_LEVELS.map((lv, r) => {
      const L = 3 - r;
      const shown = npi || s >= L + 1;
      const current = !npi && s <= 4 && L === s - 1;
      const keyNote = s === 5 && (L === 0 || L === 3);
      const faded = !npi && shown && !current && !keyNote;
      const top = L === 3;
      const bg = npi ? (top ? '#7FC3C8' : '#BFE6E8') : (top ? '#E98973' : '#E9C97F');
      const fg = npi ? '#17363B' : '#2B2B2B';
      const enter = shown ? 'translateY(-50%)' : 'translateY(calc(-50% + 90px))';
      const activeBars = npi ? 4 : (!shown ? 0 : (L <= 1 ? 4 : L === 2 ? 2 : 1));
      const distorted = !npi && shown && L === 2;
      const barOn = npi ? '#7FC3C8' : '#ECE8E1';
      const barOff = 'rgba(236,232,225,0.22)';
      const delay = npi ? L * 120 : 0;
      const bars = [6, 10, 14, 18].map((h, bi) => {
        const on = bi < activeBars;
        const bh = (distorted && bi === 1) ? 7.5 : h;
        return { s: `height:${bh}px; background-color:${on ? barOn : barOff}; --sd:${delay}ms` };
      });
      return {
        name: lv.name, who: lv.who,
        bars: bars,
        text: npi ? lv.npi : lv.usual,
        stamp: npi ? lv.npiStamp : lv.stamp,
        hasChip: !!(npi ? lv.npiChip : lv.chip) && shown,
        chip: npi ? lv.npiChip : lv.chip,
        chipStyle: npi ? 'background:#17565E; color:#FFFFFF' : 'background:#9E5139; color:#FBFBFA',
        stampStyle: `background:${npi ? '#17565E' : '#2C416A'}; color:#ECE8E1`,
        noteStyle: `background:${bg}; color:${fg}; opacity:${shown ? (faded ? 0.45 : 1) : 0}; transform:${enter} rotate(${lv.rot}deg); outline-color:${keyNote ? '#F2A884' : 'transparent'}; z-index:${current ? 2 : 1}`
      };
    });
    return {
      sgRungs: rungs,
      sgStepLabel: npi ? '6 of 6, with Next Pattern Intel' : `${s} of 6, following one signal`,
      sgTitle: S.title, sgBody: S.body,
      sgHasResult: !!S.result, sgResult: S.result || '',
      sgResStyle: `color:${npi ? '#9ED6D9' : '#F2A884'}`,
      sgNextLabel: s <= 3 ? 'Next: one level up' : s === 4 ? 'Next: what it costs' : s === 5 ? 'See it with Next Pattern Intel' : 'Talk to us about your signals',
      sgNextIcon: s <= 3 ? SG_ARROW_U : SG_ARROW_R,
      sgNextStyle: `background:${s === 5 ? '#7FC3C8' : '#E98973'}; color:${s === 5 ? '#17363B' : '#2B2B2B'}`,
      sgBtnFlash: (this.state || {}).sgBtnFlash ? '1' : '0',
      sgNext: this._sgn || (this._sgn = () => { const c = (this.state || {}).sgStep || 1; if (c < 6) this.sgGo(c + 1); else this._go.contact(); }),
      sgShowBack: s > 1,
      sgBackLabel: s === 6 ? 'Start again' : 'Back',
      sgBack: this._sgb || (this._sgb = () => { const c = (this.state || {}).sgStep || 1; this.sgGo(c === 6 ? 1 : c - 1); }),
      sgLineStyle: `transform:scaleY(${npi ? 1 : 0})`,
      sgBraceStyle: `opacity:${s === 5 ? 1 : 0}`,
      sgProg: [1, 2, 3, 4, 5, 6].map((k) => ({ s: `background:${k <= s ? (k === 6 ? '#7FC3C8' : '#ECE8E1') : 'rgba(236,232,225,0.22)'}` })),
      sgStageRef: this._sgr || (this._sgr = (el) => this.sgAttach(el)),
      sgTextRef: this._sgt || (this._sgt = (el) => { this._sgTxt = el; })
    };
  }
  measureSoon() {
    const b = this._board; if (!b) return;
    const r = b.getBoundingClientRect();
    const narrow = r.width < 760;
    const prev = (this.state || {}).boardM || {};
    const w = Math.round(r.width), h = Math.round(r.height);
    if (narrow !== (this.state || {}).narrow || w !== prev.w || h !== prev.h) {
      this.setState({ narrow: narrow, boardM: { w: w, h: h } });
    }
  }
  setTab(t, extra, hash, customUrl) {
    if (t === 'story') {
      if (typeof window !== 'undefined') window.location.assign('/our-story/');
      return;
    }
    const curTab = (this.state || {}).tab;
    const curArt = (this.state || {}).articleSlug || '';
    const nextArt = (extra && typeof extra.articleSlug === 'string') ? extra.articleSlug : (t === 'thinking' ? curArt : '');
    this.syncHead(t, nextArt);
    this.pushRoute(t, hash, false, customUrl);
    if (curTab === t && curArt === nextArt) {
      if (extra) this.setState(extra);
      if (hash) this.scrollToHash(hash, false);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      requestAnimationFrame(() => this.fabScroll());
      return;
    }
    this.audioStop();
    const snapTop = () => {
      const r = this._root;
      const top = r && r.isConnected ? r.getBoundingClientRect().top + window.scrollY : 0;
      const rootEl = document.documentElement;
      const prev = rootEl.style.scrollBehavior;
      rootEl.style.scrollBehavior = 'auto';
      window.scrollTo(0, top);
      rootEl.scrollTop = top;
      document.body.scrollTop = top;
      rootEl.style.scrollBehavior = prev;
    };
    const go = () => {
      if (curTab === 'how' && t !== 'how') this.stopHowDemo();
      if (!hash) snapTop();
      const nextHeroKey = this.currentHeroKey(t, nextArt);
      const nextHeroSeen = nextHeroKey ? this.enterHero(nextHeroKey) : false;
      const heroPatch = {};
      if (t === 'what') {
        clearTimeout(this._t);
        heroPatch.closed = !!this._reduce || nextHeroSeen;
        heroPatch.lensInteracted = false;
      } else if (t === 'how' && nextHeroSeen && !this._introSet) {
        this._introSet = true;
        heroPatch.placed = [true, false, false, false, false, false];
        heroPatch.started = true;
        heroPatch.howDemo = 'done';
      }
      const contactPatch = t === 'contact' ? { contactLoadedAt: Date.now(), sent: false, cError: '', cErrors: {}, sending: false } : null;
      this.setState(Object.assign({ tab: t, menuOpen: false, scrolled: false, hideHead: false, heroNextHide: false, heroNextBob: false }, heroPatch, contactPatch || {}, extra || {}));
      if (t === 'what' && !heroPatch.closed) {
        this._t = setTimeout(() => this.setState({ closed: true }), 350);
      }
      requestAnimationFrame(() => {
        if (!hash) { snapTop(); this.startHeroBob(); }
        this.fabScroll();
        this.parallaxSoon();
      });
      setTimeout(() => {
        if (!hash && !window.location.hash) snapTop();
        this.measureSoon();
        this.parallaxSoon();
      }, 60);
    };
    go();
  }
  goAnchor(tab, anchor) {
    const clean = String(anchor || '').replace(/^#/, '');
    const id = HASH_ALIAS[clean] || clean;
    this.setTab(tab, null, id ? '#' + id : '');
    setTimeout(() => this.scrollToHash(id, false), 160);
  }
  goEvents(anchor) {
    if (anchor === 'dialogue' || anchor === 'workshops') this.setState({ evPick: anchor });
    this.goAnchor('events', anchor);
  }
  openAssessmentContact(e) {
    if (e && e.currentTarget && e.currentTarget.tagName === 'A' && !this.isPlainNav(e)) return;
    if (e && e.preventDefault) e.preventDefault();
    const st = this.state || {};
    const lens = st.lens === 'grow' ? 'grow' : 'stuck';
    this.setTab('contact', { reason: 'The Alignment Assessment', assessmentLens: lens }, '', '/lets-talk/?reason=assessment&lens=' + lens);
  }
  openContactFromPage(e) {
    if (e && e.preventDefault) e.preventDefault();
    const st = this.state || {};
    if ((st.tab || 'what') === 'what' && st.lensInteracted) {
      const lens = st.lens === 'grow' ? 'grow' : 'stuck';
      this.setTab('contact', { reason: 'The Alignment Assessment', assessmentLens: lens }, '', '/lets-talk/?reason=assessment&lens=' + lens);
      return;
    }
    this.setTab('contact', { reason: '', assessmentLens: '' });
  }
  sendMessage(e) {
    if (e && e.preventDefault) e.preventDefault();
    const st = this.state || {};
    if (st.sending) return;
    const c = st.contact || {};
    const clean = (s, max) => String(s || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
    const name = clean(c.name, 120);
    const email = clean(c.email, 254);
    const organization = clean(c.organization, 160);
    const role = clean(c.role, 120);
    const phone = clean(c.phone, 40);
    const reason = REASONS.includes(st.reason) ? st.reason : '';
    const isAssessment = reason === 'The Alignment Assessment';
    const assessmentLens = isAssessment && (st.assessmentLens === 'stuck' || st.assessmentLens === 'grow') ? st.assessmentLens : '';
    const message = String(st.cMsg || '').replace(/\r\n/g, '\n').trim().slice(0, 1000);

    const fieldErrors = {};
    if (!name) fieldErrors.name = 'Add your name.';
    if (!email) fieldErrors.email = 'Add your email so we can reply.';
    else if (!/^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/.test(email)) {
      fieldErrors.email = 'Check your email address (for example name@company.com).';
    }
    if (!reason) fieldErrors.reason = 'Choose what brings you here.';
    if (isAssessment && !assessmentLens) fieldErrors.assessmentLens = 'Choose which sounds like you.';
    if (!message) fieldErrors.message = 'Tell us a little about what’s on your mind.';

    if (Object.keys(fieldErrors).length > 0) {
      this.setState({
        cErrors: fieldErrors,
        cError: 'Please check the highlighted fields below.',
        sent: false
      });
      return;
    }

    const hp = this._hpInput ? String(this._hpInput.value || '') : '';
    const loadedAt = st.contactLoadedAt || this._mountedAt || Date.now();
    this.setState({ sending: true, cError: '', cErrors: {} });

    if (typeof fetch !== 'function') return;
    fetch('/api/contact.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        organization,
        role,
        phone,
        reason,
        assessmentLens,
        message,
        company_website: hp,
        loadedAt
      })
    })
      .then((res) => res.json().catch(() => ({})).then((body) => ({ status: res.status, ok: res.ok, body })))
      .then(({ ok, body }) => {
        if (ok && body && body.ok) {
          this.setState({
            sending: false,
            sent: true,
            sentName: body.name || name,
            sentReason: body.reason || reason,
            bookingUrls: body.bookingUrls || {},
            cError: '',
            cErrors: {},
            cMsg: ''
          });
          return;
        }
        this.setState({
          sending: false,
          sent: false,
          cErrors: (body && body.fieldErrors) || {},
          cError: (body && body.error) || 'We couldn’t send your message right now. Please try again or email info@nextpatternintel.com.'
        });
      })
      .catch(() => {
        this.setState({
          sending: false,
          sent: false,
          cError: 'We couldn’t reach the server right now. Please try again or email info@nextpatternintel.com.'
        });
      });
  }
  eventsVals() {
    const st = this.state || {};
    const pick = st.evPick || null;
    const isDlg = pick === 'dialogue';
    const isSs = pick === 'workshops';
    return {
      moving: !this._reduce,
      evPickAttr: isDlg ? 'dialogue' : isSs ? 'workshops' : 'none',
      evDlgOpen: isDlg ? 'true' : 'false',
      evSsOpen: isSs ? 'true' : 'false',
      evDlgSumHidden: isSs ? 'true' : 'false',
      evSsSumHidden: isDlg ? 'true' : 'false',
      evDlgDetHidden: isDlg ? 'false' : 'true',
      evSsDetHidden: isSs ? 'false' : 'true',
      evDlgPeekHidden: isSs ? 'false' : 'true',
      evSsPeekHidden: isDlg ? 'false' : 'true',
      evDlgTabIdx: isDlg ? '0' : '-1',
      evSsTabIdx: isSs ? '0' : '-1',
      evDlgSumTabIdx: isSs ? '-1' : '0',
      evSsSumTabIdx: isDlg ? '-1' : '0',
      evDlgPeekTabIdx: isSs ? '0' : '-1',
      evSsPeekTabIdx: isDlg ? '0' : '-1',
      evDlgBtnText: isDlg ? '← Back to both series' : 'Explore the Dialogue Series →',
      evSsBtnText: isSs ? '← Back to both series' : 'Explore Sensing & Shaping →',
      toggleDialogue: this._tDlg || (this._tDlg = () => this.setState({ evPick: (this.state || {}).evPick === 'dialogue' ? null : 'dialogue' })),
      toggleWorkshops: this._tSs || (this._tSs = () => this.setState({ evPick: (this.state || {}).evPick === 'workshops' ? null : 'workshops' })),
      resetEvPick: this._rEvP || (this._rEvP = () => this.setState({ evPick: null })),
      pickDialogueLoop: this._pDlgL || (this._pDlgL = (e) => { if (e && e.preventDefault) e.preventDefault(); this.setState({ evPick: 'dialogue' }); this.scrollToId('dialogue'); }),
      pickWorkshopsLoop: this._pSsL || (this._pSsL = (e) => { if (e && e.preventDefault) e.preventDefault(); this.setState({ evPick: 'workshops' }); this.scrollToId('workshops'); }),
      askDialogue: this._ad || (this._ad = () => this.setTab('contact', { reason: 'The Dialogue series' })),
      askWorkshop: this._aw || (this._aw = () => this.setTab('contact', { reason: 'The Sensing and Shaping series' })),
      posterOpen: !!st.posterOpen,
      openPoster: this._op || (this._op = () => this.setState({ posterOpen: true })),
      closePoster: this._cp || (this._cp = () => this.setState({ posterOpen: false })),
      closePosterBg: this._cpb || (this._cpb = (e) => { if (e && e.target === e.currentTarget) this.setState({ posterOpen: false }); }),
      upcoming: UPCOMING.map((u) => ({
        date: u.date, kind: u.kind, topic: u.topic, place: u.place,
        kindStyle: `flex: 0 0 170px; font-family: ${u.reason === 'dialogue' ? "'Allison', cursive" : "'Josefin Sans', sans-serif"}; font-size: ${u.reason === 'dialogue' ? '42px' : '23px'}; line-height: 1; font-weight: 400; color: ${u.reason === 'dialogue' ? '#9E5139' : '#17565E'}`,
        ask: () => this.setTab('contact', { reason: u.reason === 'workshop' ? 'The Sensing and Shaping series' : 'The Dialogue series' })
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
    const errs = st.cErrors || {};
    const err = st.cError || '';
    const reasonVal = REASONS.includes(st.reason) ? st.reason : '';
    const sending = !!st.sending;
    const sent = !!st.sent;
    const urls = st.bookingUrls || {};
    const sentReason = st.sentReason || '';
    const sentIsAssessment = sentReason === 'The Alignment Assessment';
    const sentIsEvent = sentReason === 'The Dialogue series' || sentReason === 'The Sensing and Shaping series';
    const sentHeading = sentIsAssessment
      ? `Thanks, ${st.sentName || 'there'}. We’ve got your request.`
      : `Thanks, ${st.sentName || 'there'}. We’ve got your note.`;
    const sentBody = sentIsAssessment
      ? 'Within one business day, we’ll send you a short questionnaire so we can understand where you are.'
      : sentIsEvent
        ? 'We’ll reply within two business days. You can also book a call with Oksana or Valentin.'
        : 'We’ve received your note, and one of us will reply within two business days.';
    const hasOksanaUrl = !!urls.oksana;
    const hasValentinUrl = !!urls.valentin;
    const isAssessment = reasonVal === 'The Alignment Assessment';
    const curLens = st.assessmentLens === 'stuck' || st.assessmentLens === 'grow' ? st.assessmentLens : '';
    if (!this._fch) this._fch = {};
    const onInput = (key) => this._fch[key] || (this._fch[key] = (e) => {
      const nextErrs = Object.assign({}, (this.state || {}).cErrors || {});
      delete nextErrs[key];
      this.setState({
        contact: Object.assign({}, (this.state || {}).contact || {}, { [key]: e.target.value }),
        cErrors: nextErrs,
        cError: ''
      });
    });
    return {
      send: this._snd || (this._snd = (e) => this.sendMessage(e)),
      hpRef: this._hpr || (this._hpr = (el) => { this._hpInput = el; }),
      cName: c.name || '',
      cEmail: c.email || '',
      cOrg: c.organization || '',
      cRole: c.role || '',
      cPhone: c.phone || '',
      onCName: onInput('name'),
      onCEmail: onInput('email'),
      onCOrg: onInput('organization'),
      onCRole: onInput('role'),
      onCPhone: onInput('phone'),
      errName: errs.name || '',
      errEmail: errs.email || '',
      errReason: errs.reason || '',
      errLens: errs.assessmentLens || '',
      errMsg: errs.message || '',
      hasErrName: !!errs.name,
      hasErrEmail: !!errs.email,
      hasErrReason: !!errs.reason,
      hasErrLens: !!errs.assessmentLens,
      hasErrMsg: !!errs.message,
      badName: errs.name ? 'true' : 'false',
      badEmail: errs.email ? 'true' : 'false',
      badReason: errs.reason ? 'true' : 'false',
      badMsg: errs.message ? 'true' : 'false',
      isAssessment: isAssessment,
      lensStuckRef: this._lsr || (this._lsr = (el) => {
        if (el) el.checked = (this.state || {}).assessmentLens === 'stuck';
      }),
      lensGrowRef: this._lgr || (this._lgr = (el) => {
        if (el) el.checked = (this.state || {}).assessmentLens === 'grow';
      }),
      onLensChange: this._olc || (this._olc = (e) => {
        const nextErrs = Object.assign({}, (this.state || {}).cErrors || {});
        delete nextErrs.assessmentLens;
        this.setState({ assessmentLens: e.target.value, cErrors: nextErrs, cError: '' });
      }),
      reasonEmpty: reasonVal ? '0' : '1',
      reasonRef: this._rrf || (this._rrf = (el) => {
        if (!el) return;
        const v = REASONS.includes((this.state || {}).reason) ? this.state.reason : '';
        if (el.value !== v) el.value = v;
      }),
      onReasonChange: this._orc || (this._orc = (e) => {
        const nextReason = e.target.value;
        const nextErrs = Object.assign({}, (this.state || {}).cErrors || {});
        delete nextErrs.reason;
        delete nextErrs.assessmentLens;
        const st2 = this.state || {};
        let nextLens = st2.assessmentLens || '';
        if (nextReason === 'The Alignment Assessment' && !nextLens && st2.lensInteracted) {
          nextLens = st2.lens === 'grow' ? 'grow' : 'stuck';
        }
        this.setState({ reason: nextReason, assessmentLens: nextLens, cErrors: nextErrs, cError: '' });
      }),
      email: CONTACT_EMAIL,
      mailHref: 'mailto:' + CONTACT_EMAIL,
      copiedAttr: st.copied ? '1' : '0',
      copyLabel: st.copied ? 'Copied' : 'Copy email',
      copyEmail: this._ce || (this._ce = () => this.copyEmail()),
      nextSteps: NEXT_STEPS.map((x, i) => {
        const b = 0.9 + i * 1.5, d = (t) => `--d: ${(b + t).toFixed(2)}s`;
        return { num: String(i + 1), t: x.t, d: x.d, notLast: i < NEXT_STEPS.length - 1, last: i === NEXT_STEPS.length - 1, dCircle: d(0), dNum: d(0.25), dTitle: d(0.35), dUl: d(1.15), dText: d(0.85), dArrow: d(1.1), dHead: d(1.45) };
      }),
      msgHint: MSG_HINT[reasonVal] || MSG_HINT_DEFAULT,
      cMsg: st.cMsg || '',
      onMsg: this._om || (this._om = (e) => {
        const nextErrs = Object.assign({}, (this.state || {}).cErrors || {});
        delete nextErrs.message;
        this.setState({ cMsg: e.target.value, cErrors: nextErrs, cError: '' });
      }),
      hasError: !!err,
      errorText: err,
      sendingDisabled: sending ? '' : null,
      sendBtnLabel: sending ? 'Sending...' : 'Send',
      sent: sent,
      notSent: !sent,
      sentName: st.sentName || 'there',
      sentHeading: sentHeading,
      sentBody: sentBody,
      sentIsEvent: sentIsEvent,
      hasOksanaUrl: hasOksanaUrl,
      noOksanaUrl: !hasOksanaUrl,
      oksanaUrl: urls.oksana || '',
      hasValentinUrl: hasValentinUrl,
      noValentinUrl: !hasValentinUrl,
      valentinUrl: urls.valentin || '',
      noBookingUrls: !hasOksanaUrl || !hasValentinUrl
    };
  }
  whatVals() {
    const st = this.state || {};
    const dark = this.isDark();
    const lens = st.lens || 'stuck';
    const stuck = lens === 'stuck';
    const closed = !!st.closed;
    const L = LENS[lens];
    const flow = st.flow || 'asis';
    const ease = 'cubic-bezier(0.65, 0, 0.35, 1)';
    const hm = st.heroM;
    const shut = stuck && closed;
    const homeSeen = this.isHeroSeen('what');
    const instantHome = homeSeen && !st.lensInteracted;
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
      const wallTrans = instantHome ? 'none' : `left 1.15s ${ease}, opacity 0.6s ease`;
      return `position:absolute; z-index:0; top:6%; bottom:2%; left:${left}; width:clamp(6px, 0.8vw, 12px); background:#E98973; opacity:${op}; transform:translateX(${tx}); transition:${wallTrans}`;
    };
    const nWaste = FLOW.filter((f) => !f.v).length;
    const nValue = FLOW.length - nWaste;
    const isMob = (hm && hm.vw <= 760) || (typeof window !== 'undefined' && window.innerWidth <= 760);
    const grow = !stuck;
    const serviceCard = (idx, isClone) => {
      const s = SERVICES[idx];
      const show = (on) => on ? 'opacity:1; visibility:visible; transition:opacity 0.25s ease' : 'opacity:0; visibility:hidden; transition:opacity 0.25s ease, visibility 0s linear 0.25s';
      return {
        realIdx: String(idx),
        pick: (e) => this.scrollToService(idx, e),
        title: s.title,
        tint: s.tint,
        text: s.text,
        getStuck: s.get,
        getGrow: s.getGrow,
        getStuckStyle: show(!grow),
        getGrowStyle: show(grow),
        getStuckAria: grow ? 'true' : 'false',
        getGrowAria: grow ? 'false' : 'true',
        side: s.side,
        hasBadge: !!s.badge,
        badge: s.badge || '',
        sideStyle: `font-size:13px; font-weight:700; color:${s.sideC}`,
        photoLabel: isClone ? '' : s.photo,
        photo: s.img ? `position:relative; aspect-ratio:16 / 10; background:${s.tint} url(${s.img}) center / cover no-repeat` : `position:relative; aspect-ratio:16 / 10; background-color:${s.tint}; background-image:${s.art}`,
        hStyle: `margin:0; padding-left:14px; border-left:5px solid ${s.color}; font-size:clamp(22px, 1.8vw, 27px); line-height:1.1; font-weight:650; letter-spacing:-0.01em`
      };
    };
    return {
      heroBoxRef: this._hbr || (this._hbr = (el) => { this._heroBox = el; if (el) { this.measureHero(); setTimeout(() => this.measureHero(), 30); } }),
      stuckWrapRef: this._swr || (this._swr = (el) => { this._stuckWrapEl = el; if (el) { this.measureHero(); setTimeout(() => this.measureHero(), 30); } }),
      growLiftRef: this._glr || (this._glr = (el) => { this._growLiftEl = el; }),
      stuckShown: stuck ? 'false' : 'true',
      growShown: stuck ? 'true' : 'false',
      stuckWrap: `grid-area:1 / 1; justify-self:start; position:relative; z-index:1; display:inline-block; padding:0 clamp(18px, 2.4vw, 36px); opacity:${stuck ? 1 : 0}; transition:opacity 0.5s ease ${stuck ? '0.25s' : '0s'}`,
      stuckWord: `display:block; white-space:nowrap; font-size:clamp(94px, 16.2vw, 234px); line-height:0.82; font-weight:700; letter-spacing:-0.075em; color:#454545`,
      sqState: shut ? (instantHome ? 'done' : 'on') : stuck ? 'pre' : 'off',
      wallL: wall('left'),
      wallR: wall('right'),
      leadMid: stuck ? 'their ' : 'they want their ',
      leadEnd: stuck ? ' is' : '\u00A0to',
      growLift: `display:inline-block; transform-origin:0% 85%; transform:translateY(${stuck ? '0.22em' : '-0.06em'}) scale(${stuck ? 0.5 : (typeof window !== 'undefined' && window.innerWidth >= 760 ? 1.4 : 1.3)}); letter-spacing:${stuck ? -0.12 : 0.06}em; transition:transform 1.6s cubic-bezier(0.3, 1.35, 0.45, 1) ${stuck ? '0s' : '0.35s'}, letter-spacing 1.6s cubic-bezier(0.2, 0.8, 0.2, 1) ${stuck ? '0s' : '0.35s'}`,
      growWord: `grid-area:1 / 1; justify-self:start; position:relative; z-index:1; align-self:end; display:block; padding:0 clamp(18px, 2.4vw, 36px); margin-bottom:0.12em; white-space:nowrap; font-size:clamp(115px, 19.8vw, 286px); line-height:0.82; font-weight:700; letter-spacing:${stuck ? -0.14 : -0.045}em; color:#1F6F78; opacity:${stuck ? 0 : 1}; transition:letter-spacing 1.2s ${ease} ${stuck ? '0s' : '0.2s'}, opacity 0.5s ease ${stuck ? '0s' : '0.15s'}`,
      lensStuck: stuck,
      lensGrow: !stuck,
      heroNotes: [0, 1, 2, 3, 4].map((i) => this.heroNote(i, grow, isMob)),
      lensText: L.text,
      lensStuckReserve: LENS.stuck.text,
      lensGrowReserve: LENS.grow.text,
      stuckPressed: stuck ? 'true' : 'false',
      growPressed: stuck ? 'false' : 'true',
      setStuck: () => this.setState({ lens: 'stuck', aaOpenLens: 'stuck', closed: true, lensInteracted: true }),
      setGrow: () => this.setState({ lens: 'grow', aaOpenLens: 'grow', lensInteracted: true }),
      hearIntro: L.hear,
      quotes: LENS.stuck.quotes.map((stTxt, i) => ({
        stuckT: stTxt,
        growT: LENS.grow.quotes[i],
        stuckAria: grow ? 'true' : 'false',
        growAria: grow ? 'false' : 'true'
      })),
      goLens: grow ? 'grow' : 'stuck',
      who: WHO.map((w) => ({ title: w.title, text: w.text, bar: `width:56px; height:6px; background:${w.color}` })),
      aaOftenFind: AA_OFTEN_FIND.map((t) => ({ t: t })),
      aaTlRef: this._aatlref || (this._aatlref = (el) => {
        if (!el) return;
        const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce || !('IntersectionObserver' in window) || this._aaTlSeen) {
          el.setAttribute('data-drawn', '1');
          this._aaTlSeen = true;
          return;
        }
        el.setAttribute('data-drawn', '0');
        if (this._aaTlIo) this._aaTlIo.disconnect();
        this._aaTlIo = new IntersectionObserver((entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            el.setAttribute('data-drawn', '1');
            this._aaTlSeen = true;
            this._aaTlIo.disconnect();
          }
        }, { threshold: 0.2 });
        this._aaTlIo.observe(el);
      }),
      aaStuckOn: ((st.aaOpenLens || (grow ? 'grow' : 'stuck')) === 'stuck') ? '1' : '0',
      aaGrowOn: ((st.aaOpenLens || (grow ? 'grow' : 'stuck')) === 'grow') ? '1' : '0',
      aaStuckExpanded: ((st.aaOpenLens || (grow ? 'grow' : 'stuck')) === 'stuck') ? 'true' : 'false',
      aaGrowExpanded: ((st.aaOpenLens || (grow ? 'grow' : 'stuck')) === 'grow') ? 'true' : 'false',
      aaStuckHidden: ((st.aaOpenLens || (grow ? 'grow' : 'stuck')) === 'stuck') ? 'false' : 'true',
      aaGrowHidden: ((st.aaOpenLens || (grow ? 'grow' : 'stuck')) === 'grow') ? 'false' : 'true',
      openAaStuck: this._oas || (this._oas = () => this.setState({ aaOpenLens: 'stuck' })),
      openAaGrow: this._oag || (this._oag = () => this.setState({ aaOpenLens: 'grow' })),
      aaContactHref: '/lets-talk/?reason=assessment&lens=' + ((st.aaOpenLens || (grow ? 'grow' : 'stuck')) === 'grow' ? 'grow' : 'stuck'),
      toAssessmentContact: this._tac || (this._tac = (e) => this.openAssessmentContact(e)),
      toWhatNext: this._twn || (this._twn = (e) => { if (e && e.preventDefault) e.preventDefault(); this.scrollToId('what'); }),
      services: SERVICES.map((_, idx) => serviceCard(idx, false)),
      servicesLead: [3, 4].map((idx) => serviceCard(idx, true)),
      servicesTrail: [0, 1, 2].map((idx) => serviceCard(idx, true)),
      pickCtaCard: this._pkCta || (this._pkCta = (e) => this.scrollToService(5, e)),
      flowAria: flow === 'lean' ? `The same process with only the ${nValue} steps that add value.` : `An example process with ${FLOW.length} steps.`,
      flow: FLOW.map((f, i) => {
        const gone = flow === 'lean' && !f.v;
        const marked = flow !== 'asis' && !f.v;
        const last = i === FLOW.length - 1;
        return {
          t: f.t,
          li: `display:flex; align-items:center; max-width:${gone ? 0 : 340}px; opacity:${gone ? 0 : 1}; overflow:${gone ? 'hidden' : 'visible'}; white-space:nowrap; transition:max-width 0.8s ${ease} ${gone ? i * 0.04 : 0}s, opacity 0.4s ease`,
          box: `position:relative; display:inline-block; padding:12px 16px; font-size:clamp(16px, 1.3vw, 19px); font-weight:${f.v ? 700 : 500}; color:${marked ? '#959CA7' : '#FBFBFA'}; border:1.5px solid ${f.v && flow !== 'asis' ? '#A9C6D9' : 'rgba(251,251,250,0.35)'}; background:${f.v && flow !== 'asis' ? 'rgba(169,198,217,0.12)' : 'transparent'}; transition:color 0.4s, border-color 0.4s, background 0.4s`,
          strike: `opacity:${marked ? 1 : 0}; stroke-dasharray:1; stroke-dashoffset:${marked ? 0 : 1}; transition:opacity 0.1s, stroke-dashoffset 0.45s ease-out ${marked && flow === 'mapped' ? i * 0.12 : 0}s`,
          join: last ? 'display:none' : 'display:inline-block; width:clamp(14px, 1.6vw, 26px); height:1.5px; background:rgba(251,251,250,0.5); flex:none'
        };
      }),
      flowCount: flow === 'asis' ? `${FLOW.length} steps. How many add value?` : flow === 'mapped' ? `${nValue} of ${FLOW.length} steps add value. The rest is waste.` : `${nValue} steps. Same outcome, without the waste.`,
      canMap: flow === 'asis',
      canTrim: flow === 'mapped',
      canReset: flow === 'lean',
      doMap: () => this.setState({ flow: 'mapped' }),
      doTrim: () => this.setState({ flow: 'lean' }),
      doReset: () => this.setState({ flow: 'asis' }),
      leadScale: LEAD.map((t, i) => ({ t: t, cell: `font-size:clamp(13px, 1.25vw, 18px); font-weight:${i === 3 ? 650 : 500}; color:${i === 3 ? '#454545' : '#5B6270'}; overflow-wrap:anywhere; line-height:1.2`, bar: `display:block; height:${i === 3 ? 14 : 4}px; margin-bottom:${i === 3 ? 10 : 20}px; background:${i <= 3 ? (dark ? '#D9895F' : '#9E5139') : (dark ? '#5A4339' : '#EBC9BC')}` })),
      orgScale: ORG.map((t, i) => ({ t: t, cell: `font-size:clamp(13px, 1.25vw, 18px); font-weight:${i === 1 ? 650 : 500}; color:${i === 1 ? '#454545' : '#5B6270'}; overflow-wrap:anywhere; line-height:1.2`, bar: `display:block; height:${i === 1 ? 14 : 4}px; margin-bottom:${i === 1 ? 10 : 20}px; background:${i <= 1 ? (dark ? '#7FB08A' : '#1F6F78') : (dark ? '#46544A' : '#C2DEE1')}` })),
      footHead: L.foot
    };
  }
  mxVals() {
    const st = this.state || {};
    const li = typeof st.mxL === 'number' ? st.mxL : 2;
    const oi = typeof st.mxO === 'number' ? st.mxO : 1;
    const diff = li - oi;
    const key = diff >= 2 ? 'leadFar' : diff === 1 ? 'leadNear' : diff === 0 ? (li <= 1 ? 'alignedLow' : li === 2 ? 'alignedMid' : 'alignedHigh') : diff === -1 ? 'orgNear' : 'orgFar';
    const T = MX_TEXT[key];
    const art = (w) => (/^[AEIOU]/.test(w) ? 'An ' : 'A ');
    const soft = {
      Empowering: 'Em\u00ADpowering',
      Anticipating: 'Antici\u00ADpating'
    };
    const opt = (list, idx, side) => list.map((o, i) => {
      const on = i === idx;
      const col = side === 'lead' ? '#F2A884' : '#7FC3C8';
      const pale = side === 'lead' ? 'rgba(242,168,132,0.28)' : 'rgba(158,214,217,0.26)';
      const below = i <= idx;
      return {
        t: soft[o[0]] || o[0],
        tag: o[2] || '',
        on: on ? 'true' : 'false',
        pick: () => { this.stopGxDemo(); this.setState(side === 'lead' ? { mxL: i } : { mxO: i }); setTimeout(() => this.gxFit(), 20); },
        btn: 'display:flex; flex-direction:column; align-items:stretch; gap:8px; min-height:56px; padding:0 0 8px; border:none; background:none; text-align:left; font-family:inherit; color:#ECE8E1; cursor:pointer',
        bar: `display:block; height:${on ? 14 : 4}px; margin-bottom:${on ? 0 : 10}px; background:${below ? col : pale}; transition:height 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), margin 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.35s`,
        name: `font-size:clamp(13px, 1.25vw, 18px); line-height:1.2; font-weight:${on ? 700 : 500}; color:${on ? '#ECE8E1' : '#BDB8B0'}; -webkit-hyphens:manual; hyphens:manual; overflow-wrap:normal; word-break:normal`,
        tagStyle: `font-size:13px; color:${on ? col : '#BDB8B0'}; font-weight:600`
      };
    });
    const lo = Math.min(li, oi), hi = Math.max(li, oi);
    const bandColor = diff > 0 ? 'rgba(242,168,132,0.22)' : diff < 0 ? 'rgba(158,214,217,0.22)' : 'transparent';
    return {
      mxLead: opt(MX_LEAD, li, 'lead'),
      mxOrg: opt(MX_ORG, oi, 'org'),
      mxLeadSays: MX_LEAD_SAYS[li],
      mxOrgSays: MX_ORG_SAYS[oi],
      mxBand: diff === 0
        ? `position:absolute; top:0; bottom:0; left:calc(${(li + 0.5) * 20}% - 1.5px); width:3px; background:#ECE8E1; transition:left 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)`
        : `position:absolute; top:0; bottom:0; left:${(lo + 0.5) * 20}%; width:${(hi - lo) * 20}%; background:repeating-linear-gradient(135deg, ${bandColor} 0 2px, transparent 2px 10px); border-left:2px dashed ${diff > 0 ? '#F2A884' : '#9ED6D9'}; border-right:2px dashed ${diff > 0 ? '#F2A884' : '#9ED6D9'}; box-sizing:border-box; transition:left 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)`,
      mxBandLabel: `position:absolute; top:50%; left:${((lo + hi + 1) / 2) * 20}%; transform:translate(-50%, -50%); margin:0; padding:4px 10px; background:#1B2A44; white-space:nowrap; font-size:clamp(14px, 1.3vw, 18px); font-weight:650; color:${diff > 0 ? '#F2A884' : diff < 0 ? '#9ED6D9' : '#ECE8E1'}; transition:left 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)`,
      mxGapLabel: diff === 0 ? 'In step' : diff === 1 ? 'Leadership slightly ahead' : diff > 1 ? 'Leadership far ahead' : diff === -1 ? 'Organisation slightly ahead' : 'Organisation far ahead',
      mxTitle: `${art(MX_LEAD[li][0])}${MX_LEAD[li][0].toLowerCase()} leader in ${art(MX_ORG[oi][0]).trim().toLowerCase()} ${MX_ORG[oi][0].toLowerCase()} organisation`,
      mxDefs: `The leader ${MX_LEAD[li][1]}. The organisation ${MX_ORG[oi][1]}.`,
      mxFeels: T.feels,
      mxSenses: T.senses,
      mxChallenge: T.challenge,
      mxStart: T.start,
      gxTagStyle: `color:${diff > 0 ? '#F3D9CF' : diff < 0 ? '#BFE6E8' : '#E6E8EC'}; background:${diff > 0 ? '#3A302B' : diff < 0 ? '#1E3A4A' : '#283C63'}`,
      gxStart: T.start.charAt(0).toUpperCase() + T.start.slice(1),
      gxFeelFlash: st.gxFeelFlash ? '1' : '0',
      gxRef: this._gxr || (this._gxr = (el) => this.gxAttach(el)),
      gxOpen: this._gxo || (this._gxo = () => this.gxShow()),
      gxNext: this._gxn || (this._gxn = () => { const i = this.gxIdx(); if (i < 1) this.gxShow(); else if (i >= 5) this.gxReset(); else this.gxGo(i + 1); }),
      gxRestart: this._gxs || (this._gxs = () => this.gxReset()),
      mxPanel: `display:flex; flex-direction:column; gap:22px; padding:clamp(22px, 2.6vw, 36px); background:#24375C; border-left:5px solid ${diff > 0 ? '#F2A884' : diff < 0 ? '#7FC3C8' : '#ECE8E1'}; box-shadow:0 18px 30px -26px rgba(0,0,0,0.5); transition:border-color 0.4s`
    };
  }
  heroNote(i, grow, isMob) {
    const base = HERO_LAYOUT[i];
    const G = grow ? HERO_LAYOUT_GROW[i] : base;
    const x = isMob ? G.mx : G.x;
    const y = isMob ? G.my : G.y;
    const r = isMob ? G.mr : G.r;
    const dark = this.isDark();
    const bg = dark ? base.dbg : base.bg;
    const fg = dark ? base.dfg : base.fg;
    const t = (grow ? HERO_NOTES.grow : HERO_NOTES.stuck)[i];
    const stDelay = `${i * 60}ms`;
    const shadow = dark ? '0 18px 26px -18px rgba(0,0,0,0.65), 0 1px 2px rgba(0,0,0,0.12)' : '0 8px 18px rgba(0,0,0,0.14)';
    return {
      t: t,
      speed: String(base.speed),
      depth: String(base.depth),
      wrap: `position:absolute; left:${x}%; top:${y}%; width:${grow ? '90px' : '116px'}; z-index:${[2, 1, 3, 1, 2][i]}; --st:${stDelay}`,
      style: `--r:${r}deg; transform:rotate(${r}deg); --st:${stDelay}; box-sizing:border-box; aspect-ratio:1 / 0.94; padding:${grow ? '9px 10px' : '11px 12px'}; display:flex; flex-direction:column; justify-content:space-between; background-color:${bg}; background-image:linear-gradient(to bottom, rgba(0,0,0,0.06), rgba(0,0,0,0) 20%); color:${fg}; box-shadow:${shadow}; font-size:${grow ? '13.5px' : '15px'}; line-height:1.12; font-weight:600; letter-spacing:-0.015em`,
      stuckD: HERO_CHARTS_STUCK[i],
      growD: HERO_CHARTS_GROW[i],
      chartStroke: fg,
      stuckChartStyle: `stroke-dasharray:1; stroke-dashoffset:${grow ? 1 : 0}; opacity:${grow ? 0 : 1}; transition:stroke-dashoffset 0.6s ease ${grow ? '0ms' : stDelay}, opacity 0.25s ease`,
      growChartStyle: `stroke-dasharray:1; stroke-dashoffset:${grow ? 0 : 1}; opacity:${grow ? 1 : 0}; transition:stroke-dashoffset 0.6s ease ${grow ? `${i * 60 + 120}ms` : '0ms'}, opacity 0.25s ease`
    };
  }
  howVals() {
    const st = this.state || {};
    const dark = this.isDark();
    const placed = st.placed || [true, true, true, true, true, true];
    const slotAt = (st.slotAt && st.slotAt.length === 6) ? st.slotAt : [0, 1, 2, 3, 4, 5];
    const intro = !st.started;
    const done = placed.every(Boolean) && !intro;
    const narrow = !!st.narrow;
    const scat = narrow ? SCAT_NARROW : SCAT_WIDE;
    const howDemo = st.howDemo || 'done';
    const demoIdx = typeof st.demoIdx === 'number' ? st.demoIdx : 0;
    const demoGlide = howDemo === 'glide';
    const showHowDemo = howDemo === 'glide' || howDemo === 'hold' || howDemo === 'fade' || howDemo === 'reduced';
    const slotPos = (k) => `left:calc(50% + ${SLOT_XY[k][0]} * (var(--nw) + 18px)); top:calc(50% + ${SLOT_XY[k][1]} * (var(--nw) * 0.9 + 18px))`;
    const notes = PIECES.map((t, i) => {
      const on = placed[i];
      const sIdx = slotAt[i];
      const free = (st.free || [])[i];
      const dragging = st.drag && st.drag.i === i;
      const isDemoGlide = demoGlide && i === demoIdx;
      const pos = on ? slotPos(sIdx) : dragging ? `left:${st.drag.x}%; top:${st.drag.y}%` : `left:${(free || scat[i])[0]}%; top:${(free || scat[i])[1]}%`;
      const c = (dark ? NOTE_COL_DARK : NOTE_COL)[i];
      return {
        t: t,
        aria: on ? t : 'Place the note: ' + t,
        place: () => {
          if (this._dragged || intro || placed[i]) return;
          if ((this.state || {}).howDemo !== 'reduced') this.stopHowDemo();
          const curPlaced = ((this.state || {}).placed || [false, false, false, false, false, false]).slice();
          const curSlots = (((this.state || {}).slotAt && this.state.slotAt.length === 6) ? this.state.slotAt : [0, 1, 2, 3, 4, 5]).slice();
          const isFree = (k) => !curPlaced.some((p, ni) => p && curSlots[ni] === k);
          let targetSlot = isFree(i) ? i : 0;
          if (!isFree(targetSlot)) {
            for (let k = 0; k < 6; k++) { if (isFree(k)) { targetSlot = k; break; } }
          }
          curPlaced[i] = true;
          curSlots[i] = targetSlot;
          this.setState({ placed: curPlaced, slotAt: curSlots });
        },
        down: (e) => { if (!intro) this.startDrag(i, e); },
        style: `position:absolute; ${pos}; width:var(--nw); height:calc(var(--nw) * 0.9); box-sizing:border-box; margin:0; padding:calc(var(--nw) * 0.1); display:flex; align-items:flex-end; border:none; background-color:${c[0]}; background-image:linear-gradient(to bottom, rgba(0,0,0,0.07), rgba(0,0,0,0) 20%); color:${c[1]}; text-align:left; font:inherit; cursor:${dragging ? 'grabbing' : 'grab'}; touch-action:none; z-index:${dragging ? 5 : isDemoGlide ? 4 : on ? 1 : 2}; box-shadow:${dragging ? '0 28px 34px -18px rgba(0,0,0,0.55)' : isDemoGlide ? '0 22px 28px -16px rgba(0,0,0,0.52), 0 4px 10px rgba(0,0,0,0.14)' : '0 14px 18px -14px rgba(0,0,0,0.45), 0 1px 2px rgba(0,0,0,0.12)'}; transform:translate(-50%, -50%) rotate(${dragging ? 0 : on ? ROT_HOME[sIdx] : ROT_FREE[i]}deg) scale(${dragging ? 1.06 : isDemoGlide ? 1.04 : 1}); transition:${dragging ? 'transform 0.2s, box-shadow 0.2s' : isDemoGlide ? 'left 0.9s cubic-bezier(0.2, 0.7, 0.2, 1), top 0.9s cubic-bezier(0.2, 0.7, 0.2, 1), transform 0.35s ease, box-shadow 0.35s ease' : 'left 0.75s cubic-bezier(0.2, 0.8, 0.2, 1), top 0.75s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.75s, box-shadow 0.4s'}; animation:none`,
        textStyle: 'display:block; font-size:calc(var(--nw) * 0.15); line-height:1.05; font-weight:600; letter-spacing:-0.02em'
      };
    });
    const vw = typeof document !== 'undefined' && document.documentElement ? document.documentElement.clientWidth : (narrow ? 390 : 1440);
    const bm = st.boardM || {};
    const bw = bm.w || (narrow ? 351 : 1296);
    const bh = bm.h || (narrow ? 480 : 576);
    const nw = Math.min(172, Math.max(96, vw * 0.12));
    const nh = nw * 0.9;
    const sx = scat[demoIdx][0] / 100 * bw, sy = scat[demoIdx][1] / 100 * bh;
    const ex = bw / 2 + SLOT_XY[demoIdx][0] * (nw + 18), ey = bh / 2 + SLOT_XY[demoIdx][1] * (nh + 18);
    let howDemoPath = '', howDemoHead = '', howDemoLblStyle = '';
    if (narrow) {
      const p0x = sx - nw * 0.42, p0y = sy - nh * 0.38;
      const p1x = ex + nw * 0.36, p1y = ey + nh * 0.52 + 6;
      const c1x = p0x - 10, c1y = (p0y + p1y) * 0.54 + 14;
      const c2x = p1x + 18, c2y = (p0y + p1y) * 0.46 - 10;
      howDemoPath = `M ${p0x.toFixed(1)} ${p0y.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p1x.toFixed(1)} ${p1y.toFixed(1)}`;
      const tx0 = p1x - c2x, ty0 = p1y - c2y, len = Math.hypot(tx0, ty0) || 1;
      const ux = tx0 / len, uy = ty0 / len, bx = p1x - ux * 14, by = p1y - uy * 14;
      howDemoHead = `M ${(bx + uy * 8).toFixed(1)} ${(by - ux * 8).toFixed(1)} Q ${(p1x - ux * 6 + uy * 3).toFixed(1)} ${(p1y - uy * 6 - ux * 3).toFixed(1)} ${p1x.toFixed(1)} ${p1y.toFixed(1)} M ${p1x.toFixed(1)} ${p1y.toFixed(1)} Q ${(p1x - ux * 5 - uy * 3).toFixed(1)} ${(p1y - uy * 5 + ux * 3).toFixed(1)} ${(bx - uy * 7.5 + ux * 1.5).toFixed(1)} ${(by + ux * 7.5 + uy * 1.5).toFixed(1)}`;
      const ly = Math.min(bh - 94, Math.round(ey + nh * 1.5 + 16));
      howDemoLblStyle = `left:${Math.min(72, Math.round((bw * 0.68) / bw * 100))}%; top:${ly}px`;
    } else {
      const p0x = sx - nw * 0.22, p0y = sy - nh * 0.56;
      const p1x = ex + nw * 0.22, p1y = Math.max(30, ey - nh * 0.56 - 8);
      const mx = (p0x + p1x) * 0.48, my = Math.max(32, ey - nh * 0.96);
      const c1x = p0x - 65, c1y = p0y - 88, c2x = mx + 55, c2y = my - 14;
      const c3x = mx - 62, c3y = my + 6, c4x = p1x + 54, c4y = p1y - 42;
      howDemoPath = `M ${p0x.toFixed(1)} ${p0y.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)} C ${c3x.toFixed(1)} ${c3y.toFixed(1)}, ${c4x.toFixed(1)} ${c4y.toFixed(1)}, ${p1x.toFixed(1)} ${p1y.toFixed(1)}`;
      const tx0 = p1x - c4x, ty0 = p1y - c4y, len = Math.hypot(tx0, ty0) || 1;
      const ux = tx0 / len, uy = ty0 / len, bx = p1x - ux * 15, by = p1y - uy * 15;
      howDemoHead = `M ${(bx + uy * 8.5).toFixed(1)} ${(by - ux * 8.5).toFixed(1)} Q ${(p1x - ux * 6 + uy * 3).toFixed(1)} ${(p1y - uy * 6 - ux * 3).toFixed(1)} ${p1x.toFixed(1)} ${p1y.toFixed(1)} M ${p1x.toFixed(1)} ${p1y.toFixed(1)} Q ${(p1x - ux * 5 - uy * 3).toFixed(1)} ${(p1y - uy * 5 + ux * 3).toFixed(1)} ${(bx - uy * 7.5 + ux * 1.5).toFixed(1)} ${(by + ux * 7.5 + uy * 1.5).toFixed(1)}`;
      const ly = Math.max(14, Math.round(my - 36));
      howDemoLblStyle = `left:${((mx + 20) / bw * 100).toFixed(1)}%; top:${ly}px`;
    }
    const slots = PIECES.map((t, k) => {
      const occ = placed.some((p, ni) => p && slotAt[ni] === k);
      return {
        style: `position:absolute; ${slotPos(k)}; width:var(--nw); height:calc(var(--nw) * 0.9); box-sizing:border-box; transform:translate(-50%, -50%); border:2px dashed #C3C8D0; opacity:${occ ? 0 : 1}; transition:opacity 0.5s`
      };
    });
    const gm = st.guideNote;
    let hasGuideMark = false, guideFade = '0', guideStyle = '';
    if (!intro && gm && typeof gm.slot === 'number') {
      const gSlot = gm.slot;
      const above = gSlot < 3;
      const yOff = above ? '- var(--nw) * 0.45 - 22px' : '+ var(--nw) * 0.45 + 24px';
      const col = gSlot % 3;
      const anchor = (narrow && col === 0) ? '- var(--nw) * 0.5' : (narrow && col === 2) ? '+ var(--nw) * 0.5' : '';
      const tx = (narrow && col === 0) ? '0%' : (narrow && col === 2) ? '-100%' : '-50%';
      hasGuideMark = true;
      guideFade = gm.fade ? '1' : '0';
      guideStyle = `left:calc(50% + ${SLOT_XY[gSlot][0]} * (var(--nw) + 18px) ${anchor}); top:calc(50% + ${SLOT_XY[gSlot][1]} * (var(--nw) * 0.9 + 18px) ${yOff}); --gx:${tx}`;
    }
    const count = placed.filter(Boolean).length;
    const drawn = !!st.drawn;
    return {
      principles: this._prv || (this._prv = PRINCIPLES.map((p, i) => Object.assign({}, p, { n: `${i + 1} of ${PRINCIPLES.length}`, num: `0${i + 1}`, barStyle: `border-left-color: ${p.color}`, go: () => this.lvGo(i + 1), label: `Principle ${i + 1} of ${PRINCIPLES.length}: ${p.title}` }))),
      lvRef: this._lvr || (this._lvr = (el) => this.lvAttach(el)),
      lvNext: this._lvn || (this._lvn = () => { const i = this.lvIdx(); this.lvGo(i >= PRINCIPLES.length ? 0 : i + 1); }),
      notes6: notes,
      slots: slots,
      hasGuideMark: hasGuideMark,
      guideFade: guideFade,
      guideStyle: guideStyle,
      showHowDemo: showHowDemo,
      howDemoFade: howDemo === 'fade' ? '1' : '0',
      howDemoViewBox: `0 0 ${bw} ${bh}`,
      howDemoPath: howDemoPath,
      howDemoHead: howDemoHead,
      howDemoLblStyle: howDemoLblStyle,
      hint: done ? 'We work through the problem with you.' : (intro || count === 0) ? 'Drag or tap each note onto the wall.' : `${count} of 6 on the wall. Keep going.`,
      boardRef: this._bref || (this._bref = (el) => { this._board = el; if (!el) return; this.measureSoon(); this.boardStart(); }),
      done: done,
      notDone: !done && !intro,
      doneAttr: done ? 'true' : 'false',
      boardBtnText: done ? 'Take it apart again' : 'Do it for me',
      toggleBoard: () => {
        this.stopHowDemo();
        clearTimeout(this._guideT1); clearTimeout(this._guideT2);
        const st2 = this.state || {};
        const p2 = st2.placed || [true, true, true, true, true, true];
        const isDone = p2.every(Boolean) && !!st2.started;
        if (isDone) {
          this.setState({ placed: [false, false, false, false, false, false], slotAt: [0, 1, 2, 3, 4, 5], free: [], guideNote: null, started: true });
        } else {
          this.setState({ placed: [true, true, true, true, true, true], slotAt: [0, 1, 2, 3, 4, 5], guideNote: null, started: true });
        }
      },
      placeAll: () => { this.stopHowDemo(); clearTimeout(this._guideT1); clearTimeout(this._guideT2); this.setState({ placed: [true, true, true, true, true, true], slotAt: [0, 1, 2, 3, 4, 5], guideNote: null, started: true }); },
      scatter: () => { this.stopHowDemo(); clearTimeout(this._guideT1); clearTimeout(this._guideT2); this.setState({ placed: [false, false, false, false, false, false], slotAt: [0, 1, 2, 3, 4, 5], free: [], guideNote: null }); },
      methodRef: this._mref || (this._mref = (el) => {
        if (!el || (this.state || {}).drawn) return;
        if (this._io) this._io.disconnect();
        if (!('IntersectionObserver' in window)) { this.setState({ drawn: true }); return; }
        this._io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { this.setState({ drawn: true }); this._io.disconnect(); } }, { threshold: 0.15 });
        this._io.observe(el);
      }),
      sgVoicesRef: this._sgvref || (this._sgvref = (el) => {
        if (!el) return;
        const pairs = el.querySelectorAll('.sg-v-pair');
        const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce || !('IntersectionObserver' in window)) {
          pairs.forEach((p) => p.setAttribute('data-v-in', '1'));
          return;
        }
        if (this._sgvIo) this._sgvIo.disconnect();
        if (!this._sgvSeen) this._sgvSeen = new WeakSet();
        pairs.forEach((p) => {
          if (this._sgvSeen.has(p)) p.setAttribute('data-v-in', '1');
          else p.setAttribute('data-v-in', '0');
        });
        this._sgvIo = new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.setAttribute('data-v-in', '1');
              this._sgvSeen.add(e.target);
              this._sgvIo.unobserve(e.target);
            }
          });
        }, { threshold: 0.2 });
        pairs.forEach((p) => { if (!this._sgvSeen.has(p)) this._sgvIo.observe(p); });
      }),
      steps: STEPS.map((s, i) => ({
        n: String(i + 1),
        title: s.title,
        text: s.text,
        color: s.color,
        rethink: !!s.rethink,
        notLast: i < STEPS.length - 1,
        draw: `stroke-dasharray:1; stroke-dashoffset:${drawn ? 0 : 1}; transition:stroke-dashoffset 0.7s ${0.2 + i * 0.35}s ease-out`,
        drawLine: `flex:1; width:20px; min-height:40px; margin:-6px 0 -5px; overflow:visible; transform-origin:top; transform:scaleY(${drawn ? 1 : 0}); transition:transform 0.5s ${0.45 + i * 0.35}s ease-out`
      }))
    };
  }
  _calcVal(key) {
    const b = CALC_BOUNDS[key];
    const v = (this.state || {})[key];
    return typeof v === 'number' && !isNaN(v) ? Math.max(b.min, Math.min(b.max, v)) : b.def;
  }
  _calcStep(key, dir) {
    const b = CALC_BOUNDS[key];
    const cur = this._calcVal(key);
    let next;
    if (b.step <= 1) {
      next = cur + dir;
    } else if (cur % b.step !== 0) {
      next = dir > 0 ? Math.ceil(cur / b.step) * b.step : Math.floor(cur / b.step) * b.step;
    } else {
      next = cur + dir * b.step;
    }
    next = Math.max(b.min, Math.min(b.max, next));
    if (next !== cur || (this.state || {})[b.rawKey] != null) {
      this.setState({ [key]: next, [b.rawKey]: null });
    }
  }
  _calcInput(key, e) {
    const b = CALC_BOUNDS[key];
    const target = e && e.target;
    const raw0 = String((target && target.value) || '');
    const cleaned = raw0.replace(/\D+/g, '');
    if (cleaned !== raw0 && target) target.value = cleaned;
    if (cleaned === '') {
      this.setState({ [b.rawKey]: '' });
      return;
    }
    const parsed = parseInt(cleaned, 10);
    const clamped = Math.max(b.min, Math.min(b.max, parsed));
    this.setState({ [key]: clamped, [b.rawKey]: cleaned });
  }
  _calcBlur(key, e) {
    const b = CALC_BOUNDS[key];
    const raw0 = String((e && e.target && e.target.value) || '').replace(/\D+/g, '');
    let next = this._calcVal(key);
    if (raw0 !== '') {
      next = Math.max(b.min, Math.min(b.max, parseInt(raw0, 10)));
    }
    if (e && e.target && e.target.value !== String(next)) e.target.value = String(next);
    this.setState({ [key]: next, [b.rawKey]: null });
  }
  _calcKey(key, e) {
    if (!e) return;
    if (e.key === 'ArrowUp') { e.preventDefault(); this._calcStep(key, 1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); this._calcStep(key, -1); }
    else if (e.key === 'Enter') { e.preventDefault(); this._calcBlur(key, e); }
  }
  _calcHandlers() {
    if (this._ch) return this._ch;
    const ch = {};
    Object.keys(CALC_BOUNDS).forEach((key) => {
      ch[key] = {
        dec: () => this._calcStep(key, -1),
        inc: () => this._calcStep(key, 1),
        input: (e) => this._calcInput(key, e),
        blur: (e) => this._calcBlur(key, e),
        key: (e) => this._calcKey(key, e)
      };
    });
    ch.toggleCost = () => this.setState({ calcShowCost: !(this.state || {}).calcShowCost });
    this._ch = ch;
    return ch;
  }
  thinkingVals() {
    const st = this.state || {};
    const slug = st.articleSlug || '';
    const artIdx = slug ? THINKING_ARTICLES.findIndex((a) => a.slug === slug) : -1;
    const art = artIdx >= 0 ? THINKING_ARTICLES[artIdx] : null;
    const nextArt = artIdx >= 0 ? THINKING_ARTICLES[(artIdx + 1) % THINKING_ARTICLES.length] : THINKING_ARTICLES[0];
    if (!this._thQ) {
      const offs = [-18, 16, -14, 20, -12, 18, -16, 14];
      const wordDur = 0.85;
      let lastWordDelay = 0;
      this._thQ = THINKING_QUESTIONS.map((q, qi) => {
        const words = q.split(' ');
        const qBase = qi * 1.35;
        const fadeDelay = qi < THINKING_QUESTIONS.length - 1 ? ((qi + 1) * 1.35).toFixed(2) + 's' : '5.55s';
        return {
          q: q,
          qStyle: `--th-qfade:${fadeDelay}`,
          words: words.map((w, wi) => {
            const dy = offs[(qi * 3 + wi) % offs.length];
            const dNum = qBase + wi * 0.11;
            if (qi === THINKING_QUESTIONS.length - 1) lastWordDelay = dNum;
            const d = dNum.toFixed(2) + 's';
            return {
              w: w,
              notLast: wi < words.length - 1,
              style: `--th-dy:${dy}px; --th-d:${d}`
            };
          })
        };
      });
      this._thChatDelay = (lastWordDelay + wordDur * 0.6).toFixed(2) + 's';
    }
    if (!this._openArtFns) {
      this._openArtFns = {};
      THINKING_ARTICLES.forEach((a) => {
        this._openArtFns[a.slug] = (e) => this.openArticle(a.slug, e);
      });
    }
    const cards = THINKING_ARTICLES.map((a) => ({
      slug: a.slug,
      url: a.url,
      topicKey: a.topicKey || a.kind,
      topic: a.topic,
      title: a.title,
      summary: a.summary,
      readShort: a.readShort || a.readTime,
      meta: `${a.readTime} · Interactive`,
      cardStyle: `border-top-color: ${a.borderColor}`,
      open: this._openArtFns[a.slug]
    }));

    const ch = this._calcHandlers();
    const people = this._calcVal('calcPeople');
    const min = this._calcVal('calcMin');
    const rate = this._calcVal('calcRate');
    const showCost = !!st.calcShowCost;

    const peopleVal = st.calcPeopleRaw != null ? st.calcPeopleRaw : String(people);
    const minVal = st.calcMinRaw != null ? st.calcMinRaw : String(min);
    const rateVal = st.calcRateRaw != null ? st.calcRateRaw : String(rate);

    const rawHours = (people * min * 5 * 46) / 60;
    const hours = Math.round(rawHours / 10) * 10;
    const rawWeeks = rawHours / 37.5;
    const weeks = Math.round(rawWeeks);
    let subResult;
    if (rawWeeks < 1) {
      subResult = 'Less than one working week, gone.';
    } else if (weeks === 1) {
      subResult = 'About one working week, gone.';
    } else if (weeks >= 46) {
      subResult = `Roughly ${(rawHours / 1725).toFixed(1)} working years, gone.`;
    } else {
      subResult = `Roughly ${weeks} working weeks, gone.`;
    }

    const rawCost = rawHours * rate;
    const cost = rawCost < 10000 ? Math.round(rawCost / 100) * 100 : Math.round(rawCost / 1000) * 1000;

    const artCols = art ? splitArticleParas(art.body) : { col1: [], col2: [] };
    return {
      isThinkingIndex: (st.tab === 'thinking') && !art,
      isThinkingArticle: (st.tab === 'thinking') && !!art,
      thChatStyle: `--th-chat-d:${this._thChatDelay}`,
      thinkingQuestions: this._thQ,
      thinkingCards: cards,
      toThinkingList: this._ttl || (this._ttl = () => this.scrollToId('articles')),
      backToThinking: this._btt || (this._btt = (e) => this.backToThinking(e)),
      artTopic: art ? art.topic : '',
      artTitle: art ? art.title : '',
      artReadTime: art ? `${art.readTime} · Interactive` : '',
      artCol1: artCols.col1,
      artCol2: artCols.col2,
      artParas: art ? art.body.map((p) => ({ p: p })) : [],
      artHowToUse: art ? art.howToUse : '',
      artIsGap: !!(art && art.kind === 'gap'),
      artIsSignals: !!(art && art.kind === 'signals'),
      artIsCalc: !!(art && art.kind === 'calc'),
      artIsLine: !!(art && art.kind === 'line'),
      artLimits: art ? art.limits : '',
      artTakeaway: art ? art.takeaway : '',
      nextArtTitle: nextArt ? nextArt.title : '',
      nextArtUrl: nextArt ? nextArt.url : '/our-thinking/',
      goNextArt: nextArt ? this._openArtFns[nextArt.slug] : (this._btt || (this._btt = (e) => this.backToThinking(e))),
      calcPeopleVal: peopleVal,
      calcPeopleUnit: people === 1 ? 'person spends' : 'people spend',
      calcPeopleW: `width:${Math.max(2, peopleVal.length) + 0.6}ch`,
      calcPeopleMinDisabled: people <= CALC_BOUNDS.calcPeople.min ? 'true' : 'false',
      calcPeopleMaxDisabled: people >= CALC_BOUNDS.calcPeople.max ? 'true' : 'false',
      calcPeopleDec: ch.calcPeople.dec,
      calcPeopleInc: ch.calcPeople.inc,
      onCalcPeopleInput: ch.calcPeople.input,
      onCalcPeopleBlur: ch.calcPeople.blur,
      onCalcPeopleKey: ch.calcPeople.key,
      calcMinVal: minVal,
      calcMinW: `width:${Math.max(2, minVal.length) + 0.6}ch`,
      calcMinMinDisabled: min <= CALC_BOUNDS.calcMin.min ? 'true' : 'false',
      calcMinMaxDisabled: min >= CALC_BOUNDS.calcMin.max ? 'true' : 'false',
      calcMinDec: ch.calcMin.dec,
      calcMinInc: ch.calcMin.inc,
      onCalcMinInput: ch.calcMin.input,
      onCalcMinBlur: ch.calcMin.blur,
      onCalcMinKey: ch.calcMin.key,
      calcHoursFmt: hours.toLocaleString('en-CA'),
      calcSubResult: subResult,
      calcShowCost: showCost,
      calcCostExpanded: showCost ? 'true' : 'false',
      calcCostToggleLabel: showCost ? 'Hide the cost' : 'Add an hourly cost',
      toggleCalcCost: ch.toggleCost,
      calcRateVal: rateVal,
      calcRateW: `width:${Math.max(2, rateVal.length) + 0.6}ch`,
      calcRateMinDisabled: rate <= CALC_BOUNDS.calcRate.min ? 'true' : 'false',
      calcRateMaxDisabled: rate >= CALC_BOUNDS.calcRate.max ? 'true' : 'false',
      calcRateDec: ch.calcRate.dec,
      calcRateInc: ch.calcRate.inc,
      onCalcRateInput: ch.calcRate.input,
      onCalcRateBlur: ch.calcRate.blur,
      onCalcRateKey: ch.calcRate.key,
      calcCostFmt: cost.toLocaleString('en-CA')
    };
  }
  plReducedMotion() {
    try {
      return !!(this._reduce || (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    } catch (e) { return !!this._reduce; }
  }
  plUpdate(patch, focusMode) {
    const cur = this.state || {};
    const curSpec = (PL_SCENARIOS[cur.plFix || 'asis'] && PL_SCENARIOS[cur.plFix || 'asis'][cur.plWeek || 'normal']) || PL_SCENARIOS.asis.normal;
    const nextFix = patch.plFix !== undefined ? patch.plFix : (cur.plFix || 'asis');
    const nextWeek = patch.plWeek !== undefined ? patch.plWeek : (cur.plWeek || 'normal');
    const nextSpec = (PL_SCENARIOS[nextFix] && PL_SCENARIOS[nextFix][nextWeek]) || PL_SCENARIOS.asis.normal;
    const oldCount = (PL_LINES[curSpec.line] || PL_LINES.today).steps.length;
    const newCount = (PL_LINES[nextSpec.line] || PL_LINES.today).steps.length;
    let oldRects = null;
    if (oldCount !== newCount && this._plRowEl && !this.plReducedMotion()) {
      oldRects = {};
      const nodes = this._plRowEl.querySelectorAll('.pl-node');
      for (let i = 0; i < nodes.length; i++) {
        const slot = nodes[i].getAttribute('data-slot');
        if (slot) oldRects[slot] = nodes[i].getBoundingClientRect();
      }
    }
    this.setState(patch);
    Promise.resolve().then(() => {
      if (oldRects && this._plRowEl && !this.plReducedMotion()) {
        const row = this._plRowEl;
        const nodes = row.querySelectorAll('.pl-node');
        const moving = [];
        for (let i = 0; i < nodes.length; i++) {
          const el = nodes[i];
          const slot = el.getAttribute('data-slot');
          const nr = el.getBoundingClientRect();
          let from = oldRects[slot] || null;
          let fade = false;
          if (!from && slot === 'merged' && oldRects.check && oldRects.approve) {
            from = {
              left: (oldRects.check.left + oldRects.approve.left) / 2,
              top: (oldRects.check.top + oldRects.approve.top) / 2
            };
          } else if (!from && (slot === 'check' || slot === 'approve') && oldRects.merged) {
            from = oldRects.merged;
            fade = true;
          }
          if (!from) continue;
          const dx = from.left - nr.left;
          const dy = from.top - nr.top;
          if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && !fade) continue;
          el.style.transition = 'none';
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
          if (fade) el.style.opacity = '0.35';
          moving.push(el);
        }
        if (moving.length) {
          void row.offsetWidth;
          for (let i = 0; i < moving.length; i++) {
            moving[i].style.transition = 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease';
            moving[i].style.transform = '';
            moving[i].style.opacity = '';
          }
          setTimeout(() => {
            for (let i = 0; i < moving.length; i++) {
              moving[i].style.transition = '';
            }
          }, 340);
        }
      }
      if (focusMode === 'action' && this._plActionsEl) {
        const btn = this._plActionsEl.querySelector('button');
        if (btn) btn.focus();
      } else if (focusMode === 'grid' && this._plGridEl) {
        const cell = this._plGridEl.querySelector('.pl-cell[aria-pressed="true"]') || this._plGridEl.querySelector('.pl-cell');
        if (cell) cell.focus();
      }
    });
  }
  prodLineVals() {
    const st = this.state || {};
    const step = st.plStep || 1;
    const fixKey = PL_SCENARIOS[st.plFix] ? st.plFix : 'asis';
    const weekKey = (PL_SCENARIOS[fixKey] && PL_SCENARIOS[fixKey][st.plWeek]) ? st.plWeek : 'normal';
    const source = st.plSource === 'grid' ? 'grid' : 'story';
    const gridOpen = !!st.plGridOpen;
    const spec = PL_SCENARIOS[fixKey][weekKey];
    const lineDef = PL_LINES[spec.line] || PL_LINES.today;
    const fixObj = PL_FIXES.find((f) => f.key === fixKey) || PL_FIXES[0];
    const weekObj = PL_WEEKS.find((w) => w.key === weekKey) || PL_WEEKS[0];

    if (!this._plH) {
      this._plH = {
        rowRef: (el) => { this._plRowEl = el; },
        actionsRef: (el) => { this._plActionsEl = el; },
        gridRef: (el) => { this._plGridEl = el; },
        addWork: () => {
          const curStep = (this.state && this.state.plStep) || 1;
          if (curStep === 1) this.plUpdate({ plStep: 2, plFix: 'asis', plWeek: 'busy', plSource: 'story' }, 'action');
          else this.plUpdate({ plStep: 3, plFix: 'asis', plWeek: 'surge', plSource: 'story' }, 'action');
        },
        morePeople: () => this.plUpdate({ plStep: 4, plFix: 'people', plWeek: 'surge', plSource: 'story' }, 'action'),
        addAi: () => this.plUpdate({ plStep: 4, plFix: 'ai', plWeek: 'surge', plSource: 'story' }, 'action'),
        redesign: () => this.plUpdate({ plStep: 4, plFix: 'redesign', plWeek: 'surge', plSource: 'story' }, 'action'),
        nowAddAi: () => this.plUpdate({ plStep: 4, plFix: 'redesign-ai', plWeek: 'surge', plSource: 'story' }, 'action'),
        tryAnother: () => this.plUpdate({ plStep: 3, plFix: 'asis', plWeek: 'surge', plSource: 'story', plGridOpen: false }, 'action'),
        openGrid: () => this.plUpdate({ plGridOpen: true }, 'grid'),
        startAgain: () => this.plUpdate({ plStep: 1, plFix: 'asis', plWeek: 'normal', plSource: 'story', plGridOpen: false }, 'action'),
        cells: {}
      };
      PL_FIXES.forEach((f) => {
        PL_WEEKS.forEach((w) => {
          const ck = `${f.key}__${w.key}`;
          this._plH.cells[ck] = () => this.plUpdate({ plFix: f.key, plWeek: w.key, plSource: 'grid', plGridOpen: true }, 'keep');
        });
      });
    }

    const stations = lineDef.steps.map((stepDef, i) => {
      const q = spec.queues[i] || 0;
      const isFocus = i === lineDef.focusIdx;
      const isBottleneckLit = !!stepDef.isApproval && q > 3;
      const isAiStep = !!stepDef.isAiStep;
      const isMerged = !!stepDef.isMerged;
      const tone = isBottleneckLit ? 'bottleneck' : (isAiStep ? 'ai' : (isMerged ? 'merged' : 'normal'));
      const rot = PL_TILTS[i] || 0;
      const showCount = isFocus ? Math.min(q, 12) : 0;
      const minis = [];
      for (let m = 0; m < showCount; m++) {
        minis.push({ style: `transform:rotate(${PL_MINI_TILTS[m % PL_MINI_TILTS.length]}deg)` });
      }
      const moreCount = isFocus && q > 12 ? q - 12 : 0;
      return {
        name: stepDef.name,
        slotKey: stepDef.slotKey,
        tone: tone,
        hasAiTab: !!stepDef.hasAiTab,
        tabText: q === 0 ? 'Clear' : `${q} waiting`,
        isFocus: isFocus ? '1' : '0',
        hasStack: showCount > 0 ? '1' : '0',
        minis: minis,
        hasMore: moreCount > 0,
        moreText: moreCount > 0 ? `+${moreCount}` : '',
        hasArrow: i < lineDef.steps.length - 1,
        noteStyle: `transform:rotate(${rot}deg)`
      };
    });

    const bars = [];
    for (let i = 1; i <= 13; i++) {
      const hi = i * 10;
      const lo = hi - 10;
      const fillCol = i <= 10 ? '#7FC3C8' : '#E98973';
      const emptyCol = 'rgba(236,232,225,0.22)';
      let bg;
      if (spec.load >= hi) bg = fillCol;
      else if (spec.load > lo) {
        const pct = Math.round(((spec.load - lo) / 10) * 100);
        bg = `linear-gradient(to right, ${fillCol} ${pct}%, ${emptyCol} ${pct}%)`;
      } else bg = emptyCol;
      bars.push({ idx: String(i), style: `background:${bg}` });
    }

    const caption = source === 'grid'
      ? `${weekObj.captionLabel}, ${fixObj.captionLabel}`
      : 'An invoice moves through your organisation';
    const secondText = (source === 'story' && step === 3) ? 'What do you do?' : (spec.second || '');
    const stationDesc = lineDef.steps.map((s, i) => {
      const q = spec.queues[i] || 0;
      const aiNote = s.hasAiTab ? ' (AI assists)' : '';
      return `${s.name}${aiNote}: ${q === 0 ? 'clear' : `${q} waiting`}`;
    }).join(', ');
    const carryStatus = spec.load > 100 ? 'above what people can carry' : 'within what people can carry';
    const srSummary = `${caption}. ${stationDesc}. Team load: ${spec.load}%, ${carryStatus}. Outcome: ${spec.outcome}.`;

    const grid = PL_FIXES.map((f) => ({
      key: f.key,
      label: f.label,
      cells: PL_WEEKS.map((w) => {
        const sc = PL_SCENARIOS[f.key][w.key];
        const ck = `${f.key}__${w.key}`;
        return {
          key: ck,
          outcome: sc.outcome,
          outcomeKey: sc.outcomeKey,
          selected: (f.key === fixKey && w.key === weekKey) ? 'true' : 'false',
          aria: `${f.label}, ${w.ariaLabel}: ${sc.outcome.toLowerCase()}`,
          pick: this._plH.cells[ck]
        };
      })
    }));

    return {
      plLineKey: spec.line,
      plStationCount: String(lineDef.steps.length),
      plStepStr: String(step),
      plCaption: caption,
      plRowRef: this._plH.rowRef,
      plActionsRef: this._plH.actionsRef,
      plGridRef: this._plH.gridRef,
      plStations: stations,
      plLoadPct: `${spec.load}%`,
      plLoadOver: spec.load > 100 ? '1' : '0',
      plBars: bars,
      plResult: spec.result,
      plHasSecond: !!secondText,
      plSecond: secondText,
      plSrSummary: srSummary,
      plShowAddWork: !gridOpen && (step === 1 || step === 2),
      plShowChoices: !gridOpen && step === 3,
      plShowNowAddAi: step === 4 && source === 'story' && fixKey === 'redesign' && weekKey === 'surge',
      plShowTryAnother: !gridOpen && step === 4,
      plShowSeeGrid: !gridOpen && step === 4,
      plGridOpen: gridOpen,
      plOnAddWork: this._plH.addWork,
      plOnMorePeople: this._plH.morePeople,
      plOnAddAi: this._plH.addAi,
      plOnRedesign: this._plH.redesign,
      plOnNowAddAi: this._plH.nowAddAi,
      plOnTryAnother: this._plH.tryAnother,
      plOnOpenGrid: this._plH.openGrid,
      plOnStartAgain: this._plH.startAgain,
      plWeeks: PL_WEEKS,
      plGrid: grid
    };
  }
  renderVals() {
    const st = this.state || {};
    const tab = st.tab || 'what';
    const dark = this.isDark();
    const tabStyle = (on) => `display:inline-flex; align-items:center; box-sizing:border-box; min-height:48px; padding:10px 0; border:none; background:none; font-family:inherit; font-size:17px; font-weight:${on ? 700 : 500}; color:${on ? (dark ? '#ECE8E1' : '#454545') : (dark ? '#BDB8B0' : '#5B6270')}; text-decoration:underline; text-decoration-color:${on ? (dark ? '#F2A884' : '#454545') : 'transparent'}; text-decoration-thickness:3px; text-underline-offset:9px; cursor:pointer; transition:color 0.3s, text-decoration-color 0.3s`;
    if (!this._go) this._go = {};
    TABS.forEach((t) => { if (!this._go[t.key]) this._go[t.key] = (e) => this.goRoute(t.key, e); });
    const sc = !!st.scrolled;
    const ctaStyle = (on) => `display:inline-flex; align-items:center; justify-content:center; box-sizing:border-box; text-decoration:none; min-height:44px; padding:10px 20px; border:none; border-radius:9999px; background:${on ? (dark ? '#EE9A78' : '#9E5139') : (dark ? '#EE9A78' : '#454545')}; color:${dark ? '#262626' : '#FBFBFA'}; font-family:inherit; font-size:16px; font-weight:600; cursor:pointer; transition:background 0.3s, color 0.3s, border-radius 0.45s cubic-bezier(0.2, 0.7, 0.2, 1)`;
    return Object.assign({}, this.howVals(), this.sgVals(), this.whatVals(), this.mxVals(), this.thinkingVals(), this.prodLineVals(), this.eventsVals(), this.contactVals(), this.listenVals('gap', 'gap'), this.listenVals('signals', 'sg'), this.listenVals('events', 'ev'), {
      rootRef: this._rref || (this._rref = (el) => { this._root = el; if (el) this.setupReveal(el); }),
      homeHeroSeen: this.isHeroSeen('what') ? '1' : '0',
      howHeroSeen: this.isHeroSeen('how') ? '1' : '0',
      thinkingHeroSeen: this.isHeroSeen('thinking') ? '1' : '0',
      eventsHeroSeen: this.isHeroSeen('events') ? '1' : '0',
      contactHeroSeen: this.isHeroSeen('contact') ? '1' : '0',
      heroNextHide: st.heroNextHide ? '1' : '0',
      heroNextAriaHidden: st.heroNextHide ? 'true' : 'false',
      heroNextTabIndex: st.heroNextHide ? '-1' : '0',
      heroNextBob: st.heroNextBob ? '1' : '0',
      toGoingOn: this._ngo || (this._ngo = () => this.scrollToId('going-on')),
      toWhoWeAre: this._nh1 || (this._nh1 = () => this.scrollToId('who-we-are')),
      toAssessment: this._nha || (this._nha = (e) => { if (e && e.preventDefault) e.preventDefault(); this.scrollToId('assessment'); }),
      toHowMap: this._nh2 || (this._nh2 = () => this.scrollToId('how-map')),
      heroToDialogue: this._nh3 || (this._nh3 = () => this.scrollToId('dialogue')),
      menuOpen: !!st.menuOpen,
      menuExpanded: st.menuOpen ? 'true' : 'false',
      menuAria: st.menuOpen ? 'Close menu' : 'Open menu',
      closeMenu: this._cm || (this._cm = () => { this.setState({ menuOpen: false }); requestAnimationFrame(() => this.fabScroll()); }),
      toggleMenu: this._tm || (this._tm = () => { this.setState({ menuOpen: !(this.state || {}).menuOpen, hideHead: false }); requestAnimationFrame(() => this.fabScroll()); }),
      themeIsDark: dark,
      themeIsLight: !dark,
      themePressed: dark ? 'true' : 'false',
      themeTitle: dark ? 'Switch to light theme' : 'Switch to dark theme',
      toggleTheme: this._tth || (this._tth = () => this.setTheme(this.isDark() ? 'light' : 'dark')),
      introOn: !!this.introMode() && !(this.state || {}).introDone,
      introModeAttr: this.introMode() || 'off',
      fabIntro: this.introIs() && !(this.state || {}).introDone ? 'on' : 'off',
      skipIntro: this._skI || (this._skI = () => { clearTimeout(this._introT); clearTimeout(this._t); this.setState({ introDone: true, closed: true }); if (this._board) this.boardStart(); }),
      mtabs: TABS.filter((t) => t.key !== 'contact').map((t) => ({ label: t.label, href: t.href, cur: tab === t.key ? 'page' : 'false', go: this._go[t.key], style: `display:block; box-sizing:border-box; text-decoration:none; padding:14px 4px; border:none; border-bottom:1px solid ${dark ? '#3F3F3F' : '#E3E6EA'}; background:none; text-align:left; font-family:inherit; font-size:24px; font-weight:${tab === t.key ? 650 : 500}; letter-spacing:-0.015em; color:${tab === t.key ? (dark ? '#F2A884' : '#1B2A44') : (dark ? '#ECE8E1' : '#454545')}; cursor:pointer` })),
      contactCur: tab === 'contact' ? 'page' : 'false',
      goHomeLogo: this._ghl || (this._ghl = (e) => this.goHomeLogo(e)),
      rootStyle: `background: ${dark ? '#262626' : (tab === 'contact' ? '#F2F3F5' : '#FBFBFA')}; color: ${dark ? '#ECE8E1' : '#454545'}; font-family: 'Inter Tight', system-ui, sans-serif; transition: background 0.35s, color 0.35s`,
      headScrolled: sc ? '1' : '0',
      headWrap: `position:sticky; top:0; z-index:50; padding:${sc ? '12px 2vw 0' : '0'}; transform:${st.hideHead ? 'translateY(-120%)' : 'none'}; transition:padding 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), transform 0.4s cubic-bezier(0.2, 0.7, 0.2, 1)`,
      headStyle: (() => { const nar = typeof window !== 'undefined' && window.innerWidth < 760; return `max-width:${sc ? '1240px' : '1320px'}; margin:0 auto; padding:${sc ? (nar ? '8px 18px' : '10px 22px 10px 30px') : '22px 5vw'}; border-radius:${sc ? '9999px' : '0px'}; box-sizing:border-box; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px 32px; background:${sc ? (dark ? 'rgba(38,38,38,0.88)' : 'rgba(255,255,255,0.92)') : 'transparent'}; -webkit-backdrop-filter:${sc ? 'blur(14px)' : 'none'}; backdrop-filter:${sc ? 'blur(14px)' : 'none'}; box-shadow:${sc ? (dark ? '0 18px 40px -22px rgba(0,0,0,0.65), 0 0 0 1px rgba(236,232,225,0.1)' : '0 18px 40px -24px rgba(27,42,68,0.14), 0 0 0 1px rgba(227,230,234,0.9)') : 'none'}; transition:max-width 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), padding 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), border-radius 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), background 0.45s, box-shadow 0.45s`; })(),
      logoStyle: `display:block; flex:none; width:${(typeof window !== 'undefined' && window.innerWidth < 760) ? (st.scrolled ? '34px' : '40px') : (st.scrolled ? 'clamp(36px, 3vw, 44px)' : 'clamp(42px, 3.6vw, 54px)')}; aspect-ratio:540 / 280; text-decoration:none; transform:translateZ(0); backface-visibility:hidden; transition:width 0.45s cubic-bezier(0.2, 0.7, 0.2, 1)`,
      tabs: TABS.map((t) => ({ id: 'tab-' + t.key, href: t.href, label: t.label, cur: tab === t.key ? 'page' : 'false', go: this._go[t.key], style: t.key === 'contact' ? ctaStyle(tab === t.key) : tabStyle(tab === t.key) })),
      isWhat: tab === 'what',
      isHow: tab === 'how',
      isThinking: tab === 'thinking',
      isEvents: tab === 'events',
      isContact: tab === 'contact',
      showMiniFooter: tab === 'thinking' || tab === 'events' || tab === 'contact',
      panelLabel: 'tab-' + tab,
      toWhat: this._go.what,
      toHow: this._go.how,
      toThinking: this._go.thinking,
      toContact: this._oc || (this._oc = (e) => this.openContactFromPage(e)),
      goNavContact: this._go.contact,
      toDialogue: this._tdl || (this._tdl = () => this.goEvents('dialogue')),
      toWorkshops: this._twk || (this._twk = () => this.goEvents('workshops'))
    });
  }
}

window.startSite(Component);
