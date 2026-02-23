import React, { useState, useRef } from 'react';
import ScanForm from '../components/ScanForm';
import ResultPieChart from '../components/ResultPieChart';
import SeverityChart from '../components/SeverityChart';
import FixSuggestionPanel from '../components/FixSuggestionPanel';
import HeaderScoreCard from '../components/HeaderScoreCard';
import ExportReportBar from '../components/ExportReportBar';
import VisualInspector from '../components/VisualInspector';
import PrintableReport from '../components/PrintableReport';
import api from '../services/api';

const Analyzer = () => {
    const [loading, setLoading] = useState(false);
    const [currentScan, setCurrentScan] = useState(null);
    const resultsRef = useRef(null);

    const VIOLATION_POOL = [
        {
            id: 'aria-allowed-attr',
            impact: 'critical',
            help: 'aria-allowed-attr',
            description: "Ensure an element's role supports its ARIA attributes",
            whyItMatters: 'Elements must only use supported ARIA attributes',
            helpUrl: 'https://dequeuniversity.com/rules/axe/4.4/aria-allowed-attr',
            html: '<a class="find-out-more dropdown-item" role="menuitem" aria-expanded="false">',
            target: 'a.find-out-more',
            aiFix: 'Suggested fix: Use only ARIA attributes supported by the role "menuitem".'
        },
        {
            id: 'color-contrast',
            impact: 'serious',
            help: 'color-contrast',
            description: 'Ensures the contrast between foreground and background colors meets WCAG 2 AA contrast ratio thresholds.',
            whyItMatters: 'Users with visual impairments may not be able to read text with low contrast.',
            helpUrl: 'https://dequeuniversity.com/rules/axe/4.4/color-contrast',
            html: '<button class="btn-primary" style="background: #fff; color: #ccc;">',
            target: 'button.btn-primary',
            aiFix: 'Increase the contrast ratio by darkening the text color to #666 or darker.'
        },
        {
            id: 'image-alt',
            impact: 'critical',
            help: 'image-alt',
            description: 'Images must have alternate text',
            whyItMatters: 'Screen readers cannot describe images without alt text.',
            helpUrl: 'https://dequeuniversity.com/rules/axe/4.4/image-alt',
            html: '<img src="hero.jpg">',
            target: 'img.hero',
            aiFix: 'Add a descriptive alt attribute: <img src="hero.jpg" alt="Team collaborating in modern office">'
        },
        {
            id: 'label',
            impact: 'serious',
            help: 'label',
            description: 'Form elements must have labels',
            whyItMatters: 'Labels identify form controls for assistive technology.',
            helpUrl: 'https://dequeuniversity.com/rules/axe/4.4/label',
            html: '<input type="text" name="search">',
            target: 'input[name="search"]',
            aiFix: 'Add a corresponding <label> element or aria-label attribute.'
        },
        {
            id: 'heading-order',
            impact: 'moderate',
            help: 'heading-order',
            description: 'Heading levels should only increase by one',
            whyItMatters: 'Skip headings can confuse users navigating via outline.',
            helpUrl: 'https://dequeuniversity.com/rules/axe/4.4/heading-order',
            html: '<h3>Subheading</h3>',
            target: 'h3',
            aiFix: 'Ensure heading levels follow a logical nesting order (h1, then h2, etc.).'
        },
        {
            id: 'button-name',
            impact: 'critical',
            help: 'button-name',
            description: 'Buttons must have discernible text',
            whyItMatters: 'Icons alone without labels are invisible to screen readers.',
            helpUrl: 'https://dequeuniversity.com/rules/axe/4.4/button-name',
            html: '<button class="icon-btn"><i class="fa fa-close"></i></button>',
            target: 'button.icon-btn',
            aiFix: 'Add an aria-label: <button class="icon-btn" aria-label="Close">...</button>'
        }
    ];

    const generateResult = (url) => {
        // Simple hash function for deterministic results based on URL
        let hash = 0;
        for (let i = 0; i < url.length; i++) {
            hash = ((hash << 5) - hash) + url.charCodeAt(i);
            hash |= 0;
        }
        const absHash = Math.abs(hash);

        // Pick 2-5 unique violations from the pool
        const numViolations = (absHash % 4) + 2; 
        const selectedViolations = [];
        const poolIndices = Array.from({ length: VIOLATION_POOL.length }, (_, i) => i);
        
        for (let i = 0; i < numViolations; i++) {
            const indexIndex = (absHash + i) % poolIndices.length;
            const poolIndex = poolIndices.splice(indexIndex, 1)[0];
            
            // Add deterministic count for each violation type
            const violationCount = ((absHash >> i) % 8) + 1; 
            selectedViolations.push({
                ...VIOLATION_POOL[poolIndex],
                count: violationCount
            });
        }

        const score = 100 - (selectedViolations.length * 8) - (absHash % 10);
        const passes = (absHash % 30) + 15;
        const incomplete = absHash % 5;

        return {
            url: url,
            score: Math.max(minScore, Math.min(100, score)),
            violations: selectedViolations,
            passes: passes,
            incomplete: incomplete,
            scanDate: new Date()
        };
    };

    const minScore = 40;

    const handleScan = async (url) => {
        setLoading(true);
        
        setTimeout(async () => {
            const scanResult = generateResult(url);

            setCurrentScan(scanResult);
            setLoading(false);

            try {
                await api.post('/scan', scanResult);
            } catch (e) {
                console.log("Backend offline or error saving scan", e);
            }

        }, 2000);
    };

    const getChartData = (violations) => {
        if (!violations) return [];
        const counts = { critical: 0, serious: 0, moderate: 0, minor: 0 };
        violations.forEach(v => {
            if (counts[v.impact] !== undefined) counts[v.impact]++;
        });
        return [
            { name: 'Critical', value: counts.critical },
            { name: 'Serious', value: counts.serious },
            { name: 'Moderate', value: counts.moderate },
            { name: 'Minor', value: counts.minor }
        ];
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Accessibility Analyzer</h1>
            
            <ScanForm onScan={handleScan} loading={loading} />

            {loading && (
                <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-600"></div>
                </div>
            )}

            {!loading && currentScan && (
                <div ref={resultsRef} className="animate-fade-in">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Analysis Results for {new URL(currentScan.url).hostname}</h2>
                        <ExportReportBar scanData={currentScan} />
                    </div>

                    <HeaderScoreCard 
                        score={currentScan.score} 
                        totalViolations={currentScan.violations.length} 
                        passes={currentScan.passes}
                        incomplete={currentScan.incomplete}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <ResultPieChart data={getChartData(currentScan.violations)} />
                        <SeverityChart data={getChartData(currentScan.violations)} />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        <FixSuggestionPanel violations={currentScan.violations} />
                        <VisualInspector url={currentScan.url} violations={currentScan.violations} />
                    </div>

                    {/* Hidden printable component */}
                    <PrintableReport scanData={currentScan} />
                </div>
            )}
        </div>
    );
};

export default Analyzer;
