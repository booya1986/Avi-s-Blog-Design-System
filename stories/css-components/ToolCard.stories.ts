import type { Meta, StoryObj } from '@storybook/html';
import { iconCode, iconRobot, iconGitBranch } from '../_helpers/icons';

const meta: Meta = {
  title: 'Components/ToolCard',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div>
      <div class="ads-tool-grid">
        <div class="ads-tool-card">
          <div class="ads-tool-header">
            <div class="ads-tool-icon">${iconCode}</div>
            <div class="ads-tool-name">Claude Code</div>
          </div>
          <div class="ads-tool-when">מתי: <strong>כתיבת קוד חדש</strong></div>
          <div class="ads-tool-edge">מתאים לפרויקטים מורכבים עם מספר שפות</div>
        </div>
        <div class="ads-tool-card">
          <div class="ads-tool-header">
            <div class="ads-tool-icon">${iconRobot}</div>
            <div class="ads-tool-name">Cursor AI</div>
          </div>
          <div class="ads-tool-when">מתי: <strong>עריכת קוד קיים</strong></div>
          <div class="ads-tool-edge">אינטגרציה עמוקה עם VS Code</div>
        </div>
        <div class="ads-tool-card">
          <div class="ads-tool-header">
            <div class="ads-tool-icon">${iconGitBranch}</div>
            <div class="ads-tool-name">GitHub Copilot</div>
          </div>
          <div class="ads-tool-when">מתי: <strong>השלמה אוטומטית</strong></div>
          <div class="ads-tool-edge">מהיר ומדויק להשלמות קצרות</div>
        </div>
      </div>
      <div class="ads-tool-tip" style="max-width:800px;margin-top:20px;">
        <div class="ads-tool-tip-label">טיפ מקצועי</div>
        <div class="ads-tool-tip-text">שלבו בין הכלים — כל אחד <b>מצטיין בתחום אחר</b>. אל תתחייבו לכלי אחד בלבד.</div>
      </div>
    </div>
  `,
};

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-tool-grid">
        <div class="ads-tool-card">
          <div class="ads-tool-header">
            <div class="ads-tool-icon">${iconCode}</div>
            <div class="ads-tool-name">Claude Code</div>
          </div>
          <div class="ads-tool-when">When: <strong>writing new code</strong></div>
          <div class="ads-tool-edge">Best for complex multi-language projects</div>
        </div>
        <div class="ads-tool-card">
          <div class="ads-tool-header">
            <div class="ads-tool-icon">${iconRobot}</div>
            <div class="ads-tool-name">Cursor AI</div>
          </div>
          <div class="ads-tool-when">When: <strong>editing existing code</strong></div>
          <div class="ads-tool-edge">Deep VS Code integration</div>
        </div>
        <div class="ads-tool-card">
          <div class="ads-tool-header">
            <div class="ads-tool-icon">${iconGitBranch}</div>
            <div class="ads-tool-name">GitHub Copilot</div>
          </div>
          <div class="ads-tool-when">When: <strong>auto-completion</strong></div>
          <div class="ads-tool-edge">Fast and accurate for short completions</div>
        </div>
      </div>
      <div class="ads-tool-tip" style="max-width:800px;margin-top:20px;">
        <div class="ads-tool-tip-label">Pro Tip</div>
        <div class="ads-tool-tip-text">Combine tools — each <b>excels in a different area</b>. Don't commit to just one.</div>
      </div>
    </div>
  `,
};
