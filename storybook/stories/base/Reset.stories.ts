import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Base/Reset',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div style="max-width:600px;">
      <h2 style="margin-bottom:16px;">הדגמת אתחול</h2>
      <p style="margin-bottom:16px;">כל האלמנטים מאותחלים עם <code style="color:#22C55E;">box-sizing: border-box</code>, אפס שוליים ומילוי, וכיוון RTL כברירת מחדל.</p>
      <div style="display:flex;gap:16px;margin-bottom:16px;">
        <button class="ads-btn">כפתור</button>
        <a href="#" style="color:#22C55E;">קישור ללא עיצוב ברירת מחדל</a>
      </div>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='60' fill='%23222'%3E%3Crect width='200' height='60' rx='8'/%3E%3Ctext x='100' y='35' fill='%2322C55E' text-anchor='middle' font-size='14'%3Eתמונה (max-width: 100%25)%3C/text%3E%3C/svg%3E" alt="demo" />
    </div>
  `,
};
