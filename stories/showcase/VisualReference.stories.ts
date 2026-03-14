import type { Meta, StoryObj } from '@storybook/html';
import { iconPalette, iconBolt, iconWrench, iconCode, iconLayers, iconRobot, iconTarget, iconCheck, iconChevronRight, iconFileText, iconBarChart, iconUser, iconMail, iconGlobe, iconGitBranch } from '../_helpers/icons';

const meta: Meta = {
  title: 'Showcase/Visual Reference',
  parameters: {
    layout: 'fullscreen',
  },
};
export default meta;

export const FullPage: StoryObj = {
  render: () => `
    <div class="ads-grid-bg" style="background:#1b1b1b;min-height:100vh;padding:60px 40px;">
      <!-- Header -->
      <div style="text-align:center;margin-bottom:60px;">
        <div style="color:var(--ads-color-accent);font-size:0.85rem;font-weight:500;letter-spacing:3px;text-transform:uppercase;text-shadow:var(--ads-glow-text);margin-bottom:16px;">מערכת עיצוב</div>
        <h1>מערכת העיצוב של אבי</h1>
        <p style="margin-top:12px;">כל הרכיבים והטוקנים במקום אחד</p>
      </div>

      <!-- Cards -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">כרטיסים</h2>
        <div style="display:flex;gap:20px;max-width:1000px;">
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon">${iconLayers}</div>
            <div class="ads-card-title">רכיב ראשון</div>
            <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
          </div>
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon">${iconCode}</div>
            <div class="ads-card-title">רכיב שני</div>
            <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
          </div>
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon">${iconTarget}</div>
            <div class="ads-card-title">רכיב שלישי</div>
            <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
          </div>
        </div>
      </div>

      <!-- Tags -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">תגיות</h2>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <div class="ads-tag"><span class="ads-tag-icon">${iconPalette}</span> עיצוב</div>
          <div class="ads-tag"><span class="ads-tag-icon">${iconBolt}</span> ביצועים</div>
          <div class="ads-tag"><span class="ads-tag-icon">${iconWrench}</span> כלים</div>
          <div class="ads-tag">React</div>
          <div class="ads-tag">TypeScript</div>
        </div>
      </div>

      <!-- Buttons -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">כפתורים</h2>
        <div style="display:flex;gap:16px;align-items:center;">
          <button class="ads-btn">בואו נתחיל ←</button>
          <button class="ads-btn" disabled>לא זמין</button>
          <button class="ads-btn-icon">${iconChevronRight}</button>
        </div>
      </div>

      <!-- Glass Panel -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">פאנל זכוכית</h2>
        <div class="ads-glass" style="max-width:400px;padding:24px;">
          <h3 style="color:var(--ads-color-text-heading);margin-bottom:8px;">פאנל שקוף</h3>
          <p style="color:var(--ads-color-text-muted);font-size:0.9rem;">תוכן מעל רקע מטושטש.</p>
        </div>
      </div>

      <!-- Flow Chart -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">תרשים זרימה</h2>
        <div class="ads-flow">
          <div class="ads-flow-step">רעיון</div>
          <div class="ads-flow-arrow">${iconChevronRight}</div>
          <div class="ads-flow-step">תכנון</div>
          <div class="ads-flow-arrow">${iconChevronRight}</div>
          <div class="ads-flow-step">פיתוח</div>
          <div class="ads-flow-arrow">${iconChevronRight}</div>
          <div class="ads-flow-step">השקה</div>
        </div>
      </div>

      <!-- Timeline -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">ציר זמן</h2>
        <div class="ads-timeline">
          <div class="ads-timeline-track">
            <div class="ads-timeline-item">
              <div class="ads-timeline-node">${iconCode}</div>
              <div class="ads-timeline-year">2020</div>
              <div class="ads-timeline-title">שלב ראשון</div>
            </div>
            <div class="ads-timeline-item">
              <div class="ads-timeline-node">${iconLayers}</div>
              <div class="ads-timeline-year">2022</div>
              <div class="ads-timeline-title">שלב שני</div>
            </div>
            <div class="ads-timeline-item">
              <div class="ads-timeline-node">${iconRobot}</div>
              <div class="ads-timeline-year">2024</div>
              <div class="ads-timeline-title">שלב שלישי</div>
            </div>
            <div class="ads-timeline-item">
              <div class="ads-timeline-node">${iconTarget}</div>
              <div class="ads-timeline-year">2026</div>
              <div class="ads-timeline-title">נוכחי</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Dots Nav -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">ניווט נקודות</h2>
        <div class="ads-dots">
          <button class="ads-dot active" aria-current="true"></button>
          <button class="ads-dot"></button>
          <button class="ads-dot"></button>
          <button class="ads-dot"></button>
          <button class="ads-dot"></button>
        </div>
      </div>

      <!-- Blockquote -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">ציטוט</h2>
        <div class="ads-blockquote" style="padding:40px;">
          <div class="ads-blockquote-text" style="font-size:1.5rem;">
            הדרך הטובה ביותר <mark>לחזות את העתיד</mark> היא ליצור אותו.
          </div>
          <a class="ads-blockquote-source" href="#">— אברהם לינקולן</a>
        </div>
      </div>

      <!-- Checklist -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">רשימת משימות</h2>
        <div class="ads-checklist">
          <div class="ads-checklist-icon">${iconTarget}</div>
          <div class="ads-checklist-items">
            <div class="ads-checklist-item">
              <div class="ads-checklist-check">${iconCheck}</div>
              <div class="ads-checklist-text">
                <div class="ads-checklist-label">הגדרת יעדים</div>
                <div class="ads-checklist-desc">קביעת מטרות ברורות</div>
              </div>
            </div>
            <div class="ads-checklist-item">
              <div class="ads-checklist-check">${iconCheck}</div>
              <div class="ads-checklist-text">
                <div class="ads-checklist-label">תכנון ארכיטקטורה</div>
                <div class="ads-checklist-desc">בניית מבנה מדרגי</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tool Cards -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">כרטיסי כלים</h2>
        <div class="ads-tool-grid" style="max-width:800px;">
          <div class="ads-tool-card">
            <div class="ads-tool-header">
              <div class="ads-tool-icon">${iconCode}</div>
              <div class="ads-tool-name">Claude Code</div>
            </div>
            <div class="ads-tool-when">מתי: <strong>כתיבת קוד</strong></div>
          </div>
          <div class="ads-tool-card">
            <div class="ads-tool-header">
              <div class="ads-tool-icon">${iconGitBranch}</div>
              <div class="ads-tool-name">GitHub Copilot</div>
            </div>
            <div class="ads-tool-when">מתי: <strong>השלמה אוטומטית</strong></div>
          </div>
        </div>
      </div>

      <!-- Contact Cards -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">כרטיסי קשר</h2>
        <div class="ads-contact-grid" style="max-width:800px;">
          <div class="ads-contact-card">
            <div class="ads-contact-icon">${iconUser}</div>
            <div class="ads-contact-name">אבי לוי</div>
            <div class="ads-contact-handle">@avilevi</div>
          </div>
          <div class="ads-contact-card">
            <div class="ads-contact-icon">${iconMail}</div>
            <div class="ads-contact-name">צור קשר</div>
            <div class="ads-contact-handle">hello@avilevi.dev</div>
          </div>
        </div>
      </div>

      <!-- Agent Tree -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">עץ סוכנים</h2>
        <div class="ads-agent-tree">
          <div class="ads-agent-node ads-agent-orchestrator">
            <div class="ads-agent-avatar">${iconRobot}</div>
            <div class="ads-agent-label">מתזמר</div>
          </div>
          <div class="ads-agent-trunk"></div>
          <div class="ads-agent-branch">
            <div class="ads-agent-node">
              <div class="ads-agent-avatar">${iconCode}</div>
              <div class="ads-agent-label">קוד</div>
            </div>
            <div class="ads-agent-node">
              <div class="ads-agent-avatar">${iconFileText}</div>
              <div class="ads-agent-label">תוכן</div>
            </div>
            <div class="ads-agent-node">
              <div class="ads-agent-avatar">${iconBarChart}</div>
              <div class="ads-agent-label">נתונים</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Terminal -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">מסגרת טרמינל</h2>
        <div class="ads-terminal" style="max-width:520px;">
          <div class="ads-terminal-bar">
            <div class="ads-terminal-dots"><span></span><span></span><span></span></div>
            <span class="ads-terminal-title">~/projects</span>
          </div>
          <div class="ads-terminal-body">
            <span class="ads-terminal-prompt">$ </span>
            <span class="ads-terminal-cmd">npm run build</span>
            <div class="ads-terminal-output">✓ Build complete</div>
          </div>
        </div>
      </div>

      <!-- Browser Frame -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">מסגרת דפדפן</h2>
        <div class="ads-browser" style="max-width:520px;">
          <div class="ads-browser-bar">
            <div class="ads-browser-dots"><span></span><span></span><span></span></div>
            <div class="ads-browser-url">https://example.com</div>
          </div>
          <div class="ads-browser-content" style="padding:40px;text-align:center;">
            <h3 style="color:var(--ads-color-text-heading);">תצוגה מקדימה</h3>
          </div>
        </div>
      </div>
    </div>
  `,
};

export const FullPageEnglish: StoryObj = {
  name: 'Full Page (English)',
  render: () => `
    <div dir="ltr" lang="en" class="ads-grid-bg" style="background:#1b1b1b;min-height:100vh;padding:60px 40px;">
      <!-- Header -->
      <div style="text-align:center;margin-bottom:60px;">
        <div style="color:var(--ads-color-accent);font-size:0.85rem;font-weight:500;letter-spacing:3px;text-transform:uppercase;text-shadow:var(--ads-glow-text);margin-bottom:16px;">DESIGN SYSTEM</div>
        <h1>Avi's Design System</h1>
        <p style="margin-top:12px;">All components and tokens in one place</p>
      </div>

      <!-- Cards -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">Cards</h2>
        <div style="display:flex;gap:20px;max-width:1000px;">
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon">${iconLayers}</div>
            <div class="ads-card-title">First Component</div>
            <div class="ads-card-desc">A brief description of the component.</div>
          </div>
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon">${iconCode}</div>
            <div class="ads-card-title">Second Component</div>
            <div class="ads-card-desc">A brief description of the component.</div>
          </div>
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon">${iconTarget}</div>
            <div class="ads-card-title">Third Component</div>
            <div class="ads-card-desc">A brief description of the component.</div>
          </div>
        </div>
      </div>

      <!-- Tags -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">Tags</h2>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <div class="ads-tag"><span class="ads-tag-icon">${iconPalette}</span> Design</div>
          <div class="ads-tag"><span class="ads-tag-icon">${iconBolt}</span> Performance</div>
          <div class="ads-tag"><span class="ads-tag-icon">${iconWrench}</span> Tools</div>
          <div class="ads-tag">React</div>
          <div class="ads-tag">TypeScript</div>
        </div>
      </div>

      <!-- Buttons -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">Buttons</h2>
        <div style="display:flex;gap:16px;align-items:center;">
          <button class="ads-btn">Get Started →</button>
          <button class="ads-btn" disabled>Unavailable</button>
          <button class="ads-btn-icon">${iconChevronRight}</button>
        </div>
      </div>

      <!-- Flow Chart -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">Flow Chart</h2>
        <div class="ads-flow">
          <div class="ads-flow-step">Idea</div>
          <div class="ads-flow-arrow">${iconChevronRight}</div>
          <div class="ads-flow-step">Plan</div>
          <div class="ads-flow-arrow">${iconChevronRight}</div>
          <div class="ads-flow-step">Develop</div>
          <div class="ads-flow-arrow">${iconChevronRight}</div>
          <div class="ads-flow-step">Launch</div>
        </div>
      </div>

      <!-- Timeline -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">Timeline</h2>
        <div class="ads-timeline">
          <div class="ads-timeline-track">
            <div class="ads-timeline-item">
              <div class="ads-timeline-node">${iconCode}</div>
              <div class="ads-timeline-year">2020</div>
              <div class="ads-timeline-title">Foundation</div>
            </div>
            <div class="ads-timeline-item">
              <div class="ads-timeline-node">${iconLayers}</div>
              <div class="ads-timeline-year">2022</div>
              <div class="ads-timeline-title">Expansion</div>
            </div>
            <div class="ads-timeline-item">
              <div class="ads-timeline-node">${iconTarget}</div>
              <div class="ads-timeline-year">2026</div>
              <div class="ads-timeline-title">Current</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Blockquote -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">Blockquote</h2>
        <div class="ads-blockquote" style="padding:40px;">
          <div class="ads-blockquote-text" style="font-size:1.5rem;">
            The best way to <mark>predict the future</mark> is to create it.
          </div>
          <a class="ads-blockquote-source" href="#">— Abraham Lincoln</a>
        </div>
      </div>

      <!-- Agent Tree -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">Agent Tree</h2>
        <div class="ads-agent-tree">
          <div class="ads-agent-node ads-agent-orchestrator">
            <div class="ads-agent-avatar">${iconRobot}</div>
            <div class="ads-agent-label">Orchestrator</div>
          </div>
          <div class="ads-agent-trunk"></div>
          <div class="ads-agent-branch">
            <div class="ads-agent-node">
              <div class="ads-agent-avatar">${iconCode}</div>
              <div class="ads-agent-label">Code</div>
            </div>
            <div class="ads-agent-node">
              <div class="ads-agent-avatar">${iconFileText}</div>
              <div class="ads-agent-label">Content</div>
            </div>
            <div class="ads-agent-node">
              <div class="ads-agent-avatar">${iconBarChart}</div>
              <div class="ads-agent-label">Data</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Terminal -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">Terminal Frame</h2>
        <div class="ads-terminal" style="max-width:520px;">
          <div class="ads-terminal-bar">
            <div class="ads-terminal-dots"><span></span><span></span><span></span></div>
            <span class="ads-terminal-title">~/projects</span>
          </div>
          <div class="ads-terminal-body">
            <span class="ads-terminal-prompt">$ </span>
            <span class="ads-terminal-cmd">npm run storybook</span>
            <div class="ads-terminal-output">✓ Storybook started on port 6006</div>
          </div>
        </div>
      </div>

      <!-- Browser Frame -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">Browser Frame</h2>
        <div class="ads-browser" style="max-width:520px;">
          <div class="ads-browser-bar">
            <div class="ads-browser-dots"><span></span><span></span><span></span></div>
            <div class="ads-browser-url">https://example.com</div>
          </div>
          <div class="ads-browser-content" style="padding:40px;text-align:center;">
            <h3 style="color:var(--ads-color-text-heading);">Preview</h3>
          </div>
        </div>
      </div>
    </div>
  `,
};
