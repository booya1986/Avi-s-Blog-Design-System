import type { Meta, StoryObj } from '@storybook/html';
import { iconTarget, iconUser, iconBarChart, iconCheck } from '../_helpers/icons';

const meta: Meta = {
  title: 'Components/PrdFrame',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-prd">
      <div class="ads-prd-content">
        <div class="ads-prd-items">
          <div class="ads-prd-item">
            <div class="ads-prd-item-icon">${iconTarget}</div>
            <div class="ads-prd-item-text">הגדרת בעיה ומטרות</div>
          </div>
          <div class="ads-prd-item">
            <div class="ads-prd-item-icon">${iconUser}</div>
            <div class="ads-prd-item-text">פרסונות משתמשים ותרחישי שימוש</div>
          </div>
          <div class="ads-prd-item">
            <div class="ads-prd-item-icon">${iconBarChart}</div>
            <div class="ads-prd-item-text">מדדי הצלחה ו-KPIs</div>
          </div>
          <div class="ads-prd-item">
            <div class="ads-prd-item-icon">${iconCheck}</div>
            <div class="ads-prd-item-text">קריטריוני קבלה</div>
          </div>
        </div>
        <div class="ads-prd-tip">
          <div class="ads-prd-tip-label">טיפ</div>
          <div class="ads-prd-tip-text">התחילו מהבעיה, לא מהפתרון. PRD טוב מתמקד ב-"למה" לפני ה-"מה".</div>
        </div>
      </div>
      <div class="ads-prd-frame">
        <div style="width:380px;height:300px;background:var(--ads-color-accent-bg-subtle);display:flex;align-items:center;justify-content:center;color:var(--ads-color-text-muted);font-size:0.85rem;">תצוגה מקדימה</div>
      </div>
    </div>
  `,
};

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-prd">
        <div class="ads-prd-content">
          <div class="ads-prd-items">
            <div class="ads-prd-item">
              <div class="ads-prd-item-icon">${iconTarget}</div>
              <div class="ads-prd-item-text">Problem definition and goals</div>
            </div>
            <div class="ads-prd-item">
              <div class="ads-prd-item-icon">${iconUser}</div>
              <div class="ads-prd-item-text">User personas and use cases</div>
            </div>
            <div class="ads-prd-item">
              <div class="ads-prd-item-icon">${iconBarChart}</div>
              <div class="ads-prd-item-text">Success metrics and KPIs</div>
            </div>
            <div class="ads-prd-item">
              <div class="ads-prd-item-icon">${iconCheck}</div>
              <div class="ads-prd-item-text">Acceptance criteria</div>
            </div>
          </div>
          <div class="ads-prd-tip">
            <div class="ads-prd-tip-label">Tip</div>
            <div class="ads-prd-tip-text">Start from the problem, not the solution. A good PRD focuses on "why" before "what".</div>
          </div>
        </div>
        <div class="ads-prd-frame">
          <div style="width:380px;height:300px;background:var(--ads-color-accent-bg-subtle);display:flex;align-items:center;justify-content:center;color:var(--ads-color-text-muted);font-size:0.85rem;">Preview</div>
        </div>
      </div>
    </div>
  `,
};
