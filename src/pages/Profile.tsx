import type { FC } from 'react';
import { Link } from 'react-router-dom';

const Profile: FC = () => {
  const collections = [
    {
      name: '粉色限量Labubu',
      date: '2023/03/12',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/742d0a9d-1d4d-4f3f-abbb-4693f5b7a2b6.jpeg'
    },
    {
      name: '蓝水晶Labubu',
      date: '2023/05/20',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/93b0cfc2-0b40-43c4-9128-565360d2936e.jpeg'
    },
    {
      name: '南瓜Labubu',
      date: '2023/10/31',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/cc7b983e-9def-4cdd-a152-0cd135935f28.jpeg'
    }
  ];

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

        {/* User Profile Section */}
        <div className="pt-4 pr-6 pb-4 pl-6 rounded-br-3xl rounded-bl-3xl" 
             style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden">
              <img src="https://static-dev.paraflowcontent.com/public/resource/image/ca986930-0cfc-47d5-a855-d97a2409ba4f.jpeg"
                   alt="微笑的年轻亚洲女孩"
                   className="w-full h-full object-cover" />
            </div>
            <div className="grow shrink basis-0">
              <div className="flex items-center gap-2">
                <h1 className="text-[20px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>小迷糊</h1>
                <div className="text-[12px] text-white rounded-full pr-2 pl-2"
                     style={{ 
                       backgroundColor: 'rgba(241, 242, 246, 1)', 
                       color: 'rgba(122, 120, 129, 1)',
                       paddingTop: '2px', 
                       paddingBottom: '2px' 
                     }}>UID: 890345</div>
              </div>
              <p className="mt-1 text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                收藏了 {collections.length} 个 Labubu
              </p>
            </div>
            <button className="flex justify-center items-center w-8 h-8">
              <i className="fas fa-gear text-xl" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </button>
          </div>
          <button className="flex justify-center items-center gap-2 w-full mt-4 pt-3 pb-3 rounded-2xl text-[14px] font-medium"
                  style={{ 
                    backgroundColor: 'rgba(241, 242, 246, 1)', 
                    color: 'rgba(61, 57, 72, 1)' 
                  }}>
            <i className="fas fa-pen-to-square" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            <span>编辑个人资料</span>
          </button>
        </div>

        {/* My Collection */}
        <div className="mt-6 pr-6 pl-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>我的 Labubu 收藏</h2>
            <a href="#" className="flex items-center text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
              <span>全部</span>
              <i className="fas fa-chevron-right text-xs ml-1"></i>
            </a>
          </div>
          
          <div className="overflow-x-auto flex gap-4 pb-2">
            {collections.map((item, index) => (
              <div key={index} className="min-w-[140px] rounded-3xl overflow-hidden" 
                   style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
                <div className="w-[140px] h-[140px] overflow-hidden">
                  <img src={item.image}
                       alt={item.name}
                       className="w-full h-full object-cover" />
                </div>
                <div className="pt-3 pr-3 pb-3 pl-3">
                  <h3 className="text-[14px] font-medium mb-1 overflow-hidden text-ellipsis whitespace-nowrap" 
                      style={{ color: 'rgba(61, 57, 72, 1)' }}>
                    {item.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <div className="text-[10px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                      {item.date} 获得
                    </div>
                    <button className="flex justify-center items-center w-6 h-6">
                      <i className="fas fa-share-nodes" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Function Menu */}
        <div className="mt-6 pr-6 pl-6">
          <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
            <a href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4 border-b border-solid"
               style={{ borderColor: 'rgba(241, 242, 246, 1)' }}>
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl"
                     style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }}>
                  <i className="fas fa-box text-lg" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
                </div>
                <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>订单管理</span>
              </div>
              <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
            </a>

            <a href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4 border-b border-solid"
               style={{ borderColor: 'rgba(241, 242, 246, 1)' }}>
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl"
                     style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }}>
                  <i className="fas fa-map-marker-alt text-lg" style={{ color: 'rgba(255, 143, 171, 1)' }}></i>
                </div>
                <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>收货地址</span>
              </div>
              <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
            </a>

            <a href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4 border-b border-solid"
               style={{ borderColor: 'rgba(241, 242, 246, 1)' }}>
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl"
                     style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }}>
                  <i className="fas fa-ticket text-lg" style={{ color: 'rgba(255, 217, 102, 1)' }}></i>
                </div>
                <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>我的优惠券</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2 text-[12px]" style={{ color: 'rgba(163, 136, 238, 1)' }}>2张未使用</span>
                <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
              </div>
            </a>

            <a href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4">
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl"
                     style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }}>
                  <i className="fas fa-headset text-lg" style={{ color: 'rgba(123, 204, 248, 1)' }}></i>
                </div>
                <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>客服与帮助</span>
              </div>
              <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
            </a>
          </div>
        </div>

        {/* Community Section */}
        <div className="mt-6 pr-6 pl-6">
          <div className="relative pt-4 pr-4 pb-4 pl-4 rounded-3xl overflow-hidden"
               style={{ backgroundColor: 'rgba(163, 136, 238, 1)' }}>
            <div className="relative" style={{ zIndex: 10 }}>
              <h3 className="mb-1 text-[16px] font-medium" style={{ color: 'rgba(255, 255, 255, 1)' }}>
                加入Labubu社区
              </h3>
              <p className="mb-3 text-[12px]" 
                 style={{ opacity: '80%', color: 'rgba(255, 255, 255, 1)' }}>
                分享你的收藏，认识更多爱好者
              </p>
              <button className="pt-2 pr-4 pb-2 pl-4 rounded-2xl text-[12px] font-medium"
                      style={{ backgroundColor: 'rgba(255, 255, 255, 1)', color: 'rgba(163, 136, 238, 1)' }}>
                立即加入
              </button>
            </div>
            <div className="absolute right-0 bottom-0">
              <img src="https://static-dev.paraflowcontent.com/public/resource/image/174c7472-5252-4a66-8264-d5268fe26258.jpeg"
                   alt="一群可爱的Labubu玩偶聚在一起"
                   style={{ opacity: '60%' }} />
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="mt-6 mb-6 pr-6 pl-6">
          <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
            <a href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4 border-b border-solid"
               style={{ borderColor: 'rgba(241, 242, 246, 1)' }}>
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl"
                     style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }}>
                  <i className="fas fa-sliders-h text-lg" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
                </div>
                <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>设置</span>
              </div>
              <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
            </a>

            <a href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4 border-b border-solid"
               style={{ borderColor: 'rgba(241, 242, 246, 1)' }}>
              <div className="flex items-center">
                <div className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl"
                     style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }}>
                  <i className="fas fa-shield-blank text-lg" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
                </div>
                <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>隐私政策</span>
              </div>
              <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
            </a>

            <a href="#" className="flex justify-center items-center pt-4 pr-4 pb-4 pl-4">
              <span className="text-[14px]" style={{ color: 'rgba(231, 76, 60, 1)' }}>退出登录</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col mt-6">
        <nav className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6" 
             style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          <Link to="/" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-house" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <span className="mt-1 text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>首页</span>
          </Link>
          <Link to="/draw-box-list" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-gift" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <span className="mt-1 text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>抽盒</span>
          </Link>
          <Link to="/profile" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-user" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
            </div>
            <span className="mt-1 text-[12px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>我的</span>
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

export default Profile;