import React from 'react';
import { Eye, Globe, Lock } from 'lucide-react';

const VisualInspector = ({ url, violations }) => {
  if (!url) return null;

  // Determination of content based on URL hash
  const getHash = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  };

  const hash = getHash(url);
  const currentRule = violations && violations.length > 0 ? violations[0].id : 'IMAGE-ALT';

  // Pool of recipes for dynamic selection
  const RECIPE_POOL = [
    { name: 'Chocolate Cake', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&h=150&fit=crop' },
    { name: "Mom's Spaghetti", img: 'https://images.unsplash.com/photo-1541014741259-df5290ce50fb?w=200&h=150&fit=crop' },
    { name: 'Filet Mignon', img: 'https://images.unsplash.com/photo-1546241072-48010ad28c2c?w=200&h=150&fit=crop' },
    { name: 'Fresh Salad', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=150&fit=crop' },
    { name: 'Sushi Platter', img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&h=150&fit=crop' },
    { name: 'Beef Burger', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=150&fit=crop' }
  ];

  // Pick 3 recipes based on hash
  const selectedRecipes = [];
  const tempPool = [...RECIPE_POOL];
  for (let i = 0; i < 3; i++) {
    const idx = (hash + i) % tempPool.length;
    selectedRecipes.push(tempPool.splice(idx, 1)[0]);
  }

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
                             <span className="text-white text-[10px] font-bold">R</span>
                        </div>
                        <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Recipe Dashboard</span>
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
                                 {['EGGS USED', 'RECIPES MADE', 'GREASE FIRES', 'YUMMINESS'][i]}
                             </div>
                         </div>
                     ))}
                </div>

                <div className="grid grid-cols-3 gap-6 pt-4">
                    {selectedRecipes.map((item, idx) => (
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
                                <div className="text-[10px] font-black text-gray-800 dark:text-gray-200">{item.name}</div>
                                <div className="flex justify-between mt-1 items-center">
                                    <span className="text-[8px] text-gray-400 font-bold uppercase">Difficulty</span>
                                    <span className={`text-[8px] font-black ${hash % 2 === 0 ? 'text-red-500 underline decoration-2 underline-offset-2' : 'text-gray-700 dark:text-gray-400'}`}>
                                        {(hash + idx) % 2 === 0 ? 'Beginner' : 'Expert'}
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
