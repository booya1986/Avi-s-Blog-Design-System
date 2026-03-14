import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/Card',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-card" style="max-width:320px;">
      <div class="ads-card-icon">
        <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
      </div>
      <div class="ads-card-title">כותרת הכרטיס</div>
      <div class="ads-card-desc">תיאור קצר של הכרטיס עם מידע נוסף על התוכן.</div>
    </div>
  `,
};

export const WithoutIcon: StoryObj = {
  render: () => `
    <div class="ads-card" style="max-width:320px;">
      <div class="ads-card-title">כרטיס ללא אייקון</div>
      <div class="ads-card-desc">כרטיס פשוט עם כותרת ותיאור בלבד.</div>
    </div>
  `,
};

export const Grid: StoryObj = {
  render: () => `
    <div style="display:flex;gap:20px;">
      <div class="ads-card" style="flex:1;">
        <div class="ads-card-icon">
          <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg>
        </div>
        <div class="ads-card-title">רכיב ראשון</div>
        <div class="ads-card-desc">תיאור של הרכיב הראשון.</div>
      </div>
      <div class="ads-card" style="flex:1;">
        <div class="ads-card-icon">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
        </div>
        <div class="ads-card-title">רכיב שני</div>
        <div class="ads-card-desc">תיאור של הרכיב השני.</div>
      </div>
      <div class="ads-card" style="flex:1;">
        <div class="ads-card-icon">
          <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
        </div>
        <div class="ads-card-title">רכיב שלישי</div>
        <div class="ads-card-desc">תיאור של הרכיב השלישי.</div>
      </div>
    </div>
  `,
};

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-card" style="max-width:320px;">
        <div class="ads-card-icon">
          <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        </div>
        <div class="ads-card-title">Card Title</div>
        <div class="ads-card-desc">A brief description of the card with additional information about the content.</div>
      </div>
    </div>
  `,
};

export const GridEnglish: StoryObj = {
  name: 'Grid (English)',
  render: () => `
    <div dir="ltr" lang="en" style="display:flex;gap:20px;">
      <div class="ads-card" style="flex:1;">
        <div class="ads-card-icon">
          <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg>
        </div>
        <div class="ads-card-title">First Component</div>
        <div class="ads-card-desc">Description of the first component.</div>
      </div>
      <div class="ads-card" style="flex:1;">
        <div class="ads-card-icon">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
        </div>
        <div class="ads-card-title">Second Component</div>
        <div class="ads-card-desc">Description of the second component.</div>
      </div>
      <div class="ads-card" style="flex:1;">
        <div class="ads-card-icon">
          <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
        </div>
        <div class="ads-card-title">Third Component</div>
        <div class="ads-card-desc">Description of the third component.</div>
      </div>
    </div>
  `,
};