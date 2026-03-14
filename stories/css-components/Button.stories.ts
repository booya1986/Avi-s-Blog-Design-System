import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/Button',
};
export default meta;

export const CTA: StoryObj = {
  render: () => `
    <div style="display:flex;gap:16px;align-items:center;">
      <button class="ads-btn">בואו נתחיל ←</button>
      <button class="ads-btn" disabled>לא זמין</button>
    </div>
  `,
};

export const IconButton: StoryObj = {
  render: () => `
    <div style="display:flex;gap:16px;align-items:center;">
      <button class="ads-btn-icon">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <button class="ads-btn-icon">
        <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
      <button class="ads-btn-icon" disabled>
        <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>
  `,
};

export const CtaEnglish: StoryObj = {
  name: 'CTA (English)',
  render: () => `
    <div dir="ltr" lang="en" style="display:flex;gap:16px;align-items:center;">
      <button class="ads-btn">Get Started →</button>
      <button class="ads-btn" disabled>Unavailable</button>
    </div>
  `,
};