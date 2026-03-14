import type { Meta, StoryObj } from '@storybook/html';
import { iconUser, iconMail, iconGlobe } from '../_helpers/icons';

const meta: Meta = {
  title: 'Components/ContactCard',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-contact-grid">
      <div class="ads-contact-card">
        <div class="ads-contact-icon">${iconUser}</div>
        <div class="ads-contact-name">אבי לוי</div>
        <div class="ads-contact-handle">@avilevi</div>
        <div class="ads-contact-desc">מפתח ומעצב מערכות דיגיטליות</div>
      </div>
      <div class="ads-contact-card">
        <div class="ads-contact-icon">${iconMail}</div>
        <div class="ads-contact-name">צור קשר</div>
        <div class="ads-contact-handle">hello@avilevi.dev</div>
        <div class="ads-contact-desc">נשמח לשמוע ממך</div>
      </div>
      <div class="ads-contact-card">
        <div class="ads-contact-icon">${iconGlobe}</div>
        <div class="ads-contact-name">אתר אישי</div>
        <div class="ads-contact-handle">avilevi.dev</div>
        <div class="ads-contact-desc">פורטפוליו ופרויקטים</div>
      </div>
    </div>
  `,
};

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-contact-grid">
        <div class="ads-contact-card">
          <div class="ads-contact-icon">${iconUser}</div>
          <div class="ads-contact-name">Avi Levi</div>
          <div class="ads-contact-handle">@avilevi</div>
          <div class="ads-contact-desc">Digital systems developer and designer</div>
        </div>
        <div class="ads-contact-card">
          <div class="ads-contact-icon">${iconMail}</div>
          <div class="ads-contact-name">Contact</div>
          <div class="ads-contact-handle">hello@avilevi.dev</div>
          <div class="ads-contact-desc">We'd love to hear from you</div>
        </div>
        <div class="ads-contact-card">
          <div class="ads-contact-icon">${iconGlobe}</div>
          <div class="ads-contact-name">Website</div>
          <div class="ads-contact-handle">avilevi.dev</div>
          <div class="ads-contact-desc">Portfolio and projects</div>
        </div>
      </div>
    </div>
  `,
};
