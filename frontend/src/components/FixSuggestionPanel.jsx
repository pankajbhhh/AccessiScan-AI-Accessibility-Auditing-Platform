import React, { useState } from 'react';
import { AlertCircle, ChevronDown, ChevronUp, Sparkles, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FixSuggestionPanel = ({ violations }) => {
  const [expandedRow, setExpandedRow] = useState(null);

  if (!violations || violations.length === 0) return null;

  const toggleRow = (index) => {
    setExpandedRow(expandedRow === index ? null : index);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden h-full border border-gray-100 dark:border-gray-700">
      <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700 flex items-center">
        <div className="bg-red-50 dark:bg-red-900/30 p-2 rounded-lg mr-3">
            <AlertCircle className="h-5 w-5 text-red-500" />
        </div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Detailed Violations Log</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50/50 dark:bg-gray-900/30 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <th className="px-6 py-4">Rule</th>
              <th className="px-6 py-4">Impact</th>
              <th className="px-6 py-4 text-center">Elements</th>
              <th className="px-6 py-4 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
            {violations.map((violation, index) => (
              <React.Fragment key={index}>
                <tr 
                  onClick={() => toggleRow(index)}
                  className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors ${expandedRow === index ? 'bg-primary-50/30 dark:bg-primary-900/10' : ''}`}
                >
                  <td className="px-6 py-5">
                    <span className="font-mono text-xs font-bold text-gray-700 dark:text-gray-300">{violation.id}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      violation.impact === 'critical' ? 'bg-red-100 text-red-600 border border-red-200' :
                      violation.impact === 'serious' ? 'bg-orange-100 text-orange-600 border border-orange-200' :
                      'bg-yellow-100 text-yellow-600 border border-yellow-200'
                    }`}>
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {violation.impact}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="bg-gray-100 dark:bg-gray-800/50 px-3 py-1 rounded-full text-xs font-bold text-gray-400 border border-gray-100 dark:border-gray-700">
                        {violation.count || 1}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="text-gray-400 dark:text-gray-500 hover:text-primary-600 transition">
                      {expandedRow === index ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </button>
                  </td>
                </tr>
                
                <AnimatePresence>
                  {expandedRow === index && (
                    <motion.tr
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <td colSpan="4" className="px-6 py-6 bg-gray-50/50 dark:bg-gray-900/20 border-t border-gray-100 dark:border-gray-700">
                        <div className="grid grid-cols-1 gap-6">
                          <div>
                            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Issue Description</h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">{violation.description}</p>
                          </div>
                          
                          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                            <div className="flex justify-between items-center mb-4">
                              <h4 className="text-xs font-bold text-primary-600 flex items-center uppercase tracking-widest">
                                <Sparkles className="h-4 w-4 mr-2" /> AI Intelligence Fix
                              </h4>
                              <span className="text-[10px] text-gray-400 font-bold uppercase">v4.0.2</span>
                            </div>
                            
                            <div className="space-y-4">
                              <div className="bg-green-50/50 dark:bg-green-900/10 p-4 rounded-xl text-xs text-gray-700 dark:text-gray-300 relative group border border-green-100/50 dark:border-green-900/20">
                                <p className="leading-relaxed">{violation.aiFix}</p>
                                <button className="absolute top-3 right-3 text-primary-600 hover:text-primary-700 opacity-0 group-hover:opacity-100 transition">
                                  <Copy className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  )}
                </AnimatePresence>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FixSuggestionPanel;
