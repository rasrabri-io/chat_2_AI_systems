import { useState, useRef, useEffect } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body, #root {
    background: #080910;
    color: #dde1f0;
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #2a2d3e; border-radius: 4px; }

  .nexus-root {
    min-height: 100vh;
    background: #080910;
    position: relative;
    overflow-x: hidden;
  }

  /* ── GRID BACKGROUND ── */
  .grid-bg {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image:
      linear-gradient(rgba(108,99,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(108,99,255,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .glow-blob {
    position: fixed; border-radius: 50%; filter: blur(120px); pointer-events: none; z-index: 0;
  }
  .glow-1 { width: 500px; height: 500px; background: rgba(108,99,255,0.12); top: -150px; left: -100px; }
  .glow-2 { width: 400px; height: 400px; background: rgba(0,212,170,0.08); bottom: -100px; right: -80px; }

  /* ── NAV ── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 2.5rem;
    height: 64px;
    background: rgba(8,9,16,0.8);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .nav-logo {
    font-family: 'Syne', sans-serif;
    font-weight: 800; font-size: 22px;
    background: linear-gradient(135deg, #a78bfa, #34d399);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    letter-spacing: -0.5px;
  }
  .nav-links { display: flex; align-items: center; gap: 2rem; }
  .nav-link {
    font-size: 14px; color: #8890a4; cursor: pointer;
    transition: color 0.2s; font-weight: 400;
    background: none; border: none; font-family: inherit;
  }
  .nav-link:hover { color: #dde1f0; }
  .nav-cta {
    padding: 8px 20px; border-radius: 8px;
    background: rgba(108,99,255,0.15); border: 1px solid rgba(108,99,255,0.4);
    color: #a78bfa; font-size: 14px; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-weight: 500;
    transition: all 0.2s;
  }
  .nav-cta:hover { background: rgba(108,99,255,0.25); border-color: rgba(108,99,255,0.7); }

  /* ── LANDING ── */
  .landing { position: relative; z-index: 1; }

  .hero {
    min-height: 100vh;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    text-align: center;
    padding: 8rem 2rem 4rem;
  }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 14px; border-radius: 100px;
    border: 1px solid rgba(52,211,153,0.3);
    background: rgba(52,211,153,0.06);
    font-size: 12px; color: #34d399;
    font-family: 'DM Mono', monospace;
    margin-bottom: 2rem;
    letter-spacing: 0.05em;
  }
  .hero-badge span { width: 6px; height: 6px; border-radius: 50%; background: #34d399; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }

  .hero-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.8rem, 6vw, 5.5rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -2px;
    margin-bottom: 1.5rem;
    color: #eef0f8;
  }
  .hero-title .accent-v {
    background: linear-gradient(135deg, #a78bfa 0%, #6c63ff 50%, #34d399 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .hero-subtitle {
    font-size: 18px; color: #8890a4; max-width: 560px;
    line-height: 1.7; margin-bottom: 2.5rem; font-weight: 300;
  }
  .hero-actions { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; justify-content: center; }
  .btn-primary {
    padding: 14px 28px; border-radius: 10px;
    background: linear-gradient(135deg, #6c63ff, #8b5cf6);
    border: none; color: #fff;
    font-size: 15px; font-weight: 500;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: all 0.2s; letter-spacing: -0.2px;
    box-shadow: 0 4px 24px rgba(108,99,255,0.3);
  }
  .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 32px rgba(108,99,255,0.4); }
  .btn-secondary {
    padding: 14px 28px; border-radius: 10px;
    background: transparent; border: 1px solid rgba(255,255,255,0.1);
    color: #dde1f0; font-size: 15px; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-weight: 400;
    transition: all 0.2s;
  }
  .btn-secondary:hover { border-color: rgba(255,255,255,0.2); background: rgba(255,255,255,0.03); }

  /* ── PROVIDER MARQUEE ── */
  .providers-section {
    padding: 3rem 0; border-top: 1px solid rgba(255,255,255,0.05);
    border-bottom: 1px solid rgba(255,255,255,0.05);
    overflow: hidden;
  }
  .providers-label { text-align: center; font-size: 12px; color: #8890a4; font-family: 'DM Mono', monospace; letter-spacing: 0.1em; margin-bottom: 1.5rem; }
  .marquee { display: flex; gap: 2rem; animation: scroll-x 20s linear infinite; width: max-content; }
  @keyframes scroll-x { from{transform:translateX(0)} to{transform:translateX(-50%)} }
  .provider-chip {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 20px; border-radius: 100px;
    border: 1px solid rgba(255,255,255,0.07);
    background: rgba(255,255,255,0.03);
    white-space: nowrap;
  }
  .provider-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .provider-name { font-size: 14px; color: #8890a4; font-weight: 400; }

  /* ── HOW IT WORKS ── */
  .section { padding: 6rem 2rem; position: relative; z-index: 1; }
  .section-label { font-family: 'DM Mono', monospace; font-size: 11px; color: #6c63ff; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 1rem; }
  .section-title { font-family: 'Syne', sans-serif; font-size: clamp(1.8rem, 3vw, 2.8rem); font-weight: 700; color: #eef0f8; letter-spacing: -1px; margin-bottom: 1rem; }
  .section-sub { color: #8890a4; font-size: 16px; max-width: 520px; line-height: 1.7; font-weight: 300; }

  .arch-diagram {
    margin: 3rem auto; max-width: 720px;
    padding: 2rem;
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 16px;
  }
  .arch-row { display: flex; align-items: center; justify-content: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem; }
  .arch-node {
    padding: 10px 18px; border-radius: 8px;
    font-size: 13px; font-family: 'DM Mono', monospace;
    border: 1px solid; display: flex; align-items: center; gap: 8px;
  }
  .arch-node.user { background: rgba(52,211,153,0.08); border-color: rgba(52,211,153,0.3); color: #34d399; }
  .arch-node.nexus { background: rgba(108,99,255,0.15); border-color: rgba(108,99,255,0.5); color: #a78bfa; padding: 14px 28px; font-size: 15px; font-weight: 500; }
  .arch-node.provider { background: rgba(255,255,255,0.03); border-color: rgba(255,255,255,0.1); color: #8890a4; font-size: 12px; }
  .arch-arrow { color: #2a2d3e; font-size: 20px; }
  .arch-divider { width: 100%; border: none; border-top: 1px dashed rgba(255,255,255,0.06); margin: 1rem 0; }

  /* ── MODELS GRID ── */
  .models-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1rem; margin-top: 2.5rem; max-width: 960px; }
  .model-card {
    padding: 1.25rem; border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.06);
    background: rgba(255,255,255,0.02);
    transition: all 0.2s; cursor: default;
    position: relative; overflow: hidden;
  }
  .model-card:hover { border-color: rgba(255,255,255,0.12); background: rgba(255,255,255,0.04); transform: translateY(-2px); }
  .model-card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem; }
  .model-pill { font-size: 10px; font-family: 'DM Mono', monospace; padding: 3px 8px; border-radius: 4px; }
  .model-pill.free { background: rgba(52,211,153,0.12); color: #34d399; border: 1px solid rgba(52,211,153,0.25); }
  .model-pill.pro { background: rgba(251,191,36,0.1); color: #fbbf24; border: 1px solid rgba(251,191,36,0.25); }
  .model-name { font-size: 15px; font-weight: 500; color: #eef0f8; margin-bottom: 4px; }
  .model-provider { font-size: 12px; color: #8890a4; font-family: 'DM Mono', monospace; }
  .model-stripe { position: absolute; top: 0; left: 0; height: 2px; width: 100%; }

  /* ── PRICING ── */
  .pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; margin-top: 2.5rem; max-width: 900px; }
  .pricing-card {
    padding: 2rem; border-radius: 16px;
    border: 1px solid rgba(255,255,255,0.06);
    background: rgba(255,255,255,0.02);
    transition: all 0.2s;
  }
  .pricing-card.featured { border-color: rgba(108,99,255,0.4); background: rgba(108,99,255,0.06); }
  .pricing-card-badge { font-size: 11px; font-family: 'DM Mono', monospace; color: #a78bfa; margin-bottom: 1rem; letter-spacing: 0.1em; }
  .pricing-card-name { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 700; color: #eef0f8; margin-bottom: 0.5rem; }
  .pricing-card-price { font-size: 36px; font-weight: 700; color: #eef0f8; font-family: 'Syne', sans-serif; margin-bottom: 1.5rem; }
  .pricing-card-price span { font-size: 16px; color: #8890a4; font-family: 'DM Sans', sans-serif; font-weight: 300; }
  .pricing-feature { display: flex; align-items: center; gap: 10px; font-size: 14px; color: #8890a4; padding: 6px 0; }
  .pricing-feature .check { color: #34d399; }
  .pricing-btn {
    width: 100%; margin-top: 1.5rem; padding: 12px;
    border-radius: 8px; font-size: 14px; font-weight: 500;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: all 0.2s;
  }
  .pricing-btn.free-btn { background: transparent; border: 1px solid rgba(255,255,255,0.12); color: #dde1f0; }
  .pricing-btn.free-btn:hover { background: rgba(255,255,255,0.05); }
  .pricing-btn.pro-btn { background: linear-gradient(135deg, #6c63ff, #8b5cf6); border: none; color: #fff; box-shadow: 0 4px 20px rgba(108,99,255,0.25); }
  .pricing-btn.pro-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 28px rgba(108,99,255,0.4); }

  /* ── CHAT INTERFACE ── */
  .chat-root {
    display: flex; height: 100vh; position: relative; z-index: 1;
  }

  /* Sidebar */
  .sidebar {
    width: 280px; flex-shrink: 0;
    background: rgba(12,13,20,0.95);
    border-right: 1px solid rgba(255,255,255,0.05);
    display: flex; flex-direction: column;
    padding: 1rem 0;
    overflow-y: auto;
  }
  .sidebar-logo {
    padding: 0.75rem 1.25rem 1.25rem;
    font-family: 'Syne', sans-serif; font-weight: 800; font-size: 20px;
    background: linear-gradient(135deg, #a78bfa, #34d399);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    display: flex; align-items: center; gap: 8px; cursor: pointer;
  }
  .sidebar-section-label {
    font-size: 10px; font-family: 'DM Mono', monospace;
    color: #4a4f66; letter-spacing: 0.15em; text-transform: uppercase;
    padding: 0.5rem 1.25rem; margin-top: 0.5rem;
  }
  .model-option {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 1.25rem; cursor: pointer;
    transition: background 0.15s; border-radius: 0;
    border-left: 2px solid transparent;
  }
  .model-option:hover { background: rgba(255,255,255,0.03); }
  .model-option.active { background: rgba(108,99,255,0.08); border-left-color: #6c63ff; }
  .model-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .model-opt-info { flex: 1; min-width: 0; }
  .model-opt-name { font-size: 13px; color: #dde1f0; font-weight: 400; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .model-opt-provider { font-size: 11px; color: #4a4f66; font-family: 'DM Mono', monospace; }
  .model-opt-badge { font-size: 9px; font-family: 'DM Mono', monospace; padding: 2px 6px; border-radius: 3px; }
  .model-opt-badge.free { background: rgba(52,211,153,0.1); color: #34d399; border: 1px solid rgba(52,211,153,0.2); }
  .model-opt-badge.pro { background: rgba(251,191,36,0.08); color: #fbbf24; border: 1px solid rgba(251,191,36,0.2); }

  .sidebar-footer {
    margin-top: auto; padding: 1rem 1.25rem;
    border-top: 1px solid rgba(255,255,255,0.05);
  }
  .sidebar-footer-text { font-size: 11px; color: #4a4f66; font-family: 'DM Mono', monospace; }

  /* Main chat area */
  .chat-main {
    flex: 1; display: flex; flex-direction: column;
    min-width: 0; background: #080910;
  }
  .chat-header {
    padding: 1rem 1.5rem;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    display: flex; align-items: center; gap: 12px;
    background: rgba(8,9,16,0.8); backdrop-filter: blur(8px);
  }
  .chat-header-model { display: flex; align-items: center; gap: 8px; }
  .chat-header-name { font-size: 14px; font-weight: 500; color: #eef0f8; }
  .chat-header-provider { font-size: 12px; color: #8890a4; font-family: 'DM Mono', monospace; }
  .chat-header-back {
    margin-left: auto; font-size: 13px; color: #8890a4;
    cursor: pointer; padding: 6px 12px;
    border: 1px solid rgba(255,255,255,0.07); border-radius: 6px;
    background: transparent; font-family: 'DM Sans', sans-serif;
    transition: all 0.2s;
  }
  .chat-header-back:hover { background: rgba(255,255,255,0.03); color: #dde1f0; }

  /* Messages */
  .messages-area { flex: 1; overflow-y: auto; padding: 2rem 1.5rem; display: flex; flex-direction: column; gap: 1.5rem; }

  .msg-row { display: flex; gap: 12px; max-width: 800px; width: 100%; }
  .msg-row.user { flex-direction: row-reverse; margin-left: auto; }

  .msg-avatar {
    width: 32px; height: 32px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 600; flex-shrink: 0;
    font-family: 'DM Mono', monospace;
  }
  .msg-avatar.user-av { background: rgba(108,99,255,0.2); color: #a78bfa; border: 1px solid rgba(108,99,255,0.3); }
  .msg-avatar.ai-av { background: rgba(52,211,153,0.15); color: #34d399; border: 1px solid rgba(52,211,153,0.25); }

  .msg-bubble { flex: 1; min-width: 0; }
  .msg-meta { font-size: 11px; color: #4a4f66; font-family: 'DM Mono', monospace; margin-bottom: 6px; }
  .msg-row.user .msg-meta { text-align: right; }
  .msg-content {
    padding: 12px 16px; border-radius: 12px;
    font-size: 14px; line-height: 1.75; color: #dde1f0;
    word-break: break-word;
  }
  .msg-row.user .msg-content {
    background: rgba(108,99,255,0.12);
    border: 1px solid rgba(108,99,255,0.2);
    border-radius: 12px 4px 12px 12px;
  }
  .msg-row.assistant .msg-content {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 4px 12px 12px 12px;
  }

  /* Typing indicator */
  .typing-dots { display: flex; gap: 4px; align-items: center; padding: 4px 0; }
  .typing-dot { width: 6px; height: 6px; border-radius: 50%; background: #34d399; animation: typing 1.2s infinite; }
  .typing-dot:nth-child(2) { animation-delay: 0.2s; }
  .typing-dot:nth-child(3) { animation-delay: 0.4s; }
  @keyframes typing { 0%,100%{opacity:0.3;transform:translateY(0)} 50%{opacity:1;transform:translateY(-3px)} }

  /* Empty state */
  .empty-state { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; padding: 2rem; }
  .empty-icon { font-size: 48px; opacity: 0.2; }
  .empty-title { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; color: #eef0f8; }
  .empty-sub { font-size: 14px; color: #4a4f66; text-align: center; max-width: 320px; line-height: 1.6; }
  .empty-suggestions { display: flex; flex-direction: column; gap: 8px; width: 100%; max-width: 400px; margin-top: 0.5rem; }
  .suggestion-chip {
    padding: 10px 16px; border-radius: 8px;
    border: 1px solid rgba(255,255,255,0.07);
    background: rgba(255,255,255,0.02);
    font-size: 13px; color: #8890a4; cursor: pointer;
    transition: all 0.2s; text-align: left;
    font-family: 'DM Sans', sans-serif;
  }
  .suggestion-chip:hover { border-color: rgba(108,99,255,0.3); color: #dde1f0; background: rgba(108,99,255,0.05); }

  /* Input area */
  .input-area {
    padding: 1rem 1.5rem 1.5rem;
    border-top: 1px solid rgba(255,255,255,0.05);
    background: rgba(8,9,16,0.8); backdrop-filter: blur(8px);
  }
  .input-wrap {
    display: flex; gap: 10px; align-items: flex-end;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 12px; padding: 10px 12px;
    transition: border-color 0.2s;
  }
  .input-wrap:focus-within { border-color: rgba(108,99,255,0.4); }
  .chat-input {
    flex: 1; background: transparent; border: none; outline: none;
    color: #dde1f0; font-size: 14px; font-family: 'DM Sans', sans-serif;
    resize: none; min-height: 24px; max-height: 150px;
    line-height: 1.6;
  }
  .chat-input::placeholder { color: #4a4f66; }
  .send-btn {
    width: 34px; height: 34px; border-radius: 8px; flex-shrink: 0;
    background: linear-gradient(135deg, #6c63ff, #8b5cf6);
    border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s; color: white; font-size: 16px;
  }
  .send-btn:hover { transform: scale(1.05); }
  .send-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
  .input-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; }
  .input-footer-text { font-size: 11px; color: #4a4f66; font-family: 'DM Mono', monospace; }
  .model-selected-chip {
    display: flex; align-items: center; gap: 6px;
    font-size: 11px; font-family: 'DM Mono', monospace; color: #8890a4;
  }

  /* ── FOOTER ── */
  .landing-footer {
    padding: 3rem 2rem;
    border-top: 1px solid rgba(255,255,255,0.05);
    text-align: center; position: relative; z-index: 1;
  }
  .footer-logo {
    font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px;
    background: linear-gradient(135deg, #a78bfa, #34d399);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    margin-bottom: 0.5rem;
  }
  .footer-text { font-size: 13px; color: #4a4f66; font-family: 'DM Mono', monospace; }
`;

const MODELS = [
  { id: "gemini-flash", name: "Gemini Flash", provider: "Google", tier: "free", color: "#4285F4", desc: "Fast & efficient" },
  { id: "claude-haiku", name: "Claude Haiku", provider: "Anthropic", tier: "free", color: "#CC785C", desc: "Quick responses" },
  { id: "gpt-3.5", name: "GPT-3.5 Turbo", provider: "OpenAI", tier: "free", color: "#10a37f", desc: "Reliable classic" },
  { id: "mistral-7b", name: "Mistral 7B", provider: "Mistral AI", tier: "free", color: "#FF7000", desc: "Open weights" },
  { id: "claude-sonnet", name: "Claude Sonnet 4", provider: "Anthropic", tier: "pro", color: "#CC785C", desc: "Balanced power" },
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI", tier: "pro", color: "#10a37f", desc: "Multimodal AI" },
  { id: "gemini-pro", name: "Gemini 1.5 Pro", provider: "Google", tier: "pro", color: "#4285F4", desc: "Advanced reasoning" },
  { id: "llama-70b", name: "Llama 3 70B", provider: "Meta", tier: "pro", color: "#0866FF", desc: "Open source" },
  { id: "deepseek-v3", name: "DeepSeek V3", provider: "DeepSeek", tier: "pro", color: "#a78bfa", desc: "Code specialist" },
  { id: "command-r", name: "Command R+", provider: "Cohere", tier: "pro", color: "#34d399", desc: "RAG optimized" },
];

const PROVIDERS = [
  ...MODELS.map(m => m),
  { name: "Grok 2", provider: "xAI", color: "#fff" },
  { name: "Falcon 40B", provider: "TII", color: "#f59e0b" },
];

const SUGGESTIONS = [
  "Write a Python function to parse JSON data",
  "Explain quantum computing in simple terms",
  "Help me draft a professional email to a client",
  "What are the key differences between REST and GraphQL?",
];

export default function NexusAI() {
  const [view, setView] = useState("landing");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState(MODELS[1]);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const autoResize = (e) => {
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 150) + "px";
  };

  const sendMessage = async (content) => {
    const text = content || input.trim();
    if (!text || loading) return;
    const userMsg = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are Nexus AI, an intelligent assistant. The user has selected the "${selectedModel.name}" model by ${selectedModel.provider}. Respond as this model would — concisely and helpfully. Keep responses clear and well-structured.`,
          messages: newMessages,
        }),
      });
      const data = await res.json();
      setMessages([...newMessages, {
        role: "assistant",
        content: data.content?.[0]?.text || "I couldn't generate a response.",
        model: selectedModel,
      }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "Connection error. Please try again.", model: selectedModel }]);
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="nexus-root">
        <div className="grid-bg" />
        <div className="glow-blob glow-1" />
        <div className="glow-blob glow-2" />

        {view === "landing" ? (
          <>
            {/* NAV */}
            <nav className="nav">
              <div className="nav-logo">⬡ Nexus</div>
              <div className="nav-links">
                <button className="nav-link" onClick={() => {}}>Models</button>
                <button className="nav-link" onClick={() => {}}>Pricing</button>
                <button className="nav-link" onClick={() => {}}>Docs</button>
                <button className="nav-cta" onClick={() => setView("chat")}>Launch App →</button>
              </div>
            </nav>

            <div className="landing">
              {/* HERO */}
              <section className="hero">
                <div className="hero-badge">
                  <span /> Live · 10+ AI models available
                </div>
                <h1 className="hero-title">
                  One Interface.<br />
                  <span className="accent-v">Every AI Model.</span>
                </h1>
                <p className="hero-subtitle">
                  Nexus bridges you to OpenAI, Anthropic, Google, Meta, Mistral and more — through a single intelligent chat layer. Switch models mid-conversation. Start free.
                </p>
                <div className="hero-actions">
                  <button className="btn-primary" onClick={() => setView("chat")}>Start chatting — it's free</button>
                  <button className="btn-secondary">View all models →</button>
                </div>
              </section>

              {/* PROVIDERS MARQUEE */}
              <div className="providers-section">
                <div className="providers-label">BRIDGING THE WORLD'S LEADING AI PROVIDERS</div>
                <div style={{ overflow: "hidden" }}>
                  <div className="marquee">
                    {[...PROVIDERS, ...PROVIDERS].map((p, i) => (
                      <div className="provider-chip" key={i}>
                        <div className="provider-dot" style={{ background: p.color }} />
                        <span className="provider-name">{p.provider} · {p.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* HOW IT WORKS */}
              <section className="section" style={{ maxWidth: "960px", margin: "0 auto" }}>
                <div className="section-label">Architecture</div>
                <h2 className="section-title">You talk to Nexus. Nexus talks to everyone.</h2>
                <p className="section-sub">No more managing API keys for 10 different providers. Nexus acts as your universal AI middleware layer.</p>

                <div className="arch-diagram">
                  <div className="arch-row">
                    <div className="arch-node user">👤 You</div>
                    <div className="arch-arrow">→</div>
                    <div className="arch-node nexus">⬡ Nexus Gateway</div>
                    <div className="arch-arrow">→</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {["OpenAI", "Anthropic", "Google", "Mistral", "Meta"].map(p => (
                        <div className="arch-node provider" key={p}>{p}</div>
                      ))}
                    </div>
                  </div>
                  <div style={{ textAlign: "center", marginTop: "1rem", font: "12px 'DM Mono'", color: "#4a4f66" }}>
                    Intelligent routing · Auth abstraction · Unified billing · Free tier included
                  </div>
                </div>
              </section>

              {/* MODELS */}
              <section className="section" style={{ maxWidth: "960px", margin: "0 auto" }}>
                <div className="section-label">Models</div>
                <h2 className="section-title">Pick the right model for every task.</h2>
                <p className="section-sub">Free models are available immediately. Pro unlocks frontier models.</p>
                <div className="models-grid">
                  {MODELS.map(m => (
                    <div className="model-card" key={m.id}>
                      <div className="model-stripe" style={{ background: m.color, opacity: 0.6 }} />
                      <div className="model-card-top">
                        <div className="model-provider">{m.provider}</div>
                        <div className={`model-pill ${m.tier}`}>{m.tier}</div>
                      </div>
                      <div className="model-name">{m.name}</div>
                      <div style={{ fontSize: "12px", color: "#4a4f66", marginTop: "4px" }}>{m.desc}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* PRICING */}
              <section className="section" style={{ maxWidth: "960px", margin: "0 auto" }}>
                <div className="section-label">Pricing</div>
                <h2 className="section-title">Start free. Scale when ready.</h2>
                <p className="section-sub">No credit card required for the free tier.</p>
                <div className="pricing-grid">
                  {[
                    {
                      name: "Free", price: "$0", badge: "FOREVER FREE", featured: false,
                      features: ["4 free AI models", "100 messages / day", "No API key needed", "Community support"],
                      btnClass: "free-btn", btnText: "Get started free",
                    },
                    {
                      name: "Pro", price: "$12", badge: "MOST POPULAR", featured: true,
                      features: ["All 10+ AI models", "Unlimited messages", "Priority routing", "API access", "Email support"],
                      btnClass: "pro-btn", btnText: "Upgrade to Pro",
                    },
                    {
                      name: "Teams", price: "$49", badge: "FOR ORGANIZATIONS", featured: false,
                      features: ["Everything in Pro", "5 team seats", "Shared workspaces", "Admin dashboard", "SLA support"],
                      btnClass: "free-btn", btnText: "Contact sales",
                    },
                  ].map(plan => (
                    <div className={`pricing-card ${plan.featured ? "featured" : ""}`} key={plan.name}>
                      <div className="pricing-card-badge">{plan.badge}</div>
                      <div className="pricing-card-name">{plan.name}</div>
                      <div className="pricing-card-price">{plan.price}<span>/month</span></div>
                      {plan.features.map(f => (
                        <div className="pricing-feature" key={f}><span className="check">✓</span>{f}</div>
                      ))}
                      <button
                        className={`pricing-btn ${plan.btnClass}`}
                        onClick={plan.name === "Free" ? () => setView("chat") : undefined}
                      >{plan.btnText}</button>
                    </div>
                  ))}
                </div>
              </section>

              <footer className="landing-footer">
                <div className="footer-logo">⬡ Nexus</div>
                <div className="footer-text">Universal AI Gateway · Built for everyone</div>
              </footer>
            </div>
          </>
        ) : (
          /* ── CHAT VIEW ── */
          <div className="chat-root">
            {/* Sidebar */}
            <div className="sidebar">
              <div className="sidebar-logo" onClick={() => setView("landing")}>⬡ Nexus</div>

              <div className="sidebar-section-label">Free Models</div>
              {MODELS.filter(m => m.tier === "free").map(m => (
                <div
                  key={m.id}
                  className={`model-option ${selectedModel.id === m.id ? "active" : ""}`}
                  onClick={() => setSelectedModel(m)}
                >
                  <div className="model-dot" style={{ background: m.color }} />
                  <div className="model-opt-info">
                    <div className="model-opt-name">{m.name}</div>
                    <div className="model-opt-provider">{m.provider}</div>
                  </div>
                  <div className="model-opt-badge free">free</div>
                </div>
              ))}

              <div className="sidebar-section-label">Pro Models</div>
              {MODELS.filter(m => m.tier === "pro").map(m => (
                <div
                  key={m.id}
                  className={`model-option ${selectedModel.id === m.id ? "active" : ""}`}
                  onClick={() => setSelectedModel(m)}
                  style={{ opacity: 0.6 }}
                  title="Upgrade to Pro"
                >
                  <div className="model-dot" style={{ background: m.color }} />
                  <div className="model-opt-info">
                    <div className="model-opt-name">{m.name}</div>
                    <div className="model-opt-provider">{m.provider}</div>
                  </div>
                  <div className="model-opt-badge pro">pro</div>
                </div>
              ))}

              <div className="sidebar-footer">
                <div className="sidebar-footer-text">Free tier · 100 msg/day</div>
              </div>
            </div>

            {/* Main */}
            <div className="chat-main">
              {/* Header */}
              <div className="chat-header">
                <div className="model-dot" style={{ background: selectedModel.color, width: 10, height: 10, borderRadius: "50%" }} />
                <div className="chat-header-model">
                  <div className="chat-header-name">{selectedModel.name}</div>
                  <div className="chat-header-provider">via {selectedModel.provider}</div>
                </div>
                <button className="chat-header-back" onClick={() => setView("landing")}>← Back to home</button>
              </div>

              {/* Messages */}
              <div className="messages-area">
                {messages.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">⬡</div>
                    <div className="empty-title">Ask anything</div>
                    <div className="empty-sub">You're chatting via <strong style={{ color: "#dde1f0" }}>{selectedModel.name}</strong> from {selectedModel.provider}. Switch models anytime from the sidebar.</div>
                    <div className="empty-suggestions">
                      {SUGGESTIONS.map(s => (
                        <button key={s} className="suggestion-chip" onClick={() => sendMessage(s)}>{s}</button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    {messages.map((msg, i) => (
                      <div key={i} className={`msg-row ${msg.role}`}>
                        <div className={`msg-avatar ${msg.role === "user" ? "user-av" : "ai-av"}`}>
                          {msg.role === "user" ? "U" : msg.model?.provider?.[0] || "AI"}
                        </div>
                        <div className="msg-bubble">
                          <div className="msg-meta">
                            {msg.role === "user" ? "You" : (msg.model?.name || selectedModel.name)}
                            {msg.role === "assistant" && <span style={{ opacity: 0.5 }}> · {msg.model?.provider}</span>}
                          </div>
                          <div className="msg-content" style={{ whiteSpace: "pre-wrap" }}>{msg.content}</div>
                        </div>
                      </div>
                    ))}
                    {loading && (
                      <div className="msg-row assistant">
                        <div className="msg-avatar ai-av">{selectedModel.provider[0]}</div>
                        <div className="msg-bubble">
                          <div className="msg-meta">{selectedModel.name}</div>
                          <div className="msg-content">
                            <div className="typing-dots">
                              <div className="typing-dot" />
                              <div className="typing-dot" />
                              <div className="typing-dot" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="input-area">
                <div className="input-wrap">
                  <textarea
                    ref={textareaRef}
                    className="chat-input"
                    placeholder={`Message ${selectedModel.name}...`}
                    value={input}
                    onChange={e => { setInput(e.target.value); autoResize(e); }}
                    onKeyDown={handleKeyDown}
                    rows={1}
                    disabled={loading}
                  />
                  <button className="send-btn" onClick={() => sendMessage()} disabled={!input.trim() || loading}>
                    ↑
                  </button>
                </div>
                <div className="input-footer">
                  <div className="input-footer-text">Enter to send · Shift+Enter for newline</div>
                  <div className="model-selected-chip">
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: selectedModel.color }} />
                    {selectedModel.name}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
