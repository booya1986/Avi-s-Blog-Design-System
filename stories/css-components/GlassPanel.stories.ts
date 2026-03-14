import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/GlassPanel',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-grid-bg" style="padding:40px;min-height:200px;background:#1b1b1b;">
      <div class="ads-glass" style="max-width:400px;padding:24px;">
        <h3 style="color:#dcdad5;margin-bottom:8px;">פאנל זכוכית</h3>
        <p style="color:#a09d96;font-size:0.9rem;">תוכן מוצג מעל רקע מטושטש עם אפקט זכוכית.</p>
      </div>
    </div>
  `,
};

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-grid-bg" style="padding:40px;background:#1b1b1b;border-radius:12px;">
        <div class="ads-glass" style="max-width:400px;padding:24px;">
          <h3 style="color:#dcdad5;margin-bottom:8px;">Glass Panel</h3>
          <p style="color:#a09d96;font-size:0.9rem;">Content displayed over a blurred background with glassmorphism effect.</p>
        </div>
      </div>
    </div>
  `,
};
