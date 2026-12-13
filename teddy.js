/* Hand-drawn SVG teddy bears.
   Usage: <div class="teddy" data-teddy data-hold="heart|sign|none" data-wave="true" data-sign="Text"></div>
   Add class "sad" for a sad face, "crying" for tears. */

const TEDDY_COLORS = {
  fur: "#c58e5f",
  dark: "#a8714a",
  light: "#f2d3ad",
  ink: "#3b2416",
  blush: "#ff8fab",
};

function teddySVG({ hold = "none", wave = false, sign = "Sorry" } = {}) {
  const c = TEDDY_COLORS;
  const heartPath = "M0 -6 C-6 -18 -30 -10 0 16 C30 -10 6 -18 0 -6Z";

  let prop = "";
  if (hold === "heart") {
    prop = `
      <g class="t-prop">
        <path transform="translate(100 168) scale(1.6)" d="${heartPath}" fill="#e3124f"/>
        <path transform="translate(100 168) scale(1.6)" d="M-14 -9 C-12 -13 -7 -13 -5 -10" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/>
      </g>`;
  } else if (hold === "sign") {
    prop = `
      <g class="t-prop">
        <rect x="34" y="140" width="132" height="52" rx="12" fill="#fff" stroke="#ff3d7f" stroke-width="4"/>
        <text x="100" y="174" text-anchor="middle" font-family="'Dancing Script', cursive" font-size="27" font-weight="700" fill="#e3124f">${sign}</text>
      </g>`;
  }

  const rightArm = wave
    ? `<g class="t-wave"><ellipse cx="160" cy="120" rx="15" ry="28" transform="rotate(35 160 120)" fill="${c.dark}"/></g>`
    : `<ellipse cx="138" cy="165" rx="15" ry="28" transform="rotate(35 138 165)" fill="${c.dark}"/>`;
  const arms = `<ellipse cx="62" cy="165" rx="15" ry="28" transform="rotate(-35 62 165)" fill="${c.dark}"/>${rightArm}`;
  // little paws gripping the sign's edges
  const signPaws = `
    <circle cx="36" cy="160" r="12" fill="${c.dark}"/>
    <circle cx="164" cy="160" r="12" fill="${c.dark}"/>`;

  return `
  <svg class="teddy-svg" viewBox="0 0 200 232" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- feet -->
    <ellipse cx="66" cy="214" rx="23" ry="15" fill="${c.dark}"/>
    <ellipse cx="134" cy="214" rx="23" ry="15" fill="${c.dark}"/>
    <ellipse cx="66" cy="216" rx="12" ry="8" fill="${c.light}"/>
    <ellipse cx="134" cy="216" rx="12" ry="8" fill="${c.light}"/>
    <!-- body -->
    <ellipse cx="100" cy="172" rx="54" ry="48" fill="${c.fur}"/>
    <ellipse cx="100" cy="182" rx="33" ry="30" fill="${c.light}"/>
    ${hold === "sign" ? arms + prop + signPaws : prop + arms}
    <!-- head -->
    <g class="t-head">
      <circle cx="50" cy="50" r="25" fill="${c.fur}"/>
      <circle cx="150" cy="50" r="25" fill="${c.fur}"/>
      <circle cx="50" cy="50" r="13" fill="${c.light}"/>
      <circle cx="150" cy="50" r="13" fill="${c.light}"/>
      <ellipse cx="100" cy="92" rx="62" ry="55" fill="${c.fur}"/>
      <ellipse cx="64" cy="106" rx="10" ry="6" fill="${c.blush}" opacity=".6"/>
      <ellipse cx="136" cy="106" rx="10" ry="6" fill="${c.blush}" opacity=".6"/>
      <ellipse cx="100" cy="113" rx="28" ry="21" fill="${c.light}"/>
      <ellipse cx="100" cy="103" rx="9" ry="6.5" fill="${c.ink}"/>
      <g class="t-eyes">
        <circle cx="76" cy="86" r="7" fill="${c.ink}"/>
        <circle cx="124" cy="86" r="7" fill="${c.ink}"/>
        <circle cx="78.5" cy="83.5" r="2.3" fill="#fff"/>
        <circle cx="126.5" cy="83.5" r="2.3" fill="#fff"/>
      </g>
      <g stroke="${c.ink}" stroke-width="3" stroke-linecap="round" fill="none">
        <path class="t-happy" d="M88 114 Q94 123 100 115 Q106 123 112 114"/>
        <path class="t-sad" d="M89 123 Q100 113 111 123"/>
        <path class="t-sad" d="M64 75 L84 68"/>
        <path class="t-sad" d="M116 68 L136 75"/>
      </g>
      <path class="t-tear" d="M74 96 q-6 10 0 13 q6 -3 0 -13z" fill="#8fd3ff"/>
      <path class="t-tear t-tear-2" d="M126 96 q-6 10 0 13 q6 -3 0 -13z" fill="#8fd3ff"/>
    </g>
  </svg>`;
}

document.querySelectorAll("[data-teddy]").forEach((el) => {
  el.innerHTML = teddySVG({
    hold: el.dataset.hold,
    wave: el.dataset.wave === "true",
    sign: el.dataset.sign,
  });
});
