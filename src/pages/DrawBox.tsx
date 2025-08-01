import type { FC } from 'react';
import { useState } from 'react';

interface ProbabilityItem {
  name: string;
  rarity: string;
  probability: number;
  color: string;
}

const DrawBox: FC = () => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [result, setResult] = useState<ProbabilityItem | null>(null);
  const [showResult, setShowResult] = useState(false);

  const probabilities: ProbabilityItem[] = [
    { name: '太空船长', rarity: '稀有', probability: 5, color: 'rgba(255, 143, 171, 1)' },
    { name: '星际探险家', rarity: '限定', probability: 15, color: 'rgba(123, 204, 248, 1)' },
    { name: '星球守护者', rarity: '普通', probability: 30, color: 'rgba(130, 224, 170, 1)' },
    { name: '银河旅行者', rarity: '普通', probability: 50, color: 'rgba(255, 217, 102, 1)' },
  ];

  const handleDraw = () => {
    setIsDrawing(true);
    setResult(null);
    setShowResult(false);

    // 模拟抽盒动画延迟
    setTimeout(() => {
      // 简单的概率计算
      const random = Math.random() * 100;
      let cumulativeProbability = 0;
      
      for (const item of probabilities) {
        cumulativeProbability += item.probability;
        if (random <= cumulativeProbability) {
          setResult(item);
          break;
        }
      }
      
      setIsDrawing(false);
      setShowResult(true);
    }, 3000);
  };

  return (
    <div className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] flex relative flex-col justify-between w-[390px] min-h-[844px]" 
         style={{ lineHeight: 1.4, backgroundColor: 'rgba(247, 245, 252, 1)' }}>
      
      {/* Status Bar */}
      <div>
        <div className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium" 
             style={{ color: 'rgba(61, 57, 72, 1)' }}>
          <div>9:41</div>
          <div className="text-xs flex" style={{ gap: '6px' }}>
            <i className="fas fa-signal-perfect"></i>
            <i className="fas fa-wifi-strong"></i>
            <i className="fas fa-battery-three-quarters"></i>
          </div>
        </div>

        {/* Header */}
        <header className="flex justify-between items-center h-14 pr-6 pl-6" style={{ paddingTop: '6px', paddingBottom: '6px' }}>
          <div className="flex items-center">
            <div className="flex justify-center items-center w-8 h-8 mr-2">
              <i className="fas fa-chevron-left text-lg" style={{ color: 'rgba(61, 57, 72, 1)' }}></i>
            </div>
            <div>
              <h1 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>星际探险限定系列</h1>
              <p className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>Labubu太空探险家</p>
            </div>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-history" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
          </div>
        </header>

        <main className="flex flex-col pr-6 pl-6">
          {/* Probability Section */}
          <div className="mb-5 pt-4 pr-4 pb-4 pl-4 rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
            <h2 className="mb-3 text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>抽盒概率</h2>
            
            {probabilities.map((item, index) => (
              <div key={index} className="mb-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[14px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                    {item.name} ({item.rarity})
                  </span>
                  <span className="text-[12px] font-medium" style={{ color: item.color }}>
                    {item.probability}%
                  </span>
                </div>
                <div className="w-full h-[6px] rounded-[3px]" style={{ backgroundColor: 'rgba(241, 242, 246, 1)' }}>
                  <div className="h-[6px] rounded-[3px]" 
                       style={{ backgroundColor: item.color, width: `${item.probability}%` }}>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Draw Box Animation Area */}
          <div className={`flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-3xl ${showResult ? 'hidden' : ''}`}
               style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
            <div className="flex justify-center items-center w-[240px] h-[240px] mb-4">
              <img src="https://static-dev.paraflowcontent.com/public/resource/image/5f07d079-b3e0-45ba-835a-97e26bad6639.jpeg"
                   alt="彩色神秘盒子，星际主题的Labubu潮玩盒子，带有星星和宇宙元素装饰"
                   className={`w-[240px] h-[240px] object-cover ${isDrawing ? 'animate-bounce' : ''}`} />
            </div>
            <div className="text-center">
              <h3 className="mb-2 text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                {isDrawing ? '正在抽取中...' : '准备好开启你的太空探险了吗？'}
              </h3>
              <p className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                {isDrawing ? '请稍等，惊喜即将揭晓！' : '点击下方按钮，揭晓你的专属Labubu'}
              </p>
            </div>
          </div>

          {/* Result Section */}
          {showResult && result && (
            <div className="flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-3xl"
                 style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
              <div className="flex justify-center items-center w-[240px] h-[240px] mb-4">
                <img src="https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg"
                     alt="限定版太空Labubu玩偶"
                     className="w-[240px] h-[240px] object-cover animate-bounce" />
              </div>
              <div className="text-center mb-4">
                <div className="flex justify-center mb-1">
                  <span className="pr-2 pl-2 rounded-full text-[10px] text-white"
                        style={{ 
                          backgroundColor: result.color,
                          paddingTop: '2px',
                          paddingBottom: '2px'
                        }}>
                    {result.rarity}款
                  </span>
                </div>
                <h3 className="mb-1 text-[20px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                  恭喜！欧气爆发！
                </h3>
                <h4 className="mb-2 text-[16px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>
                  你获得了「{result.name}」
                </h4>
                <p className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                  全球限量发售，仅1000个
                </p>
              </div>
              <div className="flex gap-3">
                <button className="pt-2 pr-4 pb-2 pl-4 border border-solid rounded-2xl text-[14px] font-medium"
                        style={{ 
                          backgroundColor: 'rgba(255, 255, 255, 1)',
                          color: 'rgba(163, 136, 238, 1)',
                          borderColor: 'rgba(163, 136, 238, 1)'
                        }}>
                  加入收藏
                </button>
                <button className="pt-2 pr-4 pb-2 pl-4 rounded-2xl text-[14px] font-medium"
                        style={{ 
                          backgroundColor: 'rgba(163, 136, 238, 1)',
                          color: 'rgba(255, 255, 255, 1)'
                        }}>
                  立即寄出
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col mt-6">
        <div className="pr-6 pb-6 pl-6">
          <button 
            onClick={handleDraw}
            disabled={isDrawing}
            className="flex relative justify-center items-center w-full pt-4 pb-4 rounded-2xl text-[16px] font-medium overflow-hidden"
            style={{ 
              backgroundColor: 'rgba(163, 136, 238, 1)',
              color: 'rgba(255, 255, 255, 1)',
              opacity: isDrawing ? 0.7 : 1
            }}>
            <span style={{ zIndex: 10 }}>
              {isDrawing ? '抽取中...' : '立即抽取 ¥69'}
            </span>
          </button>
        </div>
        
        {/* Home Indicator */}
        <div className="flex justify-center items-center h-[34px]" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          <div className="w-[134px] h-[5px] rounded-[3px]" 
               style={{ backgroundColor: 'rgba(61, 57, 72, 1)', opacity: 0.2 }}>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrawBox;