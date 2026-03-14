import type { Meta, StoryObj } from '@storybook/html';
import { iconChevronRight } from '../_helpers/icons';

const meta: Meta = {
  title: 'Components/FlowChart',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-flow">
      <div class="ads-flow-step">רעיון</div>
      <div class="ads-flow-arrow">${iconChevronRight}</div>
      <div class="ads-flow-step">תכנון</div>
      <div class="ads-flow-arrow">${iconChevronRight}</div>
      <div class="ads-flow-step">פיתוח</div>
      <div class="ads-flow-arrow">${iconChevronRight}</div>
      <div class="ads-flow-step">בדיקות</div>
      <div class="ads-flow-arrow">${iconChevronRight}</div>
      <div class="ads-flow-step">השקה</div>
    </div>
  `,
};

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-flow">
        <div class="ads-flow-step">Idea</div>
        <div class="ads-flow-arrow">${iconChevronRight}</div>
        <div class="ads-flow-step">Plan</div>
        <div class="ads-flow-arrow">${iconChevronRight}</div>
        <div class="ads-flow-step">Develop</div>
        <div class="ads-flow-arrow">${iconChevronRight}</div>
        <div class="ads-flow-step">Test</div>
        <div class="ads-flow-arrow">${iconChevronRight}</div>
        <div class="ads-flow-step">Launch</div>
      </div>
    </div>
  `,
};
