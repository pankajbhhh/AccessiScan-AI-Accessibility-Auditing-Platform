import React from 'react';
import { Award, ShieldCheck, HelpCircle, AlertTriangle } from 'lucide-react';

const HeaderScoreCard = ({ score, totalViolations, passes, incomplete }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Violations</p>
          <p className="text-xs text-gray-400 mb-2">Issues to fix</p>
          <h3 className="text-4xl font-bold text-red-600">{totalViolations}</h3>
        </div>
        <AlertTriangle className="h-10 w-10 text-gray-200" />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Passes</p>
          <p className="text-xs text-gray-400 mb-2">Successful checks</p>
          <h3 className="text-4xl font-bold text-green-600">{passes || 0}</h3>
        </div>
        <ShieldCheck className="h-10 w-10 text-gray-200" />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Incomplete</p>
          <p className="text-xs text-gray-400 mb-2">Needs review</p>
          <h3 className="text-4xl font-bold text-orange-500">{incomplete || 0}</h3>
        </div>
        <HelpCircle className="h-10 w-10 text-gray-200" />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Health Score</p>
          <p className="text-xs text-gray-400 mb-2">Weighted rating</p>
          <h3 className="text-4xl font-bold text-orange-400">{score}</h3>
        </div>
        <Award className="h-10 w-10 text-gray-200" />
      </div>
    </div>
  );
};

export default HeaderScoreCard;
