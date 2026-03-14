import type { Meta, StoryObj } from '@storybook/html';
import { iconCode, iconLayers, iconRobot, iconTarget } from '../_helpers/icons';

const meta: Meta = {
  title: 'Components/Timeline',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-timeline">
      <div class="ads-timeline-track">
        <div class="ads-timeline-item">
          <div class="ads-timeline-node">${iconCode}</div>
          <div class="ads-timeline-year">2020</div>
          <div class="ads-timeline-title">שלב ראשון</div>
          <div class="ads-timeline-desc">הקמת התשתית הראשונית של המערכת</div>
        </div>
        <div class="ads-timeline-item">
          <div class="ads-timeline-node">${iconLayers}</div>
          <div class="ads-timeline-year">2022</div>
          <div class="ads-timeline-title">שלב שני</div>
          <div class="ads-timeline-desc">הרחבת הרכיבים והתכונות</div>
        </div>
        <div class="ads-timeline-item">
          <div class="ads-timeline-node">${iconRobot}</div>
          <div class="ads-timeline-year">2024</div>
          <div class="ads-timeline-title">שלב שלישי</div>
          <div class="ads-timeline-desc">שילוב בינה מלאכותית</div>
        </div>
        <div class="ads-timeline-item">
          <div class="ads-timeline-node">${iconTarget}</div>
          <div class="ads-timeline-year">2026</div>
          <div class="ads-timeline-title">שלב נוכחי</div>
          <div class="ads-timeline-desc">מערכת עיצוב מאוחדת</div>
        </div>
      </div>
    </div>
  `,
};

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-timeline">
        <div class="ads-timeline-track">
          <div class="ads-timeline-item">
            <div class="ads-timeline-node">${iconCode}</div>
            <div class="ads-timeline-year">2020</div>
            <div class="ads-timeline-title">Foundation</div>
            <div class="ads-timeline-desc">Initial system architecture setup</div>
          </div>
          <div class="ads-timeline-item">
            <div class="ads-timeline-node">${iconLayers}</div>
            <div class="ads-timeline-year">2022</div>
            <div class="ads-timeline-title">Expansion</div>
            <div class="ads-timeline-desc">Extended components and features</div>
          </div>
          <div class="ads-timeline-item">
            <div class="ads-timeline-node">${iconRobot}</div>
            <div class="ads-timeline-year">2024</div>
            <div class="ads-timeline-title">AI Integration</div>
            <div class="ads-timeline-desc">Added artificial intelligence</div>
          </div>
          <div class="ads-timeline-item">
            <div class="ads-timeline-node">${iconTarget}</div>
            <div class="ads-timeline-year">2026</div>
            <div class="ads-timeline-title">Current</div>
            <div class="ads-timeline-desc">Unified design system</div>
          </div>
        </div>
      </div>
    </div>
  `,
};
