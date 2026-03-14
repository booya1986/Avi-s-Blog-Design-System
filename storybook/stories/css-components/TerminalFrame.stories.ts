import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/TerminalFrame',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-terminal" style="max-width:520px;">
      <div class="ads-terminal-bar">
        <div class="ads-terminal-dots">
          <span></span><span></span><span></span>
        </div>
        <span class="ads-terminal-title">~/projects/design-system</span>
      </div>
      <div class="ads-terminal-body">
        <span class="ads-terminal-prompt">$ </span>
        <span class="ads-terminal-cmd">npm run build</span>
        <div class="ads-terminal-output">
          ✓ tokens.json → index.css<br>
          ✓ css-components → dist/index.css<br>
          ✓ Build complete
        </div>
      </div>
    </div>
  `,
};
