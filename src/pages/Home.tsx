import type { FC } from 'react';
import { Link } from 'react-router-dom';

const Home: FC = () => {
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
              <i className="fas fa-dragon text-2xl" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
            </div>
            <h1 className="text-[20px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>Labubu潮玩</h1>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-search" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
          </div>
        </header>

        <main className="flex flex-col pr-6 pl-6">
          {/* Banner */}
          <div className="relative w-full h-[180px] mt-4 mb-6 rounded-3xl overflow-hidden">
            <img src="https://static-dev.paraflowcontent.com/public/resource/image/174aa162-5c06-47a7-b060-c68f4576bc82.jpeg"
                 alt="Labubu最新限量版潮玩系列"
                 className="w-full h-full object-cover" />
            <div className="absolute bottom-4 left-0 flex justify-center w-full">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(163, 136, 238, 1)' }}></div>
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(255, 255, 255, 1)', opacity: '70%' }}></div>
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(255, 255, 255, 1)', opacity: '70%' }}></div>
              </div>
            </div>
          </div>

          {/* New Products */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>新品速递</h2>
              <a href="#" className="flex items-center text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                <span>查看全部</span>
                <i className="fas fa-chevron-right text-xs ml-1"></i>
              </a>
            </div>
            
            <div className="overflow-x-auto flex gap-4 pb-2">
              {/* Product Card 1 */}
              <div className="min-w-[140px] rounded-3xl overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
                <div className="w-[140px] h-[140px] overflow-hidden">
                  <img src="https://static-dev.paraflowcontent.com/public/resource/image/e7c6142a-d9eb-4150-8706-3a0959a2977e.jpeg"
                       alt="粉色限量版Labubu玩偶"
                       className="w-full h-full object-cover" />
                </div>
                <div className="pt-3 pr-3 pb-3 pl-3">
                  <h3 className="text-[14px] font-medium mb-1 overflow-hidden text-ellipsis whitespace-nowrap" 
                      style={{ color: 'rgba(61, 57, 72, 1)' }}>粉色限量Labubu</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>¥299</span>
                    <div className="text-[10px] text-white rounded-full pr-2 pl-2"
                         style={{ 
                           backgroundColor: 'rgba(163, 136, 238, 1)', 
                           paddingTop: '2px', 
                           paddingBottom: '2px' 
                         }}>抢购中</div>
                  </div>
                </div>
              </div>

              {/* Product Card 2 */}
              <div className="min-w-[140px] rounded-3xl overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
                <div className="w-[140px] h-[140px] overflow-hidden">
                  <img src="https://static-dev.paraflowcontent.com/public/resource/image/590c9e65-5640-4f62-a1a0-88c2a54d2a05.jpeg"
                       alt="蓝色限量版Labubu玩偶"
                       className="w-full h-full object-cover" />
                </div>
                <div className="pt-3 pr-3 pb-3 pl-3">
                  <h3 className="text-[14px] font-medium mb-1 overflow-hidden text-ellipsis whitespace-nowrap" 
                      style={{ color: 'rgba(61, 57, 72, 1)' }}>蓝水晶Labubu</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>¥349</span>
                    <div className="text-[10px] text-white rounded-full pr-2 pl-2"
                         style={{ 
                           backgroundColor: 'rgba(255, 143, 171, 1)', 
                           paddingTop: '2px', 
                           paddingBottom: '2px' 
                         }}>预约</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hot Series */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>热门系列</h2>
              <Link to="/draw-box-list" className="flex items-center text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                <span>查看全部</span>
                <i className="fas fa-chevron-right text-xs ml-1"></i>
              </Link>
            </div>

            {/* Series Card - Space Adventure */}
            <Link to="/draw-box" className="block rounded-3xl overflow-hidden mb-4" 
                  style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
              <div className="w-full h-[200px] overflow-hidden">
                <img src="https://static-dev.paraflowcontent.com/public/resource/image/4664fd00-424b-4ff8-80a8-90920af38429.jpeg"
                     alt="太空探险系列Labubu"
                     className="w-full h-full object-cover" />
              </div>
              <div className="pt-4 pr-4 pb-4 pl-4">
                <h3 className="text-[16px] font-medium mb-1" style={{ color: 'rgba(61, 57, 72, 1)' }}>太空探险系列</h3>
                <p className="text-[12px] mb-3" style={{ color: 'rgba(122, 120, 129, 1)' }}>限量发售1000个，跨界宇宙探索主题</p>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>¥599起</span>
                  <button className="pt-2 pr-4 pb-2 pl-4 rounded-2xl text-[12px]"
                          style={{ backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)' }}>
                    立即查看
                  </button>
                </div>
              </div>
            </Link>
          </div>
        </main>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col mt-6">
        <nav className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6" 
             style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          <Link to="/" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-house" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
            </div>
            <span className="mt-1 text-[12px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>首页</span>
          </Link>
          <Link to="/draw-box-list" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-gift" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <span className="mt-1 text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>抽盒</span>
          </Link>
          <Link to="/profile" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-user" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <span className="mt-1 text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>我的</span>
          </Link>
        </nav>
        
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

export default Home;