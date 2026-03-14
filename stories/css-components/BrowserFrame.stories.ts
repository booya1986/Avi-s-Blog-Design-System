import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/BrowserFrame',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-browser" style="max-width:520px;">
      <div class="ads-browser-bar">
        <div class="ads-browser-dots">
          <span></span><span></span><span></span>
        </div>
        <div class="ads-browser-url">https://avi-design-system.vercel.app</div>
      </div>
      <div class="ads-browser-content" style="padding:40px;text-align:center;">
        <h2 style="color:#dcdad5;margin-bottom:8px;">מערכת עיצוב של אבי</h2>
        <p style="color:#a09d96;font-size:0.9rem;">תצוגה מקדימה של תוכן בתוך מסגרת דפדפן</p>
      </div>
    </div>
  `,
};

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-browser" style="max-width:520px;">
        <div class="ads-browser-bar">
          <div class="ads-browser-dots"><span></span><span></span><span></span></div>
          <div class="ads-browser-url">https://example.com</div>
        </div>
        <div class="ads-browser-content" style="padding:40px;text-align:center;">
          <h3 style="color:#dcdad5;">Preview</h3>
        </div>
      </div>
    </div>
  `,
};
