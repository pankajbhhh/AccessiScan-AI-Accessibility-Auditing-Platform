import React from 'react';
import SeverityChart from './SeverityChart';
import ResultPieChart from './ResultPieChart';

const PrintableReport = ({ scanData }) => {
  if (!scanData) return null;

  const getChartData = (violations) => {
    if (!violations) return [];
    const counts = { critical: 0, serious: 0, moderate: 0, minor: 0 };
    violations.forEach(v => {
        if (counts[v.impact] !== undefined) counts[v.impact]++;
    });
    return [
        { name: 'Critical', value: counts.critical || 0 },
        { name: 'Serious', value: counts.serious || 0 },
        { name: 'Moderate', value: counts.moderate || 0 },
        { name: 'Minor', value: counts.minor || 0 }
    ];
  };

  const chartData = getChartData(scanData.violations);

  return (
    <div 
        id="printable-report" 
        className="hidden" // Keep it hidden by default
        style={{ width: '794px', backgroundColor: '#ffffff', color: '#1f2937' }}
    >
      <div className="p-12 bg-white flex justify-between items-start border-b-2 border-primary-600 pb-8 mb-12">
        <div style={{ width: '100%', backgroundColor: '#ffffff' }}>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Accessibility Audit Report</h1>
          <p className="text-sm text-gray-500">Analysis for: <span className="text-primary-600 font-medium">{scanData.url}</span></p>
          <p className="text-xs text-gray-400 mt-1">Generated on: {new Date(scanData.scanDate).toLocaleString()}</p>
        </div>
        <div className="text-right">
            <div className="text-4xl font-black text-primary-600">AA</div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Compliance Level</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-12">
        <div className="border border-gray-100 rounded-2xl p-6 flex justify-between items-center shadow-sm">
            <div>
                <p className="text-xs font-bold text-gray-400 uppercase mb-4">Violations</p>
                <p className="text-4xl font-bold text-red-600">{scanData.violations.length}</p>
            </div>
            <div className="text-right">
                <p className="text-xs font-bold text-gray-400 uppercase mb-4">Passes</p>
                <p className="text-4xl font-bold text-green-600">{scanData.passes}</p>
            </div>
        </div>
        
        <div className="border border-gray-100 rounded-2xl p-6 flex justify-between items-center shadow-sm">
            <div>
                <p className="text-xs font-bold text-gray-400 uppercase mb-4">Incomplete</p>
                <p className="text-4xl font-bold text-orange-500">{scanData.incomplete}</p>
            </div>
            <div className="text-right">
                <p className="text-xs font-bold text-gray-400 uppercase mb-4">Health Score</p>
                <p className="text-4xl font-bold text-orange-400">{scanData.score}</p>
            </div>
        </div>
      </div>

      <div className="mb-12">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Violations Severity</h3>
        <div className="h-64 w-full border border-gray-100 rounded-2xl p-8 shadow-sm">
             <SeverityChart data={chartData} />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-6 font-mono">Detailed Violations Log</h3>
        <table className="w-full text-left border-collapse">
            <thead>
                <tr className="border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <th className="py-4">Rule ID</th>
                    <th className="py-4">Impact</th>
                    <th className="py-4">Description</th>
                </tr>
            </thead>
            <tbody>
                {scanData.violations.map((v, i) => (
                    <tr key={i} className="border-b border-gray-50">
                        <td className="py-4 text-xs font-mono font-bold text-primary-600">{v.id}</td>
                        <td className="py-4">
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                                v.impact === 'critical' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                            }`}>
                                {v.impact}
                            </span>
                        </td>
                        <td className="py-4 text-xs text-gray-600">{v.description}</td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
      
      <div className="mt-20 pt-8 border-t border-gray-100 text-center">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">© 2026 AccessiScan Pro - Confidential report</p>
      </div>
    </div>
  );
};

export default PrintableReport;
