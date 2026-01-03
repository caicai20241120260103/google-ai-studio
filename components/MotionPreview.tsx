
import React, { useState, useEffect } from 'react';

interface Props {
  type: string;
}

const MotionPreview: React.FC<Props> = ({ type }) => {
  const [key, setKey] = useState(0);

  const replay = () => setKey(prev => prev + 1);

  const renderPreview = () => {
    switch (type) {
      case 'counter':
        return <CounterPreview key={key} />;
      case 'text-slide':
        return <TextSlidePreview key={key} />;
      case 'bar-growth':
        return <BarGrowthPreview key={key} />;
      case 'mask-push':
        return <MaskPushPreview key={key} />;
      case 'camera-zoom':
        return <CameraZoomPreview key={key} />;
      case 'shape-trim':
        return <ShapeTrimPreview key={key} />;
      case 'slide-transition':
        return <SlideTransitionPreview key={key} />;
      case 'tracking':
        return <TrackingPreview key={key} />;
      case 'logo-anim':
        return <LogoAnimPreview key={key} />;
      case 'pie-chart':
        return <PieChartPreview key={key} />;
      case 'mg-elements':
        return <MGElementsPreview key={key} />;
      default:
        return <div className="text-slate-500">预览不可用</div>;
    }
  };

  return (
    <div className="relative w-full aspect-video bg-slate-900 rounded-xl overflow-hidden border border-slate-700 shadow-2xl group">
      <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-mono text-purple-400 border border-purple-500/30">
        LIVE PREVIEW
      </div>
      <button 
        onClick={replay}
        className="absolute top-4 right-4 z-10 p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-600 shadow-lg"
        title="Replay Animation"
      >
        <i className="fas fa-redo-alt"></i>
      </button>
      <div className="flex items-center justify-center h-full w-full">
        {renderPreview()}
      </div>
    </div>
  );
};

// Sub-components for specific animations

const CounterPreview = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = 100;
    const duration = 1500;
    const startTime = Date.now();
    
    const update = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      setCount(Math.floor(easeProgress * end));
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }, []);
  return <div className="text-7xl font-bold font-mono text-white tabular-nums drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">{count}%</div>;
};

const TextSlidePreview = () => (
  <div className="flex flex-col items-center gap-4 overflow-hidden py-10">
    <div className="animate-[slideIn_0.8s_ease-out_forwards] translate-y-full opacity-0 text-4xl font-black tracking-tighter">
      主标题滑入效果
    </div>
    <div className="animate-[fadeIn_1s_ease-out_1s_forwards] opacity-0 text-xl text-purple-400">
       <span className="bg-purple-600/20 px-2 py-0.5 rounded border border-purple-500/30">关键</span> 词高亮强调
    </div>
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes slideIn { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    `}} />
  </div>
);

const BarGrowthPreview = () => (
  <div className="flex items-end gap-6 h-48">
    {[60, 100, 40, 85, 55].map((h, i) => (
      <div 
        key={i} 
        className="w-12 bg-gradient-to-t from-purple-700 to-indigo-400 rounded-t-lg origin-bottom transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] animate-[barGrow_1.2s_ease-out_forwards] scale-y-0"
        style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
      />
    ))}
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes barGrow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
    `}} />
  </div>
);

const MaskPushPreview = () => (
  <div className="relative w-full h-full">
    <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
      <p className="text-slate-600 text-sm">Background Layer</p>
    </div>
    <div className="absolute inset-0 bg-indigo-600 animate-[maskPush_2s_infinite_alternate] overflow-hidden flex items-center justify-center">
       <div className="text-3xl font-bold whitespace-nowrap">MASK REVEAL CONTENT</div>
    </div>
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes maskPush { 
        0% { clip-path: inset(0 100% 0 0); }
        50%, 100% { clip-path: inset(0 0 0 0); }
      }
    `}} />
  </div>
);

const CameraZoomPreview = () => (
  <div className="w-full h-full flex items-center justify-center overflow-hidden">
    <div className="relative w-64 h-64 animate-[cameraPush_4s_infinite_alternate] flex items-center justify-center">
      <img src="https://picsum.photos/400/400?random=1" className="w-full h-full object-cover rounded-xl shadow-2xl border-2 border-white/20" alt="Sample" />
      <div className="absolute inset-0 ring-4 ring-white/10 rounded-xl"></div>
    </div>
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes cameraPush { 
        0% { transform: scale(0.8) translateZ(0); }
        100% { transform: scale(1.8) translateZ(100px); }
      }
    `}} />
  </div>
);

const ShapeTrimPreview = () => (
  <svg viewBox="0 0 200 200" className="w-64 h-64">
    <circle 
      cx="100" cy="100" r="80" 
      fill="none" 
      stroke="#a855f7" 
      strokeWidth="8" 
      strokeDasharray="502" 
      strokeDashoffset="502"
      className="animate-[drawCircle_2s_ease-in-out_infinite_alternate]"
    />
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes drawCircle { 
        from { stroke-dashoffset: 502; }
        to { stroke-dashoffset: 0; }
      }
    `}} />
  </svg>
);

const SlideTransitionPreview = () => (
  <div className="relative w-full h-full overflow-hidden flex">
    <div className="shrink-0 w-full h-full bg-slate-800 flex items-center justify-center animate-[slideScene_4s_infinite] transition-all duration-700">
       <div className="text-2xl font-bold">SCENE A</div>
    </div>
    <div className="shrink-0 w-full h-full bg-indigo-900 flex items-center justify-center animate-[slideScene_4s_infinite] transition-all duration-700">
       <div className="text-2xl font-bold">SCENE B</div>
    </div>
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes slideScene { 
        0%, 40% { transform: translateX(0); }
        50%, 90% { transform: translateX(-100%); }
        100% { transform: translateX(-100%); }
      }
    `}} />
  </div>
);

const TrackingPreview = () => (
  <div className="relative w-full h-full bg-slate-950 flex items-center justify-center overflow-hidden">
    <div className="w-12 h-12 bg-white rounded-full animate-[movePoint_4s_infinite_alternate]"></div>
    <div className="absolute animate-[movePoint_4s_infinite_alternate] mt-[-60px] ml-16 flex flex-col items-start">
      <div className="w-px h-10 bg-white/40 mb-1"></div>
      <div className="bg-white text-black text-xs px-2 py-1 rounded font-bold whitespace-nowrap">
        TRACKED OBJECT V1.0
      </div>
    </div>
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes movePoint { 
        0% { transform: translate(-80px, 40px); }
        50% { transform: translate(60px, -60px); }
        100% { transform: translate(80px, 20px); }
      }
    `}} />
  </div>
);

const LogoAnimPreview = () => (
  <div className="flex flex-col items-center gap-6">
    <div className="w-24 h-24 relative flex items-center justify-center">
      <div className="absolute inset-0 border-4 border-white/20 rounded-2xl animate-[spin_10s_linear_infinite]"></div>
      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg animate-[logoBounce_1s_ease-out_infinite_alternate] shadow-[0_0_30px_rgba(168,85,247,0.5)]"></div>
    </div>
    <div className="overflow-hidden">
      <div className="text-2xl font-black tracking-widest animate-[logoText_2s_ease-out_infinite_alternate]">BRAND LOGO</div>
    </div>
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes logoBounce { from { transform: scale(0.8) rotate(45deg); } to { transform: scale(1.1) rotate(45deg); } }
      @keyframes logoText { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    `}} />
  </div>
);

const PieChartPreview = () => (
  <div className="w-64 h-64 relative">
    <svg viewBox="0 0 100 100" className="rotate-[-90deg]">
      <circle 
        cx="50" cy="50" r="40" 
        fill="transparent" stroke="#1e293b" strokeWidth="15" 
      />
      <circle 
        cx="50" cy="50" r="40" 
        fill="transparent" stroke="#8b5cf6" strokeWidth="15" 
        strokeDasharray="251.2" 
        strokeDashoffset="251.2"
        className="animate-[drawPie_2s_ease-out_forwards]"
        style={{ strokeDashoffset: '75.36' }} /* 70% growth */
      />
    </svg>
    <div className="absolute inset-0 flex items-center justify-center font-bold text-2xl">70%</div>
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes drawPie { from { stroke-dashoffset: 251.2; } to { stroke-dashoffset: 75.36; } }
    `}} />
  </div>
);

const MGElementsPreview = () => (
  <div className="relative w-full h-full">
    {[...Array(10)].map((_, i) => (
      <div 
        key={i}
        className="absolute w-2 h-2 rounded-full bg-white animate-[float_3s_infinite]"
        style={{
          left: `${Math.random() * 80 + 10}%`,
          top: `${Math.random() * 80 + 10}%`,
          animationDelay: `${Math.random() * 2}s`,
          opacity: Math.random()
        }}
      />
    ))}
    <div className="absolute inset-0 flex items-center justify-center">
       <div className="w-24 h-24 border-2 border-purple-500 rounded-full animate-ping opacity-20"></div>
       <div className="w-16 h-16 border-2 border-indigo-400 rounded rotate-45 animate-pulse"></div>
    </div>
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes float { 
        0%, 100% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-20px) scale(1.5); }
      }
    `}} />
  </div>
);

export default MotionPreview;
