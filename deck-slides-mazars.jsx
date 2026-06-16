// DECK SLIDES — MAZARS overrides
// Loads LAST. Add net-new slides or override shared ones here.
{
const CLAY = '#D97757', OAT = '#F0EEE6', DARK = '#141413', BONE = '#FAF9F5', GRAY = '#73726C';
const SERIF = "'Anthropic Serif', Georgia, serif";
const H2 = { fontFamily: SERIF, fontSize: 32, fontWeight: 400, marginBottom: 24 };
const KICKER = { fontSize: 12, fontWeight: 600, color: CLAY, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 };
const SUB = { fontSize: 14, color: GRAY, marginBottom: 32, lineHeight: 1.5 };

// Shared Slide_Demo1 hardcodes "Fix the failing test" — Demo 1 here is an
// explore-the-codebase open, so override with the title from DECK_PROFILE.
// Beats still come from DECK_PROFILE.demo1.
function Slide_Demo1() {
  const d = (window.DECK_PROFILE || {}).demo1 || {};
  return <DemoSlide n={1} title={d.title || 'I just inherited this — orient me'} beats={d.beats || []} />;
}
window.Slide_Demo1 = Slide_Demo1;

// Other override slides go here. Export each: window.Slide_X = Slide_X;
}
