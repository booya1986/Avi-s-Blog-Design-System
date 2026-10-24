import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Showcase/Visual Reference',
  parameters: {
    layout: 'fullscreen',
  },
};
export default meta;

export const FullPage: StoryObj = {
  render: () => `
    <div class="ads-grid-bg" style="background:#1b1b1b;min-height:100vh;padding:60px 40px;">
      <!-- Header -->
      <div style="text-align:center;margin-bottom:60px;">
        <div style="color:#22C55E;font-size:0.85rem;font-weight:500;letter-spacing:3px;text-transform:uppercase;text-shadow:0 0 8px rgba(34,197,94,0.6);margin-bottom:16px;">מערכת עיצוב</div>
        <h1>מערכת העיצוב של אבי</h1>
        <p style="margin-top:12px;">כל הרכיבים והטוקנים במקום אחד</p>
      </div>

      <!-- Cards -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">כרטיסים</h2>
        <div style="display:flex;gap:20px;max-width:1000px;">
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon"><svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg></div>
            <div class="ads-card-title">רכיב ראשון</div>
            <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
          </div>
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg></div>
            <div class="ads-card-title">רכיב שני</div>
            <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
          </div>
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/></svg></div>
            <div class="ads-card-title">רכיב שלישי</div>
            <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
          </div>
        </div>
      </div>

      <!-- Tags -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">תגיות</h2>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <div class="ads-tag"><span class="ads-tag-icon">🎨</span> עיצוב</div>
          <div class="ads-tag"><span class="ads-tag-icon">⚡</span> ביצועים</div>
          <div class="ads-tag"><span class="ads-tag-icon">🔧</span> כלים</div>
          <div class="ads-tag">React</div>
          <div class="ads-tag">TypeScript</div>
        </div>
      </div>

      <!-- Buttons -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">כפתורים</h2>
        <div style="display:flex;gap:16px;align-items:center;">
          <button class="ads-btn">בואו נתחיל ←</button>
          <button class="ads-btn" disabled>לא זמין</button>
          <button class="ads-btn-icon"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg></button>
          <button class="ads-btn-icon"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></button>
        </div>
      </div>

      <!-- Glass Panel -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">פאנל זכוכית</h2>
        <div class="ads-glass" style="max-width:400px;padding:24px;">
          <h3 style="color:#dcdad5;margin-bottom:8px;">פאנל שקוף</h3>
          <p style="color:#a09d96;font-size:0.9rem;">תוכן מעל רקע מטושטש.</p>
        </div>
      </div>

      <!-- Dots Nav -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">ניווט נקודות</h2>
        <div class="ads-dots">
          <button class="ads-dot active" aria-current="true"></button>
          <button class="ads-dot"></button>
          <button class="ads-dot"></button>
          <button class="ads-dot"></button>
          <button class="ads-dot"></button>
        </div>
      </div>

      <!-- Blockquote -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">ציטוט</h2>
        <div class="ads-blockquote" style="padding:40px;">
          <div class="ads-blockquote-text" style="font-size:1.5rem;">
            הדרך הטובה ביותר <mark>לחזות את העתיד</mark> היא ליצור אותו.
          </div>
          <a class="ads-blockquote-source" href="#">— אברהם לינקולן</a>
        </div>
      </div>

      <!-- Terminal -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">מסגרת טרמינל</h2>
        <div class="ads-terminal" style="max-width:520px;">
          <div class="ads-terminal-bar">
            <div class="ads-terminal-dots"><span></span><span></span><span></span></div>
            <span class="ads-terminal-title">~/projects</span>
          </div>
          <div class="ads-terminal-body">
            <span class="ads-terminal-prompt">$ </span>
            <span class="ads-terminal-cmd">npm run build</span>
            <div class="ads-terminal-output">✓ Build complete</div>
          </div>
        </div>
      </div>

      <!-- Browser Frame -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">מסגרת דפדפן</h2>
        <div class="ads-browser" style="max-width:520px;">
          <div class="ads-browser-bar">
            <div class="ads-browser-dots"><span></span><span></span><span></span></div>
            <div class="ads-browser-url">https://example.com</div>
          </div>
          <div class="ads-browser-content" style="padding:40px;text-align:center;">
            <h3 style="color:#dcdad5;">תצוגה מקדימה</h3>
          </div>
        </div>
      </div>
    </div>
  `,
};
