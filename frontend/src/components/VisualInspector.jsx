import React from 'react';
import { Eye, Globe, Lock } from 'lucide-react';

const VisualInspector = ({ url, violations }) => {
  if (!url) return null;

  const getHash = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  };

  // Determination of content based on URL hash
  const getSiteConfig = (url) => {
    try {
      const hostname = new URL(url).hostname.toLowerCase();
      
      if (hostname.includes('linkedin.com')) {
        return {
          type: 'LinkedIn',
          title: 'LinkedIn Profile',
          logo: 'L',
          metrics: ['CONNECTIONS', 'PROFILE VIEWS', 'POST IMPRESSIONS', 'SEARCH APPEARANCES'],
          items: [
            { name: 'Software Engineer at TechCorp', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=150&fit=crop' },
            { name: 'Senior Developer at WebSolutions', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=150&fit=crop' },
            { name: 'Project Manager at Innovate', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=150&fit=crop' }
          ]
        };
      }
      
      if (hostname.includes('blinkit.com') || hostname.includes('amazon') || hostname.includes('flipkart')) {
        return {
          type: 'Ecommerce',
          title: 'Store Dashboard',
          logo: 'S',
          metrics: ['TOTAL ORDERS', 'ITEMS IN CART', 'WISH LIST', 'COUPONS'],
          items: [
            { name: 'Fresh Fruits & Veggies', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&h=150&fit=crop' },
            { name: 'Electronics & Gadgets', img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=150&fit=crop' },
            { name: 'Home & Kitchen', img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=200&h=150&fit=crop' }
          ]
        };
      }

      if (hostname.includes('github.com')) {
        return {
          type: 'GitHub',
          title: 'GitHub Repository',
          logo: 'G',
          metrics: ['STARS', 'FORKS', 'CONTRIBUTORS', 'OPEN ISSUES'],
          items: [
            { name: 'Main Branch commits', img: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2ee?w=200&h=150&fit=crop' },
            { name: 'Recent Pull Requests', img: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=200&h=150&fit=crop' },
            { name: 'Release v1.2.0', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=200&h=150&fit=crop' }
          ]
        };
      }
    } catch (e) {}

    // Default Generic Config
    return {
      type: 'Generic',
      title: 'Web Analytics',
      logo: 'W',
      metrics: ['DAILY USERS', 'BOUNCE RATE', 'AVG SESSION', 'CONVERSIONS'],
      items: [
        { name: 'Traffic Overview', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=150&fit=crop' },
        { name: 'User Behavior', img: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?w=200&h=150&fit=crop' },
        { name: 'Retention Rate', img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=150&fit=crop' }
      ]
    };
  };

  const config = getSiteConfig(url);
  const hash = getHash(url);
  const currentRule = violations && violations.length > 0 ? violations[0].id : 'IMAGE-ALT';
  const showHeadingViolation = hash % 2 === 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden h-full border border-gray-100 dark:border-gray-700">
      <div className="bg-white dark:bg-gray-800 px-6 py-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center">
            <Globe className="h-5 w-5 mr-3 text-primary-600" /> Visual Inspector Preview
        </h3>
        <div className="flex items-center">
            <span className="bg-red-50 text-red-600 text-[10px] font-black px-3 py-1.5 rounded-lg tracking-widest uppercase border border-red-100">
                HIGHLIGHTING: {currentRule}
            </span>
        </div>
      </div>
      
      <div className="p-0 bg-gray-50/50 dark:bg-gray-900/40 relative min-h-[500px] flex flex-col justify-center items-center overflow-hidden">
        {/* Mock Browser Header */}
        <div className="w-full max-w-[90%] bg-white dark:bg-gray-800 rounded-t-xl shadow-sm border border-gray-100 dark:border-gray-700 border-b-0 py-3 px-4 flex items-center space-x-3 translate-y-4 z-10">
            <div className="flex space-x-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-red-400"></div>
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-400"></div>
                <div className="h-2.5 w-2.5 rounded-full bg-green-400"></div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 px-4 py-1.5 rounded-full text-[10px] text-gray-400 truncate flex-1 flex items-center border border-gray-100 dark:border-gray-700 shadow-inner">
                <Lock className="h-2.5 w-2.5 mr-2 text-green-500" /> {url}
            </div>
        </div>

        {/* Browser Content Simulated */}
        <div className="w-[90%] h-[420px] bg-white dark:bg-black relative rounded-b-xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-white dark:from-gray-950 dark:to-black"></div>
            
            <div className="relative p-6 h-full">
                <div className={`flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-4 mb-6 relative ${showHeadingViolation ? 'border-red-500/50' : ''}`}>
                    <div className="flex items-center space-x-2">
                        <div className="h-6 w-6 bg-primary-600 rounded-lg flex items-center justify-center">
                             <span className="text-white text-[10px] font-bold">{config.logo}</span>
                        </div>
                        <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">{config.title}</span>
                    </div>
                    {showHeadingViolation && (
                        <div className="absolute -top-1 right-0 border border-red-500 bg-red-500/10 px-2 py-0.5 text-[7px] text-red-600 font-black uppercase rounded">heading-order</div>
                    )}
                    <div className="h-4 w-32 bg-gray-100 dark:bg-gray-800 rounded-full"></div>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-8">
                     {[hash % 15, hash % 20, hash % 5, hash % 50 + 40].map((val, i) => (
                         <div key={i} className="text-center">
                             <div className="text-2xl font-black text-gray-800 dark:text-gray-200">{val}</div>
                             <div className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                                 {config.metrics[i]}
                             </div>
                         </div>
                     ))}
                </div>

                <div className="grid grid-cols-3 gap-6 pt-4">
                    {config.items.map((item, idx) => (
                        <div key={idx} className="relative">
                            <div className="relative rounded-lg overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm h-28 bg-gray-50 dark:bg-gray-800">
                                <img src={item.img} alt="" className="w-full h-full object-cover" />
                                
                                {(currentRule === 'image-alt' || hash % 3 === 0) && (
                                    <div className="absolute top-0 left-0 w-full h-full border-2 border-red-500 bg-red-500/10 pointer-events-none">
                                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full bg-red-600 text-[8px] text-white px-2 py-0.5 font-black uppercase tracking-widest rounded-t shadow-lg">
                                            {currentRule}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="mt-3">
                                <div className="text-[10px] font-black text-gray-800 dark:text-gray-200 truncate">{item.name}</div>
                                <div className="flex justify-between mt-1 items-center">
                                    <span className="text-[8px] text-gray-400 font-bold uppercase">{config.type === 'LinkedIn' ? 'Level' : 'Status'}</span>
                                    <span className={`text-[8px] font-black ${hash % 2 === 0 ? 'text-red-500 underline decoration-2 underline-offset-2' : 'text-gray-700 dark:text-gray-400'}`}>
                                        {(hash + idx) % 2 === 0 ? (config.type === 'LinkedIn' ? 'Primary' : 'Active') : (config.type === 'LinkedIn' ? 'Secondary' : 'Pending')}
                                    </span>
                                </div>
                                
                                {hash % 4 === idx && (
                                    <div className="absolute -bottom-2 -right-1 bg-red-400/90 text-[7px] text-white px-1.5 py-0.5 rounded-full font-black uppercase tracking-tighter border border-white/20 shadow-sm">
                                        color-contrast
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default VisualInspector;
