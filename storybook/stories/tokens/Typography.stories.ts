import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Tokens/Typography',
};
export default meta;

export const Scale: StoryObj = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:24px;max-width:800px;">
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">h1 — clamp(2rem, 4vw, 3rem) / 700</div>
        <h1>מערכת עיצוב של אבי</h1>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">h2 — clamp(1.5rem, 3.5vw, 2.4rem) / 600</div>
        <h2>כותרת משנית</h2>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">h3 — clamp(1.1rem, 2.2vw, 1.5rem) / 500</div>
        <h3>כותרת שלישית</h3>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">body — clamp(1rem, 2vw, 1.25rem) / 300</div>
        <p>טקסט גוף רגיל עם משקל קל ושורה גבוהה לקריאות נוחה.</p>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">.ads-text-muted</div>
        <p class="ads-text-muted">טקסט משני בצבע עמום יותר.</p>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">.ads-text-accent</div>
        <p class="ads-text-accent">טקסט מודגש בירוק עם זוהר.</p>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">משקלים</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <span style="font-weight:300;">300 Light — קל</span>
          <span style="font-weight:400;">400 Regular — רגיל</span>
          <span style="font-weight:500;">500 Medium — בינוני</span>
          <span style="font-weight:600;">600 Semibold — חצי מודגש</span>
          <span style="font-weight:700;">700 Bold — מודגש</span>
          <span style="font-weight:800;">800 Extra Bold — מודגש במיוחד</span>
        </div>
      </div>
    </div>
  `,
};
