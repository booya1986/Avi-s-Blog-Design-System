import type { Meta, StoryObj } from '@storybook/html';
import { iconPalette, iconCode, iconRobot } from '../_helpers/icons';

const meta: Meta = {
  title: 'Components/AboutLayout',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-about">
      <div style="width:280px;height:350px;border-radius:14px;background:var(--ads-color-accent-bg-medium);display:flex;align-items:center;justify-content:center;">
        <svg viewBox="0 0 24 24" style="width:80px;height:80px;stroke:var(--ads-color-accent);fill:none;stroke-width:1;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </div>
      <div class="ads-about-info">
        <h1 style="color:var(--ads-color-text-heading);">אבי לוי</h1>
        <div class="ads-about-role">מפתח ומעצב מערכות דיגיטליות</div>
        <div class="ads-about-bio">מתמחה בבניית מערכות למידה, מצגות אינטראקטיביות ומערכות עיצוב. משלב טכנולוגיה עם חוויית משתמש מעולה.</div>
        <div class="ads-about-tags">
          <div class="ads-tag"><span class="ads-tag-icon">${iconPalette}</span> עיצוב</div>
          <div class="ads-tag"><span class="ads-tag-icon">${iconCode}</span> פיתוח</div>
          <div class="ads-tag"><span class="ads-tag-icon">${iconRobot}</span> AI</div>
        </div>
      </div>
    </div>
  `,
};

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-about">
        <div style="width:280px;height:350px;border-radius:14px;background:var(--ads-color-accent-bg-medium);display:flex;align-items:center;justify-content:center;">
          <svg viewBox="0 0 24 24" style="width:80px;height:80px;stroke:var(--ads-color-accent);fill:none;stroke-width:1;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
        <div class="ads-about-info">
          <h1 style="color:var(--ads-color-text-heading);">Avi Levi</h1>
          <div class="ads-about-role">Digital Systems Developer & Designer</div>
          <div class="ads-about-bio">Specializing in learning systems, interactive presentations, and design systems. Combining technology with exceptional user experience.</div>
          <div class="ads-about-tags">
            <div class="ads-tag"><span class="ads-tag-icon">${iconPalette}</span> Design</div>
            <div class="ads-tag"><span class="ads-tag-icon">${iconCode}</span> Development</div>
            <div class="ads-tag"><span class="ads-tag-icon">${iconRobot}</span> AI</div>
          </div>
        </div>
      </div>
    </div>
  `,
};
