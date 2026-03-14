import type { Meta, StoryObj } from '@storybook/html';
import { iconRobot, iconCode, iconFileText, iconBarChart } from '../_helpers/icons';

const meta: Meta = {
  title: 'Components/AgentTree',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-agent-tree">
      <div class="ads-agent-node ads-agent-orchestrator">
        <div class="ads-agent-avatar">${iconRobot}</div>
        <div class="ads-agent-label">סוכן מתזמר</div>
      </div>
      <div class="ads-agent-trunk"></div>
      <div class="ads-agent-branch">
        <div class="ads-agent-node">
          <div class="ads-agent-avatar">${iconCode}</div>
          <div class="ads-agent-label">סוכן קוד</div>
        </div>
        <div class="ads-agent-node">
          <div class="ads-agent-avatar">${iconFileText}</div>
          <div class="ads-agent-label">סוכן תוכן</div>
        </div>
        <div class="ads-agent-node">
          <div class="ads-agent-avatar">${iconBarChart}</div>
          <div class="ads-agent-label">סוכן נתונים</div>
        </div>
      </div>
      <div class="ads-agent-cards">
        <div class="ads-agent-card">
          <div class="ads-agent-card-head">
            <div class="ads-agent-card-icon">${iconCode}</div>
            <div class="ads-agent-card-title">סוכן קוד</div>
          </div>
          <div class="ads-agent-card-desc">כתיבת קוד, תיקון באגים ורפקטורינג אוטומטי</div>
        </div>
        <div class="ads-agent-card">
          <div class="ads-agent-card-head">
            <div class="ads-agent-card-icon">${iconFileText}</div>
            <div class="ads-agent-card-title">סוכן תוכן</div>
          </div>
          <div class="ads-agent-card-desc">יצירת תוכן, עריכה ותרגום אוטומטי</div>
        </div>
        <div class="ads-agent-card">
          <div class="ads-agent-card-head">
            <div class="ads-agent-card-icon">${iconBarChart}</div>
            <div class="ads-agent-card-title">סוכן נתונים</div>
          </div>
          <div class="ads-agent-card-desc">ניתוח נתונים, דוחות ותובנות</div>
        </div>
      </div>
    </div>
  `,
};

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-agent-tree">
        <div class="ads-agent-node ads-agent-orchestrator">
          <div class="ads-agent-avatar">${iconRobot}</div>
          <div class="ads-agent-label">Orchestrator</div>
        </div>
        <div class="ads-agent-trunk"></div>
        <div class="ads-agent-branch">
          <div class="ads-agent-node">
            <div class="ads-agent-avatar">${iconCode}</div>
            <div class="ads-agent-label">Code Agent</div>
          </div>
          <div class="ads-agent-node">
            <div class="ads-agent-avatar">${iconFileText}</div>
            <div class="ads-agent-label">Content Agent</div>
          </div>
          <div class="ads-agent-node">
            <div class="ads-agent-avatar">${iconBarChart}</div>
            <div class="ads-agent-label">Data Agent</div>
          </div>
        </div>
        <div class="ads-agent-cards">
          <div class="ads-agent-card">
            <div class="ads-agent-card-head">
              <div class="ads-agent-card-icon">${iconCode}</div>
              <div class="ads-agent-card-title">Code Agent</div>
            </div>
            <div class="ads-agent-card-desc">Writes code, fixes bugs, and automated refactoring</div>
          </div>
          <div class="ads-agent-card">
            <div class="ads-agent-card-head">
              <div class="ads-agent-card-icon">${iconFileText}</div>
              <div class="ads-agent-card-title">Content Agent</div>
            </div>
            <div class="ads-agent-card-desc">Creates content, editing, and automated translation</div>
          </div>
          <div class="ads-agent-card">
            <div class="ads-agent-card-head">
              <div class="ads-agent-card-icon">${iconBarChart}</div>
              <div class="ads-agent-card-title">Data Agent</div>
            </div>
            <div class="ads-agent-card-desc">Data analysis, reports, and insights</div>
          </div>
        </div>
      </div>
    </div>
  `,
};
