import React from "react";

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

    .font-display { font-family: 'Space Grotesk', sans-serif; }
    .font-body { font-family: 'Inter', sans-serif; }
    .font-data { font-family: 'JetBrains Mono', monospace; }

    @keyframes scanline {
      0% { transform: translateY(-100%); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(2200%); opacity: 0; }
    }
    .scan-line {
      position: absolute; left: 0; right: 0; height: 2px;
      background: linear-gradient(90deg, transparent, #818cf8, transparent);
      animation: scanline 1.6s ease-in-out infinite;
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .anim-fade-up { animation: fadeUp 0.35s ease-out both; }
    @keyframes drawerIn {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }
    .anim-drawer { animation: drawerIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) both; }
    @keyframes modalIn {
      from { opacity: 0; transform: translateY(10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .anim-modal { animation: modalIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) both; }
    @keyframes ringFill {
      from { stroke-dashoffset: 251; }
    }
    .anim-ring { animation: ringFill 1s cubic-bezier(0.16, 1, 0.3, 1) both; }
    @keyframes pulseSoft {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.55; }
    }
    .anim-pulse-soft { animation: pulseSoft 1.4s ease-in-out infinite; }
    @keyframes toastIn {
      from { opacity: 0; transform: translateY(10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .anim-toast { animation: toastIn 0.25s ease-out both; }
    @keyframes checklistIn {
      from { opacity: 0; transform: translateX(-6px); }
      to { opacity: 1; transform: translateX(0); }
    }
    .anim-checklist { animation: checklistIn 0.3s ease-out both; }
    @keyframes bubbleIn {
      from { opacity: 0; transform: translateY(6px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .anim-bubble { animation: bubbleIn 0.28s ease-out both; }
    @keyframes dotBounce {
      0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
      30% { transform: translateY(-4px); opacity: 1; }
    }
    .dot-bounce { animation: dotBounce 1.1s ease-in-out infinite; }
    @keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #94a3b8; border-radius: 8px; }
  `}</style>
);


export default GlobalStyle;
