import type { Meta, StoryObj } from '@storybook/html';
import { iconTarget, iconCheck } from '../_helpers/icons';

const meta: Meta = {
  title: 'Components/Checklist',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-checklist">
      <div class="ads-checklist-icon">${iconTarget}</div>
      <div class="ads-checklist-items">
        <div class="ads-checklist-item">
          <div class="ads-checklist-check">${iconCheck}</div>
          <div class="ads-checklist-text">
            <div class="ads-checklist-label">הגדרת יעדים</div>
            <div class="ads-checklist-desc">קביעת מטרות ברורות ומדידות לפרויקט</div>
          </div>
        </div>
        <div class="ads-checklist-item">
          <div class="ads-checklist-check">${iconCheck}</div>
          <div class="ads-checklist-text">
            <div class="ads-checklist-label">תכנון ארכיטקטורה</div>
            <div class="ads-checklist-desc">בניית מבנה תקין ומדרגי למערכת</div>
          </div>
        </div>
        <div class="ads-checklist-item">
          <div class="ads-checklist-check">${iconCheck}</div>
          <div class="ads-checklist-text">
            <div class="ads-checklist-label">בדיקות איכות</div>
            <div class="ads-checklist-desc">הפעלת בדיקות אוטומטיות לכל רכיב</div>
          </div>
        </div>
      </div>
    </div>
  `,
};

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-checklist">
        <div class="ads-checklist-icon">${iconTarget}</div>
        <div class="ads-checklist-items">
          <div class="ads-checklist-item">
            <div class="ads-checklist-check">${iconCheck}</div>
            <div class="ads-checklist-text">
              <div class="ads-checklist-label">Define Goals</div>
              <div class="ads-checklist-desc">Set clear and measurable project objectives</div>
            </div>
          </div>
          <div class="ads-checklist-item">
            <div class="ads-checklist-check">${iconCheck}</div>
            <div class="ads-checklist-text">
              <div class="ads-checklist-label">Plan Architecture</div>
              <div class="ads-checklist-desc">Build a scalable and maintainable system structure</div>
            </div>
          </div>
          <div class="ads-checklist-item">
            <div class="ads-checklist-check">${iconCheck}</div>
            <div class="ads-checklist-text">
              <div class="ads-checklist-label">Quality Assurance</div>
              <div class="ads-checklist-desc">Run automated tests for every component</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
};
