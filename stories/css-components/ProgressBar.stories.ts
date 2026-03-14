import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/ProgressBar',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div style="position:relative;width:100%;height:60px;">
      <div class="ads-progress" style="width:60%;position:absolute;"></div>
    </div>
  `,
};

export const States: StoryObj = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:24px;">
      <div>
        <div style="color:#a09d96;font-size:0.75rem;margin-bottom:8px;">0%</div>
        <div style="position:relative;height:3px;background:rgba(255,255,255,0.05);border-radius:2px;">
          <div class="ads-progress" style="width:0%;position:absolute;"></div>
        </div>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;margin-bottom:8px;">33%</div>
        <div style="position:relative;height:3px;background:rgba(255,255,255,0.05);border-radius:2px;">
          <div class="ads-progress" style="width:33%;position:absolute;"></div>
        </div>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;margin-bottom:8px;">66%</div>
        <div style="position:relative;height:3px;background:rgba(255,255,255,0.05);border-radius:2px;">
          <div class="ads-progress" style="width:66%;position:absolute;"></div>
        </div>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;margin-bottom:8px;">100%</div>
        <div style="position:relative;height:3px;background:rgba(255,255,255,0.05);border-radius:2px;">
          <div class="ads-progress" style="width:100%;position:absolute;"></div>
        </div>
      </div>
    </div>
  `,
};

export const StatesEnglish: StoryObj = {
  name: 'States (English)',
  render: () => `
    <div dir="ltr" lang="en" style="display:flex;flex-direction:column;gap:40px;">
      <div>
        <div style="margin-bottom:8px;font-size:0.85rem;color:#a09d96;">Empty — 0%</div>
        <div style="position:relative;height:3px;background:rgba(34,197,94,0.1);border-radius:9999px;">
          <div class="ads-progress" style="position:relative;width:0%;"></div>
        </div>
      </div>
      <div>
        <div style="margin-bottom:8px;font-size:0.85rem;color:#a09d96;">Halfway — 50%</div>
        <div style="position:relative;height:3px;background:rgba(34,197,94,0.1);border-radius:9999px;">
          <div class="ads-progress" style="position:relative;width:50%;"></div>
        </div>
      </div>
      <div>
        <div style="margin-bottom:8px;font-size:0.85rem;color:#a09d96;">Complete — 100%</div>
        <div style="position:relative;height:3px;background:rgba(34,197,94,0.1);border-radius:9999px;">
          <div class="ads-progress" style="position:relative;width:100%;"></div>
        </div>
      </div>
    </div>
  `,
};
