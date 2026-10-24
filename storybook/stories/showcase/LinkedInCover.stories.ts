import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Showcase/LinkedIn Cover',
  parameters: {
    layout: 'fullscreen',
  },
};
export default meta;

export const TerminalIdentity: StoryObj = {
  render: () => `
    <style>
      .ads-linkedin-cover {
        width: 1584px;
        height: 396px;
        background: var(--ads-color-bg-primary);
        position: relative;
        overflow: hidden;
        margin: 40px auto;
      }

      /* Grid background */
      .ads-linkedin-cover .ads-linkedin-grid {
        position: absolute;
        inset: -44px;
        background-image:
          linear-gradient(rgba(34, 197, 94, 0.13) 2px, transparent 2px),
          linear-gradient(90deg, rgba(34, 197, 94, 0.13) 2px, transparent 2px);
        background-size: 44px 44px;
        animation: adsLinkedinGridDrift 12s linear infinite;
      }
      @keyframes adsLinkedinGridDrift {
        from { background-position: 0 0; }
        to { background-position: 44px 44px; }
      }

      /* Accent line */
      .ads-linkedin-cover .ads-linkedin-accent-line {
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 4px;
        background: linear-gradient(90deg,
          transparent 5%, rgba(34,197,94,0.4) 20%,
          var(--ads-color-accent) 40%, var(--ads-color-accent-light) 50%,
          var(--ads-color-accent) 60%, rgba(34,197,94,0.4) 80%,
          transparent 95%);
        z-index: 10;
      }

      /* Glow orbs */
      .ads-linkedin-cover .ads-linkedin-orb {
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
        filter: blur(50px);
      }
      .ads-linkedin-orb--1 {
        width: 350px; height: 350px;
        background: rgba(34,197,94,0.06);
        top: -120px; right: 150px;
        animation: adsLinkedinOrbPulse 5s ease-in-out infinite alternate;
      }
      .ads-linkedin-orb--2 {
        width: 250px; height: 250px;
        background: rgba(34,197,94,0.04);
        bottom: -100px; left: 400px;
        animation: adsLinkedinOrbPulse 7s ease-in-out infinite alternate-reverse;
      }
      .ads-linkedin-orb--3 {
        width: 180px; height: 180px;
        background: rgba(34,197,94,0.05);
        top: 50px; left: 100px;
        animation: adsLinkedinOrbPulse 6s ease-in-out infinite alternate;
      }
      @keyframes adsLinkedinOrbPulse {
        from { opacity: 0.6; transform: scale(1); }
        to { opacity: 1; transform: scale(1.15); }
      }

      /* Decorative code */
      .ads-linkedin-cover .ads-linkedin-deco-code {
        position: absolute;
        top: 55px; left: 50px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 12px; line-height: 2;
        color: rgba(34,197,94,0.1);
        direction: ltr; text-align: left;
        white-space: pre;
        pointer-events: none; user-select: none;
      }

      /* Terminal window */
      .ads-linkedin-cover .ads-linkedin-terminal {
        position: absolute;
        top: 50%; left: 640px;
        transform: translateY(-50%);
        width: 720px;
        background: rgba(13, 17, 23, 0.93);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 2.5px solid rgba(34, 197, 94, 0.35);
        border-radius: var(--ads-radius-lg);
        box-shadow: 0 0 40px rgba(34,197,94,0.08), 0 8px 32px rgba(0,0,0,0.5);
        z-index: 5;
        overflow: hidden;
      }

      .ads-linkedin-terminal__header {
        display: flex; align-items: center;
        padding: 10px 16px;
        background: rgba(34,197,94,0.07);
        border-bottom: 2px solid rgba(34,197,94,0.12);
      }
      .ads-linkedin-terminal__dots {
        display: flex; gap: 7px; direction: ltr;
      }
      .ads-linkedin-terminal__dot {
        width: 13px; height: 13px; border-radius: 50%;
      }
      .ads-linkedin-terminal__dot--red { background: #ff5f57; }
      .ads-linkedin-terminal__dot--yellow { background: #febc2e; }
      .ads-linkedin-terminal__dot--green { background: #28c840; }
      .ads-linkedin-terminal__title {
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px; color: rgba(34,197,94,0.35);
        margin-left: 12px; direction: ltr;
      }

      .ads-linkedin-terminal__body {
        padding: 18px 24px 14px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 16px; line-height: 1.8;
        direction: ltr; text-align: left;
        -webkit-font-smoothing: antialiased;
      }
      .ads-linkedin-terminal__line { white-space: nowrap; }
      .ads-linkedin-terminal__prompt {
        color: var(--ads-color-accent);
        text-shadow: 0 0 8px rgba(34,197,94,0.5);
        font-weight: 700;
      }
      .ads-linkedin-terminal__cmd { color: var(--ads-color-text-code); font-weight: 500; }
      .ads-linkedin-terminal__flag { color: var(--ads-color-text-muted); }
      .ads-linkedin-terminal__output {
        color: var(--ads-color-text-body);
        padding-left: 20px; display: block;
      }
      .ads-linkedin-terminal__hl {
        color: var(--ads-color-accent-light); font-weight: 500;
      }
      .ads-linkedin-terminal__sep {
        color: rgba(34,197,94,0.3); margin: 0 4px;
      }
      .ads-linkedin-terminal__cursor {
        display: inline-block; width: 9px; height: 18px;
        background: var(--ads-color-accent);
        vertical-align: text-bottom; margin-left: 2px;
        animation: adsLinkedinCursorBlink 1.1s step-end infinite;
      }
      @keyframes adsLinkedinCursorBlink {
        0%, 100% { opacity: 1; } 50% { opacity: 0; }
      }

      /* Floating particles */
      .ads-linkedin-cover .ads-linkedin-particle {
        position: absolute;
        background: var(--ads-color-accent);
        border-radius: 50%;
        pointer-events: none; opacity: 0;
        animation: adsLinkedinParticleDrift linear infinite;
      }
      @keyframes adsLinkedinParticleDrift {
        0%   { opacity: 0; transform: translateY(0) translateX(0); }
        15%  { opacity: 0.4; }
        85%  { opacity: 0.4; }
        100% { opacity: 0; transform: translateY(-180px) translateX(40px); }
      }

      /* Info label */
      .ads-linkedin-info {
        text-align: center;
        margin: 20px auto;
        font-size: 13px;
        color: var(--ads-color-text-muted);
        direction: ltr;
      }
      .ads-linkedin-info strong {
        color: var(--ads-color-accent);
      }

      @media (prefers-reduced-motion: reduce) {
        .ads-linkedin-grid,
        .ads-linkedin-orb,
        .ads-linkedin-particle,
        .ads-linkedin-terminal__cursor {
          animation: none !important;
        }
        .ads-linkedin-particle { opacity: 0.25; }
        .ads-linkedin-terminal__cursor { opacity: 1; }
      }
    </style>

    <div class="ads-linkedin-info">
      <strong>LinkedIn Cover</strong> — 1584 × 396 px · Terminal Identity
    </div>

    <div class="ads-linkedin-cover">
      <!-- Background layers -->
      <div class="ads-linkedin-grid"></div>
      <div class="ads-linkedin-orb ads-linkedin-orb--1"></div>
      <div class="ads-linkedin-orb ads-linkedin-orb--2"></div>
      <div class="ads-linkedin-orb ads-linkedin-orb--3"></div>
      <div class="ads-linkedin-accent-line"></div>

      <!-- Decorative code (left side) -->
      <div class="ads-linkedin-deco-code">import { createSystem } from '@avilevi/ds';

const system = createSystem({
  theme: 'dark',
  accent: '#22C55E',
  rtl: true,
  glass: true,
});

export default system;</div>

      <!-- Terminal Window -->
      <div class="ads-linkedin-terminal">
        <div class="ads-linkedin-terminal__header">
          <div class="ads-linkedin-terminal__dots">
            <span class="ads-linkedin-terminal__dot ads-linkedin-terminal__dot--red"></span>
            <span class="ads-linkedin-terminal__dot ads-linkedin-terminal__dot--yellow"></span>
            <span class="ads-linkedin-terminal__dot ads-linkedin-terminal__dot--green"></span>
          </div>
          <span class="ads-linkedin-terminal__title">~/portfolio</span>
        </div>
        <div class="ads-linkedin-terminal__body">
          <div class="ads-linkedin-terminal__line">
            <span class="ads-linkedin-terminal__prompt">$</span> <span class="ads-linkedin-terminal__cmd">whoami</span>
          </div>
          <span class="ads-linkedin-terminal__output"><span class="ads-linkedin-terminal__hl">Avi Levi</span><span class="ads-linkedin-terminal__sep"> · </span>אבי לוי</span>
          <div class="ads-linkedin-terminal__line">
            <span class="ads-linkedin-terminal__prompt">$</span> <span class="ads-linkedin-terminal__cmd">cat</span> <span class="ads-linkedin-terminal__flag">role.txt</span>
          </div>
          <span class="ads-linkedin-terminal__output">Learning & Development Team Leader</span>
          <div class="ads-linkedin-terminal__line">
            <span class="ads-linkedin-terminal__prompt">$</span> <span class="ads-linkedin-terminal__cmd">echo</span> <span class="ads-linkedin-terminal__flag">$FOCUS</span>
          </div>
          <span class="ads-linkedin-terminal__output">Learning that Drives Business<span class="ads-linkedin-terminal__sep"> · </span>Data-Driven L&D<span class="ads-linkedin-terminal__sep"> · </span>AI Innovation<span class="ads-linkedin-terminal__sep"> · </span>Learning Systems & EdTech</span>
          <div class="ads-linkedin-terminal__line">
            <span class="ads-linkedin-terminal__prompt">$</span> <span class="ads-linkedin-terminal__cmd">open</span> <span class="ads-linkedin-terminal__flag">avilevi.co.il</span>
          </div>
          <span class="ads-linkedin-terminal__output"><span class="ads-linkedin-terminal__hl">▸ https://avilevi.co.il</span></span>
          <div class="ads-linkedin-terminal__line">
            <span class="ads-linkedin-terminal__prompt">$</span> <span class="ads-linkedin-terminal__cursor"></span>
          </div>
        </div>
      </div>

      <!-- Floating particles -->
      <div class="ads-linkedin-particle" style="width:3px;height:3px;top:320px;left:200px;animation-duration:9s;animation-delay:0s;"></div>
      <div class="ads-linkedin-particle" style="width:2px;height:2px;top:350px;left:680px;animation-duration:11s;animation-delay:2s;"></div>
      <div class="ads-linkedin-particle" style="width:4px;height:4px;top:370px;left:1100px;animation-duration:8s;animation-delay:1s;"></div>
      <div class="ads-linkedin-particle" style="width:2px;height:2px;top:340px;left:1350px;animation-duration:13s;animation-delay:4s;"></div>
      <div class="ads-linkedin-particle" style="width:3px;height:3px;top:360px;left:450px;animation-duration:10s;animation-delay:3s;"></div>
      <div class="ads-linkedin-particle" style="width:2px;height:2px;top:300px;left:900px;animation-duration:12s;animation-delay:5s;"></div>
    </div>
  `,
};
