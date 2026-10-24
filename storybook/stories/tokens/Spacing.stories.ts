import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Tokens/Spacing',
};
export default meta;

const spacer = (name: string, cssVar: string, value: string) => {
  const px = parseInt(value);
  return `<div style="display:flex;align-items:center;gap:16px;margin-bottom:8px;">
    <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;width:140px;">${cssVar}</div>
    <div style="width:${px}px;height:24px;background:rgba(34,197,94,0.3);border-radius:4px;border:1px solid rgba(34,197,94,0.5);"></div>
    <div style="color:#a09d96;font-size:0.75rem;">${value}</div>
  </div>`;
};

export const Scale: StoryObj = {
  render: () => `
    <div style="max-width:600px;">
      <h2 style="color:#dcdad5;margin-bottom:24px;">סולם מרווחים</h2>
      <div style="color:#a09d96;font-size:0.8rem;margin-bottom:16px;">יחידת בסיס: 4px | רשת ראשית: 8px</div>
      ${spacer('space-1', '--ads-space-1', '4px')}
      ${spacer('space-2', '--ads-space-2', '8px')}
      ${spacer('space-3', '--ads-space-3', '12px')}
      ${spacer('space-4', '--ads-space-4', '16px')}
      ${spacer('space-5', '--ads-space-5', '20px')}
      ${spacer('space-6', '--ads-space-6', '24px')}
      ${spacer('space-8', '--ads-space-8', '32px')}
      ${spacer('space-10', '--ads-space-10', '40px')}
      ${spacer('space-15', '--ads-space-15', '60px')}
      ${spacer('space-20', '--ads-space-20', '80px')}
    </div>
  `,
};
