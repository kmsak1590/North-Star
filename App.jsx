import { useState, useEffect, useRef } from "react";

const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream: #F7F3EE;
    --warm-white: #FDFAF6;
    --parchment: #EDE8DF;
    --sand: #D9D0C0;
    --stone: #B5A99A;
    --dusk: #7A6E63;
    --ink: #2C2420;
    --forest: #3D5A47;
    --forest-light: #4F7260;
    --blush: #C4957A;
    --blush-light: #DEB8A0;
    --gold: #C9A96E;
    --gold-light: #E2C99A;
    --sky: #7B9BAD;
    --muted-rose: #B8907E;
    --shadow: rgba(44,36,32,0.08);
    --shadow-md: rgba(44,36,32,0.14);
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--ink);
    min-height: 100vh;
    overflow-x: hidden;
  }

  .app {
    max-width: 430px;
    margin: 0 auto;
    min-height: 100vh;
    background: var(--warm-white);
    position: relative;
    display: flex;
    flex-direction: column;
    box-shadow: 0 0 60px var(--shadow-md);
  }

  /* TYPOGRAPHY */
  .serif { font-family: 'Cormorant Garamond', serif; }
  .display { font-family: 'Cormorant Garamond', serif; font-weight: 300; }

  /* ONBOARDING */
  .onboard-wrap {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 0;
    overflow-y: auto;
  }

  .onboard-hero {
    background: var(--ink);
    color: var(--cream);
    padding: 64px 32px 48px;
    position: relative;
    overflow: hidden;
  }

  .onboard-hero::before {
    content: '';
    position: absolute;
    top: -60px; right: -60px;
    width: 200px; height: 200px;
    border-radius: 50%;
    background: var(--forest);
    opacity: 0.3;
  }

  .onboard-hero::after {
    content: '';
    position: absolute;
    bottom: -40px; left: -20px;
    width: 140px; height: 140px;
    border-radius: 50%;
    background: var(--blush);
    opacity: 0.2;
  }

  .star-logo {
    font-size: 28px;
    margin-bottom: 24px;
    display: block;
    position: relative;
    z-index: 1;
  }

  .onboard-title {
    font-size: 42px;
    font-weight: 300;
    line-height: 1.15;
    letter-spacing: -0.5px;
    margin-bottom: 12px;
    position: relative;
    z-index: 1;
  }

  .onboard-subtitle {
    font-size: 14px;
    color: var(--stone);
    line-height: 1.6;
    font-weight: 300;
    position: relative;
    z-index: 1;
  }

  .onboard-body {
    padding: 32px 24px;
    flex: 1;
  }

  .onboard-intro {
    font-size: 13px;
    color: var(--dusk);
    line-height: 1.7;
    margin-bottom: 32px;
    padding-bottom: 24px;
    border-bottom: 1px solid var(--parchment);
  }

  .bucket-section {
    margin-bottom: 28px;
  }

  .bucket-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
  }

  .bucket-icon {
    width: 32px; height: 32px;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 15px;
    flex-shrink: 0;
  }

  .bucket-label {
    font-size: 11px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--dusk);
    font-weight: 500;
  }

  .kpi-card {
    background: var(--cream);
    border-radius: 12px;
    padding: 14px 16px;
    margin-bottom: 10px;
    border: 1px solid var(--parchment);
    position: relative;
  }

  .kpi-card-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .kpi-name-display {
    font-size: 14px;
    color: var(--ink);
    font-weight: 400;
  }

  .kpi-meta-display {
    font-size: 11px;
    color: var(--stone);
    margin-top: 3px;
  }

  .kpi-delete-btn {
    background: none;
    border: none;
    color: var(--stone);
    cursor: pointer;
    font-size: 16px;
    padding: 4px;
    line-height: 1;
    transition: color 0.2s;
  }
  .kpi-delete-btn:hover { color: var(--blush); }

  .add-kpi-form {
    background: var(--parchment);
    border-radius: 12px;
    padding: 16px;
    margin-top: 8px;
  }

  .form-input {
    width: 100%;
    background: var(--warm-white);
    border: 1px solid var(--sand);
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 14px;
    color: var(--ink);
    font-family: 'DM Sans', sans-serif;
    outline: none;
    transition: border-color 0.2s;
    margin-bottom: 10px;
  }
  .form-input:focus { border-color: var(--forest); }
  .form-input::placeholder { color: var(--stone); }

  .form-row {
    display: flex;
    gap: 8px;
    margin-bottom: 10px;
  }

  .form-select {
    flex: 1;
    background: var(--warm-white);
    border: 1px solid var(--sand);
    border-radius: 8px;
    padding: 10px 12px;
    font-size: 13px;
    color: var(--ink);
    font-family: 'DM Sans', sans-serif;
    outline: none;
    appearance: none;
    cursor: pointer;
  }
  .form-select:focus { border-color: var(--forest); }

  .add-kpi-trigger {
    display: flex;
    align-items: center;
    gap: 8px;
    background: none;
    border: 1.5px dashed var(--sand);
    border-radius: 10px;
    padding: 12px 16px;
    width: 100%;
    cursor: pointer;
    color: var(--stone);
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    transition: all 0.2s;
    margin-top: 8px;
  }
  .add-kpi-trigger:hover { border-color: var(--forest); color: var(--forest); }

  .btn-primary {
    background: var(--ink);
    color: var(--cream);
    border: none;
    border-radius: 12px;
    padding: 16px 24px;
    font-size: 15px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    cursor: pointer;
    width: 100%;
    transition: all 0.2s;
    letter-spacing: 0.3px;
  }
  .btn-primary:hover { background: var(--forest); }

  .btn-secondary {
    background: none;
    color: var(--dusk);
    border: 1px solid var(--sand);
    border-radius: 12px;
    padding: 12px 20px;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-secondary:hover { border-color: var(--forest); color: var(--forest); }

  .btn-small {
    background: var(--forest);
    color: white;
    border: none;
    border-radius: 8px;
    padding: 8px 14px;
    font-size: 12px;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: background 0.2s;
  }
  .btn-small:hover { background: var(--forest-light); }

  .btn-ghost {
    background: none;
    border: none;
    color: var(--stone);
    font-size: 12px;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    padding: 8px 14px;
  }

  .limit-note {
    font-size: 11px;
    color: var(--blush);
    text-align: center;
    margin-top: 6px;
  }

  /* NAV */
  .bottom-nav {
    position: sticky;
    bottom: 0;
    background: var(--warm-white);
    border-top: 1px solid var(--parchment);
    display: flex;
    padding: 8px 0 20px;
    z-index: 100;
    backdrop-filter: blur(10px);
  }

  .nav-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 6px 0;
    transition: all 0.2s;
  }

  .nav-icon {
    font-size: 20px;
    line-height: 1;
  }

  .nav-label {
    font-size: 10px;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    color: var(--stone);
    font-weight: 500;
    transition: color 0.2s;
  }

  .nav-item.active .nav-label { color: var(--forest); }
  .nav-item.active .nav-icon { transform: translateY(-1px); }

  .nav-dot {
    width: 4px; height: 4px;
    border-radius: 50%;
    background: var(--forest);
    margin-top: 2px;
    opacity: 0;
    transition: opacity 0.2s;
  }
  .nav-item.active .nav-dot { opacity: 1; }

  /* DASHBOARD */
  .dashboard-wrap {
    flex: 1;
    overflow-y: auto;
    padding-bottom: 16px;
  }

  .dash-header {
    padding: 40px 24px 20px;
    background: var(--ink);
    color: var(--cream);
  }

  .dash-greeting {
    font-size: 11px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--stone);
    margin-bottom: 6px;
  }

  .dash-title {
    font-size: 34px;
    font-weight: 300;
    line-height: 1.1;
    margin-bottom: 4px;
  }

  .dash-date {
    font-size: 12px;
    color: var(--stone);
    font-weight: 300;
  }

  .dash-content {
    padding: 20px 20px;
  }

  .section-label {
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--stone);
    font-weight: 500;
    margin-bottom: 14px;
    margin-top: 4px;
  }

  .bucket-card {
    background: var(--cream);
    border-radius: 16px;
    padding: 18px 18px;
    margin-bottom: 14px;
    border: 1px solid var(--parchment);
  }

  .bucket-card-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
  }

  .bucket-card-title {
    font-size: 13px;
    font-weight: 500;
    color: var(--ink);
  }

  .bucket-completion {
    margin-left: auto;
    font-size: 12px;
    color: var(--stone);
  }

  .goal-row {
    margin-bottom: 12px;
  }

  .goal-row:last-child { margin-bottom: 0; }

  .goal-row-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 5px;
  }

  .goal-name {
    font-size: 13px;
    color: var(--ink);
  }

  .goal-progress-text {
    font-size: 11px;
    color: var(--stone);
  }

  .progress-bar-track {
    height: 5px;
    background: var(--parchment);
    border-radius: 10px;
    overflow: hidden;
  }

  .progress-bar-fill {
    height: 100%;
    border-radius: 10px;
    transition: width 0.6s cubic-bezier(0.4,0,0.2,1);
  }

  .no-goals-note {
    font-size: 13px;
    color: var(--stone);
    text-align: center;
    padding: 12px 0;
    font-style: italic;
  }

  /* ENERGY TRACKER */
  .energy-card {
    background: var(--ink);
    border-radius: 16px;
    padding: 18px;
    margin-bottom: 14px;
    color: var(--cream);
  }

  .energy-header {
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--stone);
    margin-bottom: 14px;
  }

  .energy-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .energy-col-label {
    font-size: 11px;
    color: var(--stone);
    margin-bottom: 8px;
    letter-spacing: 0.5px;
  }

  .energy-tag {
    display: inline-block;
    font-size: 11px;
    padding: 4px 10px;
    border-radius: 20px;
    margin: 3px 3px 3px 0;
    line-height: 1.4;
  }

  .energy-tag.energizer {
    background: rgba(61,90,71,0.25);
    color: #8FBF9F;
  }

  .energy-tag.drainer {
    background: rgba(196,149,122,0.2);
    color: var(--blush-light);
  }

  .energy-empty {
    font-size: 12px;
    color: var(--dusk);
    font-style: italic;
  }

  /* CHECK-IN */
  .checkin-wrap {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
  }

  .checkin-header {
    padding: 40px 24px 24px;
    background: var(--forest);
    color: var(--cream);
  }

  .checkin-title {
    font-size: 34px;
    font-weight: 300;
    margin-bottom: 4px;
  }

  .checkin-subtitle {
    font-size: 13px;
    color: rgba(247,243,238,0.6);
    font-weight: 300;
  }

  .checkin-body {
    flex: 1;
    padding: 28px 24px;
    display: flex;
    flex-direction: column;
  }

  .prompt-indicator {
    display: flex;
    gap: 6px;
    margin-bottom: 28px;
  }

  .prompt-dot {
    flex: 1;
    height: 3px;
    border-radius: 2px;
    background: var(--parchment);
    transition: background 0.3s;
  }

  .prompt-dot.active { background: var(--forest); }
  .prompt-dot.done { background: var(--forest-light); }

  .prompt-label {
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--stone);
    margin-bottom: 8px;
  }

  .prompt-question {
    font-size: 22px;
    font-weight: 300;
    line-height: 1.35;
    color: var(--ink);
    margin-bottom: 20px;
  }

  .prompt-question em {
    font-style: italic;
    color: var(--forest);
  }

  .goals-reference {
    background: var(--cream);
    border-radius: 12px;
    padding: 14px 16px;
    margin-bottom: 18px;
    border: 1px solid var(--parchment);
  }

  .goals-ref-label {
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--stone);
    margin-bottom: 10px;
  }

  .goals-ref-item {
    font-size: 12px;
    color: var(--dusk);
    padding: 3px 0;
  }

  .checkin-textarea {
    width: 100%;
    flex: 1;
    min-height: 140px;
    background: var(--cream);
    border: 1px solid var(--sand);
    border-radius: 12px;
    padding: 16px;
    font-size: 15px;
    color: var(--ink);
    font-family: 'DM Sans', sans-serif;
    font-weight: 300;
    line-height: 1.6;
    resize: none;
    outline: none;
    transition: border-color 0.2s;
    margin-bottom: 16px;
  }
  .checkin-textarea:focus { border-color: var(--forest); }
  .checkin-textarea::placeholder { color: var(--stone); }

  .prompt-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .nav-arrow {
    width: 48px; height: 48px;
    border-radius: 50%;
    border: none;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
    transition: all 0.2s;
  }

  .nav-arrow.forward {
    background: var(--forest);
    color: white;
  }
  .nav-arrow.forward:hover { background: var(--forest-light); }

  .nav-arrow.back {
    background: var(--parchment);
    color: var(--dusk);
  }
  .nav-arrow.back:hover { background: var(--sand); }

  .nav-arrow:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  .processing-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    padding: 40px 24px;
    text-align: center;
  }

  .processing-spinner {
    width: 48px; height: 48px;
    border: 2px solid var(--parchment);
    border-top-color: var(--forest);
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 20px;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .processing-text {
    font-size: 16px;
    font-weight: 300;
    color: var(--ink);
    margin-bottom: 6px;
  }

  .processing-sub {
    font-size: 13px;
    color: var(--stone);
  }

  .success-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    padding: 40px 24px;
    text-align: center;
  }

  .success-icon {
    font-size: 48px;
    margin-bottom: 20px;
    animation: popIn 0.4s cubic-bezier(0.34,1.56,0.64,1);
  }

  @keyframes popIn {
    from { transform: scale(0); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }

  .success-title {
    font-size: 28px;
    font-weight: 300;
    color: var(--ink);
    margin-bottom: 8px;
  }

  .success-sub {
    font-size: 14px;
    color: var(--stone);
    line-height: 1.6;
    margin-bottom: 28px;
    max-width: 280px;
  }

  /* REPORTS */
  .reports-wrap {
    flex: 1;
    overflow-y: auto;
  }

  .reports-header {
    padding: 40px 24px 24px;
    background: var(--blush);
    color: var(--warm-white);
  }

  .reports-title {
    font-size: 34px;
    font-weight: 300;
    margin-bottom: 4px;
  }

  .reports-subtitle {
    font-size: 13px;
    color: rgba(253,250,246,0.7);
    font-weight: 300;
  }

  .reports-body {
    padding: 20px;
  }

  .period-selector {
    display: flex;
    gap: 8px;
    margin-bottom: 20px;
    overflow-x: auto;
    padding-bottom: 4px;
  }

  .period-pill {
    background: none;
    border: 1px solid var(--sand);
    border-radius: 20px;
    padding: 7px 16px;
    font-size: 12px;
    color: var(--dusk);
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s;
    flex-shrink: 0;
  }

  .period-pill.active {
    background: var(--ink);
    border-color: var(--ink);
    color: var(--cream);
  }

  .report-card {
    background: var(--cream);
    border-radius: 16px;
    padding: 20px;
    margin-bottom: 14px;
    border: 1px solid var(--parchment);
  }

  .report-card-label {
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--stone);
    margin-bottom: 12px;
  }

  .exec-summary-row {
    display: flex;
    gap: 10px;
    margin-bottom: 10px;
  }

  .exec-badge {
    flex: 1;
    border-radius: 10px;
    padding: 12px;
    text-align: center;
  }

  .exec-badge.strength {
    background: rgba(61,90,71,0.1);
  }

  .exec-badge.growth {
    background: rgba(196,149,122,0.15);
  }

  .exec-badge-label {
    font-size: 9px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--stone);
    margin-bottom: 4px;
  }

  .exec-badge-value {
    font-size: 13px;
    font-weight: 500;
    color: var(--ink);
  }

  .momentum-bar {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px solid var(--parchment);
  }

  .momentum-label {
    font-size: 12px;
    color: var(--dusk);
  }

  .momentum-badge {
    font-size: 11px;
    padding: 4px 12px;
    border-radius: 20px;
    background: rgba(61,90,71,0.12);
    color: var(--forest);
    font-weight: 500;
  }

  .kpi-summary-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid var(--parchment);
  }

  .kpi-summary-row:last-child { border-bottom: none; }

  .kpi-summary-name {
    font-size: 13px;
    color: var(--ink);
  }

  .kpi-summary-meta {
    font-size: 11px;
    color: var(--stone);
    margin-top: 2px;
  }

  .kpi-summary-pct {
    font-size: 15px;
    font-weight: 500;
    color: var(--forest);
  }

  .insight-item {
    display: flex;
    gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid var(--parchment);
  }

  .insight-item:last-child { border-bottom: none; }

  .insight-icon {
    font-size: 16px;
    flex-shrink: 0;
    margin-top: 1px;
  }

  .insight-text {
    font-size: 13px;
    color: var(--dusk);
    line-height: 1.6;
  }

  .no-report-state {
    text-align: center;
    padding: 48px 32px;
    color: var(--stone);
  }

  .no-report-icon { font-size: 40px; margin-bottom: 14px; }
  .no-report-title { font-size: 18px; font-weight: 300; color: var(--ink); margin-bottom: 8px; }
  .no-report-text { font-size: 13px; line-height: 1.6; }

  /* AI loading dots */
  .ai-dots span {
    display: inline-block;
    animation: blink 1.2s infinite;
  }
  .ai-dots span:nth-child(2) { animation-delay: 0.2s; }
  .ai-dots span:nth-child(3) { animation-delay: 0.4s; }
  @keyframes blink {
    0%, 80%, 100% { opacity: 0.2; }
    40% { opacity: 1; }
  }

  .settings-btn {
    position: absolute;
    top: 36px;
    right: 20px;
    background: rgba(247,243,238,0.1);
    border: none;
    border-radius: 50%;
    width: 36px; height: 36px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    color: var(--cream);
    font-size: 16px;
    transition: background 0.2s;
  }
  .settings-btn:hover { background: rgba(247,243,238,0.2); }

  .tag { display: inline-flex; align-items: center; gap: 4px; }

  /* MODAL */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(44,36,32,0.5);
    z-index: 200;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    backdrop-filter: blur(2px);
  }

  .modal-sheet {
    background: var(--warm-white);
    border-radius: 20px 20px 0 0;
    padding: 28px 24px 40px;
    width: 100%;
    max-width: 430px;
    max-height: 85vh;
    overflow-y: auto;
  }

  .modal-handle {
    width: 40px; height: 4px;
    background: var(--sand);
    border-radius: 2px;
    margin: 0 auto 24px;
  }

  .modal-title {
    font-size: 20px;
    font-weight: 300;
    margin-bottom: 4px;
  }

  .modal-sub {
    font-size: 13px;
    color: var(--stone);
    margin-bottom: 24px;
  }
`;

// ─── BUCKET CONFIG ───────────────────────────────────────────────────
const BUCKETS = [
  { id: "work", label: "Work", icon: "💼", color: "#3D5A47", bg: "rgba(61,90,71,0.1)" },
  { id: "relationships", label: "Relationships", icon: "🤝", color: "#7B9BAD", bg: "rgba(123,155,173,0.12)" },
  { id: "health", label: "Health", icon: "🌿", color: "#4F7260", bg: "rgba(79,114,96,0.1)" },
  { id: "joy", label: "Joy", icon: "✨", color: "#C4957A", bg: "rgba(196,149,122,0.12)" },
];

const TIMEFRAMES = ["daily", "weekly", "monthly"];
const TYPES = ["count", "binary"];

const PROGRESS_COLORS = {
  work: "#3D5A47",
  relationships: "#7B9BAD",
  health: "#4F7260",
  joy: "#C4957A",
};

// ─── HELPERS ─────────────────────────────────────────────────────────
function today() {
  return new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
}

function monthLabel(d = new Date()) {
  return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

function getProgress(goal) {
  if (goal.type === "binary") return goal.current >= 1 ? 1 : 0;
  return Math.min(goal.current / goal.target, 1);
}

function getProgressText(goal) {
  if (goal.type === "binary") return goal.current >= 1 ? "Done ✓" : "Not yet";
  return `${goal.current}/${goal.target} ${goal.timeframe}`;
}

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

// ─── SEED DATA ───────────────────────────────────────────────────────
const SEED_GOALS = [
  { id: uid(), category: "work", name: "Deep work sessions", type: "count", target: 3, timeframe: "weekly", current: 2 },
  { id: uid(), category: "work", name: "Journal work reflections", type: "binary", target: 1, timeframe: "daily", current: 0 },
  { id: uid(), category: "relationships", name: "Go on 2 dates", type: "count", target: 2, timeframe: "monthly", current: 1 },
  { id: uid(), category: "relationships", name: "Call Mom", type: "count", target: 4, timeframe: "monthly", current: 4 },
  { id: uid(), category: "health", name: "Strength training", type: "count", target: 3, timeframe: "weekly", current: 1 },
  { id: uid(), category: "health", name: "Hit daily macros", type: "binary", target: 1, timeframe: "daily", current: 1 },
  { id: uid(), category: "joy", name: "Evening walk outside", type: "count", target: 4, timeframe: "weekly", current: 2 },
];

const SEED_ENERGY = {
  energizers: ["walk in park", "lending project", "morning coffee ritual"],
  drainers: ["difficult coworker", "late meetings"],
};

const SEED_REPORT = {
  period: monthLabel(new Date(Date.now() - 32 * 86400000)),
  executive: {
    strongest: "Relationships",
    weakest: "Health",
    momentum: "Improving",
  },
  kpis: [
    { name: "Go on 2 dates", bucket: "relationships", actual: 2, target: 2, pct: 100 },
    { name: "Call Mom", bucket: "relationships", actual: 4, target: 4, pct: 100 },
    { name: "Deep work sessions", bucket: "work", actual: 11, target: 12, pct: 92 },
    { name: "Strength training", bucket: "health", actual: 9, target: 12, pct: 75 },
    { name: "Evening walk", bucket: "joy", actual: 13, target: 16, pct: 81 },
  ],
  insights: [
    { icon: "⚡", text: "Time in nature — especially your evening walks — consistently lifted your mood and productivity." },
    { icon: "🌀", text: "Interactions with a specific coworker repeatedly drained your energy. Consider setting clearer boundaries." },
    { icon: "📈", text: "You showed notable growth in sustained focus work, completing 92% of your deep work targets." },
  ],
};

// ─── CLAUDE API CALL ─────────────────────────────────────────────────
async function callClaude(systemPrompt, userMessage) {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: systemPrompt,
        messages: [{ role: "user", content: userMessage }],
      }),
    });
    const data = await res.json();
    return data.content?.map(b => b.text || "").join("\n") || "";
  } catch (e) {
    return null;
  }
}

// ─── MAIN APP ────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("onboarding"); // onboarding | main
  const [tab, setTab] = useState("dashboard");
  const [goals, setGoals] = useState(SEED_GOALS);
  const [energy, setEnergy] = useState(SEED_ENERGY);
  const [reports, setReports] = useState([SEED_REPORT]);
  const [checkins, setCheckins] = useState([]);

  // Onboarding: new goal forms
  const [addingTo, setAddingTo] = useState(null);
  const [newGoal, setNewGoal] = useState({ name: "", type: "count", target: 1, timeframe: "weekly" });

  // Check-in state
  const [promptIdx, setPromptIdx] = useState(0);
  const [answers, setAnswers] = useState(["", "", ""]);
  const [checkinState, setCheckinState] = useState("idle"); // idle | processing | done

  // KPI modal (manage from dashboard)
  const [showManage, setShowManage] = useState(null); // bucket id or null

  const goalsForBucket = (cat) => goals.filter(g => g.category === cat);

  function addGoal(cat) {
    if (goalsForBucket(cat).length >= 5) return;
    const g = { id: uid(), category: cat, name: newGoal.name, type: newGoal.type, target: Number(newGoal.target) || 1, timeframe: newGoal.timeframe, current: 0 };
    setGoals(prev => [...prev, g]);
    setAddingTo(null);
    setNewGoal({ name: "", type: "count", target: 1, timeframe: "weekly" });
  }

  function deleteGoal(id) {
    setGoals(prev => prev.filter(g => g.id !== id));
  }

  async function submitCheckin() {
    if (!answers[0] && !answers[1] && !answers[2]) return;
    setCheckinState("processing");

    const goalList = goals.map(g => `- ${g.name} (${g.category}, ${g.type === "binary" ? "yes/no" : `target: ${g.target}/${g.timeframe}`})`).join("\n");
    const systemPrompt = `You are a personal growth AI for an app called North Star. The user logs check-ins and you must extract structured data. 
GOALS:
${goalList}

Return ONLY valid JSON in this exact shape (no markdown):
{
  "increments": [{"goalId": "...", "amount": 1}],
  "energizers": ["item1"],
  "drainers": ["item1"]
}

Rules:
- Only map to existing goal names. Do NOT invent new goals.
- For binary goals, amount is always 1.
- Be conservative. Only extract clear mentions.
- goalId must be the exact id from the goals list below.

GOAL IDS:
${goals.map(g => `${g.id}: ${g.name}`).join("\n")}`;

    const userMsg = `Progress: ${answers[0]}\nGrowth: ${answers[1]}\nEnergy: ${answers[2]}`;
    const raw = await callClaude(systemPrompt, userMsg);

    try {
      const clean = (raw || "{}").replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);

      // Update goal progress
      if (parsed.increments?.length) {
        setGoals(prev => prev.map(g => {
          const inc = parsed.increments.find(i => i.goalId === g.id);
          if (!inc) return g;
          return { ...g, current: Math.min(g.current + (inc.amount || 1), g.type === "binary" ? 1 : g.target * 2) };
        }));
      }

      // Update energy
      setEnergy(prev => ({
        energizers: [...new Set([...prev.energizers, ...(parsed.energizers || [])])].slice(0, 12),
        drainers: [...new Set([...prev.drainers, ...(parsed.drainers || [])])].slice(0, 12),
      }));

      setCheckins(prev => [...prev, { date: new Date().toISOString(), answers }]);
    } catch (_) {}

    setCheckinState("done");
  }

  function resetCheckin() {
    setAnswers(["", "", ""]);
    setPromptIdx(0);
    setCheckinState("idle");
  }

  if (screen === "onboarding") {
    return (
      <>
        <style>{STYLE}</style>
        <div className="app">
          <div className="onboard-wrap">
            <div className="onboard-hero">
              <span className="star-logo display">✦ North Star</span>
              <h1 className="onboard-title display">Define your<br />North Star.</h1>
              <p className="onboard-subtitle">Turn vague aspirations into trackable goals.</p>
            </div>

            <div className="onboard-body">
              <p className="onboard-intro">
                Set up to <strong>5 goals</strong> across four areas of your life. Be specific — the more concrete, the more meaningful your progress will feel. We recommend starting with <strong>3 per area</strong>.
              </p>

              {BUCKETS.map(bucket => {
                const bucketGoals = goalsForBucket(bucket.id);
                const atLimit = bucketGoals.length >= 5;
                return (
                  <div className="bucket-section" key={bucket.id}>
                    <div className="bucket-header">
                      <div className="bucket-icon" style={{ background: bucket.bg }}>
                        {bucket.icon}
                      </div>
                      <span className="bucket-label">{bucket.label}</span>
                      <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--stone)" }}>
                        {bucketGoals.length}/5
                      </span>
                    </div>

                    {bucketGoals.map(g => (
                      <div className="kpi-card" key={g.id}>
                        <div className="kpi-card-row">
                          <div>
                            <div className="kpi-name-display">{g.name}</div>
                            <div className="kpi-meta-display">
                              {g.type === "binary" ? "Yes/No" : `${g.target}× ${g.timeframe}`}
                            </div>
                          </div>
                          <button className="kpi-delete-btn" onClick={() => deleteGoal(g.id)}>×</button>
                        </div>
                      </div>
                    ))}

                    {addingTo === bucket.id ? (
                      <div className="add-kpi-form">
                        <input
                          className="form-input"
                          placeholder={`e.g. "${bucket.id === "relationships" ? "Call a friend weekly" : bucket.id === "health" ? "Gym 3x/week" : bucket.id === "work" ? "Ship 1 feature/week" : "Read 20 min/day"}"`}
                          value={newGoal.name}
                          onChange={e => setNewGoal(p => ({ ...p, name: e.target.value }))}
                        />
                        <div className="form-row">
                          <select className="form-select" value={newGoal.type} onChange={e => setNewGoal(p => ({ ...p, type: e.target.value }))}>
                            <option value="count">Count-based</option>
                            <option value="binary">Yes/No</option>
                          </select>
                          <select className="form-select" value={newGoal.timeframe} onChange={e => setNewGoal(p => ({ ...p, timeframe: e.target.value }))}>
                            {TIMEFRAMES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                          </select>
                        </div>
                        {newGoal.type === "count" && (
                          <input
                            className="form-input"
                            type="number"
                            min="1"
                            placeholder="Target number (e.g. 3)"
                            value={newGoal.target}
                            onChange={e => setNewGoal(p => ({ ...p, target: e.target.value }))}
                          />
                        )}
                        <div style={{ display: "flex", gap: 8 }}>
                          <button className="btn-small" onClick={() => addGoal(bucket.id)} disabled={!newGoal.name.trim()}>Add Goal</button>
                          <button className="btn-ghost" onClick={() => setAddingTo(null)}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      !atLimit && (
                        <button className="add-kpi-trigger" onClick={() => { setAddingTo(bucket.id); setNewGoal({ name: "", type: "count", target: 1, timeframe: "weekly" }); }}>
                          + Add a goal
                        </button>
                      )
                    )}
                    {atLimit && <p className="limit-note">Maximum 5 goals reached for {bucket.label}</p>}
                  </div>
                );
              })}

              <div style={{ paddingTop: 12, paddingBottom: 40 }}>
                <button className="btn-primary" onClick={() => setScreen("main")} disabled={goals.length === 0}>
                  Set My North Star →
                </button>
                {goals.length === 0 && <p className="limit-note" style={{ marginTop: 8 }}>Add at least one goal to continue</p>}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ── MAIN APP ──
  return (
    <>
      <style>{STYLE}</style>
      <div className="app">

        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div className="dashboard-wrap">
            <div className="dash-header" style={{ position: "relative" }}>
              <p className="dash-greeting">Your progress</p>
              <h1 className="dash-title display">North Star</h1>
              <p className="dash-date">{today()}</p>
              <button className="settings-btn" onClick={() => setScreen("onboarding")}>⚙</button>
            </div>

            <div className="dash-content">
              {BUCKETS.map(bucket => {
                const bucketGoals = goalsForBucket(bucket.id);
                if (bucketGoals.length === 0) return null;
                const avg = bucketGoals.reduce((s, g) => s + getProgress(g), 0) / bucketGoals.length;
                return (
                  <div className="bucket-card" key={bucket.id}>
                    <div className="bucket-card-header">
                      <div className="bucket-icon" style={{ background: bucket.bg, width: 28, height: 28, fontSize: 13 }}>
                        {bucket.icon}
                      </div>
                      <span className="bucket-card-title">{bucket.label}</span>
                      <span className="bucket-completion">{Math.round(avg * 100)}%</span>
                    </div>
                    {bucketGoals.map(g => (
                      <div className="goal-row" key={g.id}>
                        <div className="goal-row-top">
                          <span className="goal-name">{g.name}</span>
                          <span className="goal-progress-text">{getProgressText(g)}</span>
                        </div>
                        <div className="progress-bar-track">
                          <div
                            className="progress-bar-fill"
                            style={{
                              width: `${getProgress(g) * 100}%`,
                              background: PROGRESS_COLORS[g.category],
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}

              {/* Energy Tracker */}
              <div className="section-label" style={{ marginTop: 8 }}>Energy Tracker</div>
              <div className="energy-card">
                <div className="energy-header">This period</div>
                <div className="energy-cols">
                  <div>
                    <div className="energy-col-label">Energizers</div>
                    {energy.energizers.length === 0
                      ? <div className="energy-empty">None logged yet</div>
                      : energy.energizers.map((e, i) => (
                          <span key={i} className="energy-tag energizer">{e}</span>
                        ))
                    }
                  </div>
                  <div>
                    <div className="energy-col-label">Drainers</div>
                    {energy.drainers.length === 0
                      ? <div className="energy-empty">None logged yet</div>
                      : energy.drainers.map((e, i) => (
                          <span key={i} className="energy-tag drainer">{e}</span>
                        ))
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CHECK-IN */}
        {tab === "checkin" && (
          <div className="checkin-wrap">
            <div className="checkin-header">
              <h1 className="checkin-title display">Check-In</h1>
              <p className="checkin-subtitle">{today()}</p>
            </div>

            {checkinState === "processing" && (
              <div className="processing-state">
                <div className="processing-spinner" />
                <p className="processing-text">Reflecting on your day<span className="ai-dots"><span>.</span><span>.</span><span>.</span></span></p>
                <p className="processing-sub">AI is parsing your check-in</p>
              </div>
            )}

            {checkinState === "done" && (
              <div className="success-state">
                <div className="success-icon">✦</div>
                <h2 className="success-title display">Check-in logged.</h2>
                <p className="success-sub">Your progress and energy have been updated. Keep showing up — it adds up.</p>
                <button className="btn-primary" onClick={resetCheckin}>New Check-in</button>
                <button className="btn-ghost" style={{ marginTop: 12 }} onClick={() => setTab("dashboard")}>View Dashboard</button>
              </div>
            )}

            {checkinState === "idle" && (() => {
              const PROMPTS = [
                {
                  label: "Progress",
                  question: <>Have you made progress towards any of your <em>goals</em>?</>,
                  placeholder: "e.g. Did strength training, went on a date, hit my macros…",
                  showGoals: true,
                },
                {
                  label: "Growth",
                  question: <>How have you <em>grown</em> or been challenged?</>,
                  placeholder: "e.g. Tackled a hard work problem, stepped outside my comfort zone…",
                  showGoals: false,
                },
                {
                  label: "Energy",
                  question: <>What has <em>energized</em> or drained you?</>,
                  placeholder: "e.g. Energized by a walk in the park, drained by back-to-back meetings…",
                  showGoals: false,
                },
              ];

              const p = PROMPTS[promptIdx];
              return (
                <div className="checkin-body">
                  <div className="prompt-indicator">
                    {PROMPTS.map((_, i) => (
                      <div key={i} className={`prompt-dot ${i < promptIdx ? "done" : i === promptIdx ? "active" : ""}`} />
                    ))}
                  </div>

                  <div className="prompt-label">{p.label}</div>
                  <h2 className="prompt-question display">{p.question}</h2>

                  {p.showGoals && goals.length > 0 && (
                    <div className="goals-reference">
                      <div className="goals-ref-label">Your goals</div>
                      {goals.map(g => (
                        <div key={g.id} className="goals-ref-item">
                          {BUCKETS.find(b => b.id === g.category)?.icon} {g.name}
                        </div>
                      ))}
                    </div>
                  )}

                  <textarea
                    className="checkin-textarea"
                    placeholder={p.placeholder}
                    value={answers[promptIdx]}
                    onChange={e => {
                      const a = [...answers];
                      a[promptIdx] = e.target.value;
                      setAnswers(a);
                    }}
                  />

                  <div className="prompt-nav">
                    <button
                      className="nav-arrow back"
                      disabled={promptIdx === 0}
                      onClick={() => setPromptIdx(i => i - 1)}
                    >←</button>

                    {promptIdx < 2 ? (
                      <button
                        className="nav-arrow forward"
                        onClick={() => setPromptIdx(i => i + 1)}
                      >→</button>
                    ) : (
                      <button
                        className="nav-arrow forward"
                        onClick={submitCheckin}
                        style={{ width: "auto", borderRadius: 24, padding: "0 20px", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}
                      >Submit ✦</button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* REPORTS */}
        {tab === "reports" && (
          <div className="reports-wrap">
            <div className="reports-header">
              <h1 className="reports-title display">Reports</h1>
              <p className="reports-subtitle">Monthly & quarterly insights</p>
            </div>

            <div className="reports-body">
              {reports.length === 0 ? (
                <div className="no-report-state">
                  <div className="no-report-icon">📊</div>
                  <h3 className="no-report-title display">No reports yet</h3>
                  <p className="no-report-text">Your first monthly report will generate automatically at the end of this month. Keep checking in!</p>
                </div>
              ) : (
                <>
                  <div className="period-selector">
                    {reports.map((r, i) => (
                      <button key={i} className={`period-pill ${i === 0 ? "active" : ""}`}>{r.period}</button>
                    ))}
                  </div>

                  {/* Executive Summary */}
                  <div className="report-card">
                    <div className="report-card-label">Executive Summary</div>
                    <div className="exec-summary-row">
                      <div className="exec-badge strength">
                        <div className="exec-badge-label">Strongest</div>
                        <div className="exec-badge-value">{reports[0].executive.strongest}</div>
                      </div>
                      <div className="exec-badge growth">
                        <div className="exec-badge-label">Needs focus</div>
                        <div className="exec-badge-value">{reports[0].executive.weakest}</div>
                      </div>
                    </div>
                    <div className="momentum-bar">
                      <span className="momentum-label">Overall momentum</span>
                      <span className="momentum-badge">↑ {reports[0].executive.momentum}</span>
                    </div>
                  </div>

                  {/* KPI Summary */}
                  <div className="report-card">
                    <div className="report-card-label">KPI Summary</div>
                    {reports[0].kpis.map((k, i) => (
                      <div className="kpi-summary-row" key={i}>
                        <div>
                          <div className="kpi-summary-name">{k.name}</div>
                          <div className="kpi-summary-meta">{k.actual}/{k.target} · {k.bucket}</div>
                        </div>
                        <div className="kpi-summary-pct" style={{ color: k.pct >= 80 ? "var(--forest)" : k.pct >= 50 ? "var(--gold)" : "var(--blush)" }}>
                          {k.pct}%
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Thematic Insights */}
                  <div className="report-card">
                    <div className="report-card-label">Thematic Insights</div>
                    {reports[0].insights.map((ins, i) => (
                      <div className="insight-item" key={i}>
                        <span className="insight-icon">{ins.icon}</span>
                        <span className="insight-text">{ins.text}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* BOTTOM NAV */}
        <div className="bottom-nav">
          {[
            { id: "dashboard", icon: "◉", label: "Home" },
            { id: "checkin", icon: "✦", label: "Check-In" },
            { id: "reports", icon: "◈", label: "Reports" },
          ].map(n => (
            <button key={n.id} className={`nav-item ${tab === n.id ? "active" : ""}`} onClick={() => { setTab(n.id); if (n.id === "checkin") resetCheckin(); }}>
              <span className="nav-icon">{n.icon}</span>
              <span className="nav-label">{n.label}</span>
              <div className="nav-dot" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
