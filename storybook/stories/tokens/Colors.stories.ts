import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Tokens/Colors',
};
export default meta;

const swatch = (name: string, cssVar: string, value: string) =>
  `<div style="display:flex;align-items:center;gap:16px;margin-bottom:12px;">
    <div style="width:48px;height:48px;border-radius:10px;background:${value};border:1px solid rgba(255,255,255,0.1);"></div>
    <div>
      <div style="color:#dcdad5;font-weight:600;font-size:0.9rem;">${name}</div>
      <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;">${cssVar}</div>
      <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;">${value}</div>
    </div>
  </div>`;

export const AllColors: StoryObj = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:32px;max-width:600px;">
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">רקע</h2>
        ${swatch('רקע ראשי', '--ads-color-bg-primary', '#1b1b1b')}
        ${swatch('רקע טרמינל', '--ads-color-bg-terminal', '#0d1117')}
      </div>
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">הדגשה</h2>
        ${swatch('ירוק ראשי', '--ads-color-accent', '#22C55E')}
        ${swatch('ירוק בהיר', '--ads-color-accent-light', '#4ade80')}
      </div>
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">טקסט</h2>
        ${swatch('כותרות', '--ads-color-text-heading', '#dcdad5')}
        ${swatch('גוף', '--ads-color-text-body', '#c5c1b9')}
        ${swatch('משני', '--ads-color-text-muted', '#a09d96')}
      </div>
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">גבולות</h2>
        ${swatch('עדין', '--ads-color-border-subtle', 'rgba(34,197,94,0.12)')}
        ${swatch('ריחוף', '--ads-color-border-hover', 'rgba(34,197,94,0.3)')}
      </div>
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">רקע הדגשה</h2>
        ${swatch('עדין', '--ads-color-accent-bg-subtle', 'rgba(34,197,94,0.04)')}
        ${swatch('ריחוף', '--ads-color-accent-bg-hover', 'rgba(34,197,94,0.07)')}
        ${swatch('בינוני', '--ads-color-accent-bg-medium', 'rgba(34,197,94,0.1)')}
      </div>
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">זכוכית</h2>
        ${swatch('רקע זכוכית', '--ads-color-glass-bg', 'rgba(27,27,27,0.7)')}
      </div>
    </div>
  `,
};
