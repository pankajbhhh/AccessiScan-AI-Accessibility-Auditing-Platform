import { useState } from 'react';
import { Download, Share2, Loader2 } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const ExportReportBar = ({ scanData }) => {
  const [generating, setGenerating] = useState(false);

  const handleExportPDF = async () => {
    if (generating) return;
    
    // Find the off-screen printable component
    const element = document.getElementById('printable-report');
    if (!element) {
        console.error("Printable report element not found");
        return;
    }

    try {
      setGenerating(true);
      console.log("Starting PDF generation for:", scanData.url);
      
      // Wait for any animations/renders to finish
      await new Promise(resolve => setTimeout(resolve, 1000));

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc) => {
            const clonedEl = clonedDoc.getElementById('printable-report');
            if (clonedEl) {
                clonedEl.classList.remove('hidden');
                clonedEl.style.display = 'block';
                clonedEl.style.visibility = 'visible';
            }
        }
      });

      console.log("Canvas captured successfully", canvas.width, "x", canvas.height);

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`accessibility-report-${new Date().getTime()}.pdf`);
      
      console.log("PDF saved successfully");
      setGenerating(false);
    } catch (err) {
      console.error("PDF Export ERROR:", err);
      alert("Failed to export PDF. Error: " + (err.message || "Unknown error"));
      setGenerating(false);
    }
  };

  const exportData = (data, format) => {
    let content = '';
    let type = '';
    let ext = '';
    
    if (format === 'json') {
      content = JSON.stringify(data, null, 2);
      type = 'application/json';
      ext = 'json';
    } else if (format === 'csv') {
      const headers = ['ID', 'Impact', 'Description', 'Target'];
      const rows = data.violations.map(v => [v.id, v.impact, v.description, v.target]);
      content = [headers, ...rows].map(e => e.join(",")).join("\n");
      type = 'text/csv';
      ext = 'csv';
    }
    
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `scan-data-${new Date().getTime()}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Accessibility Report',
                text: 'Check out this accessibility analysis report for ' + scanData.url,
                url: window.location.href
            });
        } catch (err) {
            console.error('Error sharing:', err);
        }
    } else {
        alert('Sharing is not supported on this browser.');
    }
  };

  return (
    <div className="flex flex-wrap justify-end gap-3 mb-6">
      <div className="flex bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 p-1">
        <button 
            onClick={handleExportPDF}
            disabled={generating}
            className={`flex items-center px-4 py-2 rounded-md text-sm font-bold transition ${
              generating 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200'
            }`}
        >
            {generating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Wait...
              </>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                PDF
              </>
            )}
        </button>
        <div className="w-[1px] bg-gray-100 dark:bg-gray-700 my-2"></div>
        <button 
            onClick={() => exportData(scanData, 'json')}
            className="flex items-center px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md text-sm font-bold text-gray-700 dark:text-gray-200 transition"
        >
            JSON
        </button>
        <div className="w-[1px] bg-gray-100 dark:bg-gray-700 my-2"></div>
        <button 
            onClick={() => exportData(scanData, 'csv')}
            className="flex items-center px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md text-sm font-bold text-gray-700 dark:text-gray-200 transition"
        >
            CSV
        </button>
      </div>

      <button 
        onClick={handleShare}
        className="flex items-center px-6 py-2 bg-primary-600 border border-transparent rounded-lg text-sm font-bold text-white hover:bg-primary-700 shadow-md shadow-primary-500/20 transition"
      >
        <Share2 className="h-4 w-4 mr-2" />
        Share
      </button>
    </div>
  );
};

export default ExportReportBar;
