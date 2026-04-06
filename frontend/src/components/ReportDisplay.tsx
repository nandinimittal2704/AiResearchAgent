import React, { useEffect, useState, useMemo } from 'react';
import { FileText, Copy, Download, Share2, CheckCircle2, Brain, Edit3, Save, X, Sparkles } from 'lucide-react';
import mermaid from 'mermaid';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useResearch } from '../contexts/ResearchContext';

// SWOT Grid Component
const SWOTGrid: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [swotData, setSwotData] = useState<{
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  }>({ strengths: [], weaknesses: [], opportunities: [], threats: [] });

  useEffect(() => {
    // Parse the table content to extract SWOT data
    const parseSWOTTable = () => {
      const tableElement = document.createElement('div');
      tableElement.innerHTML = String(children);
      
      const rows = tableElement.querySelectorAll('tr');
      const data = {
        strengths: [] as string[],
        weaknesses: [] as string[],
        opportunities: [] as string[],
        threats: [] as string[]
      };

      rows.forEach((row, index) => {
        const cells = row.querySelectorAll('td, th');
        if (cells.length >= 2) {
          const firstCell = cells[0].textContent?.trim() || '';
          const secondCell = cells[1].textContent?.trim() || '';
          
          // Skip header rows and empty content
          if (firstCell.toLowerCase().includes('strengths') || firstCell.toLowerCase().includes('weaknesses')) {
            // First table (Strengths/Weaknesses)
            if (firstCell.toLowerCase().includes('strengths') && secondCell && !secondCell.includes('Weaknesses')) {
              data.strengths.push(secondCell);
            } else if (firstCell.toLowerCase().includes('weaknesses') && secondCell && !secondCell.includes('Strengths')) {
              data.weaknesses.push(secondCell);
            }
          } else if (firstCell.toLowerCase().includes('opportunities') || firstCell.toLowerCase().includes('threats')) {
            // Second table (Opportunities/Threats)
            if (firstCell.toLowerCase().includes('opportunities') && secondCell && !secondCell.includes('Threats')) {
              data.opportunities.push(secondCell);
            } else if (firstCell.toLowerCase().includes('threats') && secondCell && !secondCell.includes('Opportunities')) {
              data.threats.push(secondCell);
            }
          }
        }
      });

      setSwotData(data);
    };

    parseSWOTTable();
  }, [children]);

  return (
    <div className="my-16 grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Strengths */}
      <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <h3 className="text-2xl font-bold text-green-300 mb-4 flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          Strengths
        </h3>
        <ul className="space-y-3">
          {swotData.strengths.map((strength, index) => (
            <li key={index} className="text-green-100 text-lg leading-relaxed flex items-start gap-2">
              <span className="text-green-400 mt-1">•</span>
              {strength}
            </li>
          ))}
        </ul>
      </div>

      {/* Weaknesses */}
      <div className="bg-gradient-to-br from-red-600/20 to-pink-600/20 border border-red-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <h3 className="text-2xl font-bold text-red-300 mb-4 flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          Weaknesses
        </h3>
        <ul className="space-y-3">
          {swotData.weaknesses.map((weakness, index) => (
            <li key={index} className="text-red-100 text-lg leading-relaxed flex items-start gap-2">
              <span className="text-red-400 mt-1">•</span>
              {weakness}
            </li>
          ))}
        </ul>
      </div>

      {/* Opportunities */}
      <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <h3 className="text-2xl font-bold text-blue-300 mb-4 flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
          Opportunities
        </h3>
        <ul className="space-y-3">
          {swotData.opportunities.map((opportunity, index) => (
            <li key={index} className="text-blue-100 text-lg leading-relaxed flex items-start gap-2">
              <span className="text-blue-400 mt-1">•</span>
              {opportunity}
            </li>
          ))}
        </ul>
      </div>

      {/* Threats */}
      <div className="bg-gradient-to-br from-orange-600/20 to-yellow-600/20 border border-orange-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <h3 className="text-2xl font-bold text-orange-300 mb-4 flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
          Threats
        </h3>
        <ul className="space-y-3">
          {swotData.threats.map((threat, index) => (
            <li key={index} className="text-orange-100 text-lg leading-relaxed flex items-start gap-2">
              <span className="text-orange-400 mt-1">•</span>
              {threat}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

interface ReportDisplayProps {
  report: string;
  isVerified?: boolean;
  isLoading: boolean;
  onUpdate?: (newReport: string) => void;
}

const MermaidChart: React.FC<{ chart: string }> = ({ chart }) => {
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const id = useMemo(() => `mermaid-${Math.random().toString(36).substr(2, 9)}`, []);

  useEffect(() => {
    const renderChart = async () => {
      try {
        // Clean up the chart syntax if it has leading/trailing garbage
        let cleanChart = chart.trim()
          .replace(/^mermaid\s+/i, '')
          .replace(/^(graph TD|graph LR|pie|sequenceDiagram|gantt|classDiagram|stateDiagram|erDiagram|journey|gantt|requirementDiagram)/i, '$1');

        // Basic validation - check for common syntax errors
        if (cleanChart.includes('--') && !cleanChart.includes('-->')) {
          // Fix common syntax error: replace -- with -->
          cleanChart = cleanChart.replace(/--/g, '-->');
        }

        // Remove any problematic characters that might cause parsing issues
        cleanChart = cleanChart.replace(/[^\w\s\-\[\](){}.;:>A-Za-z0-9]/g, '');
        
        console.log('🔍 Attempting to render Mermaid chart:', cleanChart);
        
        const { svg } = await mermaid.render(id, cleanChart);
        setSvg(svg);
        setError(false);
        setErrorMessage('');
      } catch (err) {
        console.error('Mermaid render error:', err);
        setError(true);
        setErrorMessage(err instanceof Error ? err.message : 'Unknown error occurred');
      }
    };

    if (chart) {
      renderChart();
    }
  }, [chart, id]);

  if (error) {
    return (
      <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-xl">
        <div className="text-red-400 text-sm font-mono mb-2">
          Failed to render intelligence graph. Syntax error in Mermaid definition.
        </div>
        <div className="text-red-300 text-xs font-mono bg-black/20 p-3 rounded">
          Error: {errorMessage}
        </div>
        <div className="mt-3 text-red-400 text-xs">
          <strong>Raw diagram code:</strong>
          <pre className="mt-1 bg-black/20 p-2 rounded overflow-x-auto">
            {chart}
          </pre>
        </div>
      </div>
    );
  }

  return <div dangerouslySetInnerHTML={{ __html: svg }} className="w-full flex justify-center overflow-visible" />;
};

const ReportDisplay: React.FC<ReportDisplayProps> = ({ report, isVerified = true, isLoading, onUpdate }) => {
  const [isCopied, setIsCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedReport, setEditedReport] = useState(report);
  const { isChatOpen, setIsChatOpen } = useResearch();

  // Sync edited report when prop changes
  useEffect(() => {
    if (!isEditing) {
      setEditedReport(report);
    }
  }, [report, isEditing]);

  useEffect(() => {
    try {
      mermaid.initialize({
        startOnLoad: true,
        theme: 'dark',
        securityLevel: 'loose',
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: 16,
        flowchart: {
          useMaxWidth: true,
          htmlLabels: true,
          curve: 'basis'
        },
        themeVariables: {
          primaryColor: '#06b6d4',
          primaryTextColor: '#ffffff',
          primaryBorderColor: '#3b82f6',
          lineColor: '#3b82f6',
          secondaryColor: '#1e293b',
          tertiaryColor: '#0f172a',
          background: '#020617',
          mainBkg: '#0f172a',
          secondBkg: '#1e293b'
        }
      });
      console.log('✅ Mermaid initialized successfully');
    } catch (err) {
      console.error('❌ Failed to initialize Mermaid:', err);
    }
  }, []);

  // Clean the report text but preserve markdown structure
  const cleanReportText = (text: string): string => {
    if (!text) return '';
    
    // 1. Initial cleanup of common garbage and separators
    let cleaned = text
      .replace(/Confidence Score:.*?(?:\n|$)/gi, '')
      .replace(/Report truncated.*?word limit\*/gi, '')
      .replace(/[\uFFFD\u20FD\u25FD\uE000-\uF8FF]/g, '') // Remove replacement characters and private use area
      .replace(/[ \t]+/g, ' ') // Collapse spaces and tabs, but PRESERVE NEWLINES
      .trim();

    // 2. Handle specific Gemini output artifacts (merged source markers and separators)
    // Matches patterns like "[Source 4, 9]. - - Drivers and Barriers" or ".[Source 1]. * Bullet"
    cleaned = cleaned
      .replace(/(\[Source \d+(?:,\s*\d+)*\]\.)\s*[-—]+\s*/gi, '$1\n\n')
      .replace(/(\[Source \d+(?:,\s*\d+)*\]\.)\s*(\*)/gi, '$1\n\n$2')
      .replace(/([^.\n])\s*(\*)/g, '$1\n\n$2') // Force newline before bullets
      .replace(/(\.)\s*([-—])/g, '$1\n\n$2'); // Force newline before dashes after a dot

    // 3. Identify merged section headers and split them
    const sections = [
      'Introduction', 'Market Analysis', 'Key Findings', 
      'Executive Summary', 'Conclusion', 'Methodology', 
      'Strategic Recommendations', 'SWOT Analysis', 'Drivers and Barriers',
      'Visual Logic', 'Risk Analysis', 'Implementation Plan',
      'Drivers:', 'Barriers:', 'Strengths:', 'Weaknesses:', 'Opportunities:', 'Threats:'
    ];

    sections.forEach(section => {
      // Split if section name is embedded in text (e.g., "productivity. Visual Logic")
      // Use word boundary \b to prevent partial matches like "barrier" in "barriers"
      const regex = new RegExp(`([^\\n\\s])\\s*\\b(${section.replace(':', '')})\\b`, 'gi');
      cleaned = cleaned.replace(regex, '$1\n\n## $2\n\n');
      
      // Ensure section name itself is a header if it's on its own line
      const headerRegex = new RegExp(`^${section}\\s*$`, 'gim');
      cleaned = cleaned.replace(headerRegex, `## ${section}\n\n`);
    });

    // 4. Force spacing for Mermaid blocks - CRITICAL FOR RENDERING
    cleaned = cleaned.replace(/([^\n])\s*```mermaid/g, '$1\n\n```mermaid');
    cleaned = cleaned.replace(/```mermaid([\s\S]*?)```([^\n])/g, '```mermaid$1```\n\n$2');

    // 5. Handle numbered headers like "3. Well-being..."
    cleaned = cleaned.replace(/([^\n])\s*(\d+\.\s+[A-Z][^\n]{5,50}:)/g, '$1\n\n### $2\n\n');

    // 6. Clean trailing malformed markdown syntax and handle spacing
    cleaned = cleaned.split('\n')
      .map(line => {
        let l = line.trim();
        // Remove trailing open parentheses or dangling bold markers
        l = l.replace(/\s*\(+\s*$/, '');
        l = l.replace(/\s*\*+\s*$/, '');
        return l;
      })
      .filter(line => line.length > 0)
      .join('\n\n')
      .replace(/\n{3,}/g, '\n\n') // Collapse excessive newlines
      .trim();

    // 7. Remove duplicate section names like "Drivers and Barriers Drivers:"
    sections.forEach(section => {
      const dupeRegex = new RegExp(`(##\\s*${section}\\s*)\\b${section}\\b:?`, 'gi');
      cleaned = cleaned.replace(dupeRegex, '$1');
    });

    // 8. Smart Title Removal - Only remove if it's redundant
    const extractedTitle = extractTitle(text);
    const lines = cleaned.split('\n\n');
    if (lines.length > 0) {
      const firstLine = lines[0].replace(/^#+\s*/, '').trim();
      if (firstLine === extractedTitle || firstLine === 'Business Intelligence Report') {
        lines.shift();
        cleaned = lines.join('\n\n').trim();
      }
    }

    return cleaned;
  };

  const extractTitle = (reportText: string): string => {
    if (!reportText) return 'Intelligence Report';
    const lines = reportText.split('\n').filter(l => l.trim().length > 0);
    if (lines.length === 0) return 'Intelligence Report';

    for (const line of lines) {
      const cleanLine = line
        .replace(/\*\*Confidence Score:.*?\*\*/gi, '')
        .replace(/[💡📘📊🛡️🎯✅🚀⚠️]/g, '')
        .replace(/#+\s*/g, '') // Remove markdown headers for title comparison
        .replace(/\*\*+/g, '')
        .trim();
      
      if (!cleanLine || cleanLine.length < 5) continue;

      // If it's a known generic title, skip to find something better
      if (cleanLine.toLowerCase().includes('business intelligence report') && cleanLine.length < 40) {
        const parts = cleanLine.split(':');
        if (parts.length > 1) return parts[1].trim();
        continue; 
      }

      return cleanLine;
    }
    
    return 'Intelligence Report';
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(report);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const handleDownload = () => {
    try {
      const blob = new Blob([report], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${extractTitle(report).replace(/[^a-zA-Z0-9]/g, '_')}.md`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed:', err);
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: extractTitle(report),
          text: report.substring(0, 300) + '...'
        });
      } else {
        await handleCopy();
      }
    } catch (err) {
      console.error('Share failed:', err);
    }
  };

  const handleSaveEdit = () => {
    if (onUpdate) {
      onUpdate(editedReport);
    }
    setIsEditing(false);
  };

  const displayContent = useMemo(() => {
    if (!report) return null;

    if (isEditing) {
      return (
        <div className="w-full min-h-[600px] flex flex-col gap-4 animate-in fade-in duration-300">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Edit3 size={14} className="text-cyan-400" />
              Manual Editing Mode
            </span>
            <div className="flex gap-2">
              <button 
                onClick={() => setIsEditing(false)}
                className="px-4 py-1.5 rounded-lg text-sm font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-all flex items-center gap-2"
              >
                <X size={14} /> Cancel
              </button>
              <button 
                onClick={handleSaveEdit}
                className="px-4 py-1.5 rounded-lg text-sm font-bold bg-cyan-600/20 text-cyan-400 hover:bg-cyan-600/30 border border-cyan-500/30 transition-all flex items-center gap-2"
              >
                <Save size={14} /> Save Changes
              </button>
            </div>
          </div>
          <textarea
            value={editedReport}
            onChange={(e) => setEditedReport(e.target.value)}
            className="flex-1 w-full bg-slate-950/50 border border-slate-800 rounded-3xl p-8 text-xl text-slate-200 leading-relaxed focus:outline-none focus:border-cyan-500/50 font-mono min-h-[800px] shadow-inner"
            placeholder="Edit report markdown here..."
          />
        </div>
      );
    }

    const cleaned = cleanReportText(report);
    
    return (
      <div className="report-content-container">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h1 className="text-4xl md:text-5xl font-black text-white mb-10 mt-8 border-b border-slate-800 pb-6 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                {children}
              </h1>
            ),
            h2: ({ children }) => (
              <h2 className="text-3xl font-black text-white mb-8 mt-20 flex items-center gap-4 group">
                <span className="w-2 h-10 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.4)]"></span>
                <span className="tracking-tight hover:text-cyan-400 transition-colors duration-300 cursor-default">{children}</span>
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-xl font-bold text-cyan-400 mb-6 mt-12 uppercase tracking-[0.2em] flex items-center gap-3">
                <span className="w-8 h-[1px] bg-cyan-500/30"></span>
                {children}
              </h3>
            ),
            p: ({ children }) => (
              <p className="text-xl text-slate-200 leading-relaxed mb-10 block font-light">
                {children}
              </p>
            ),
            ul: ({ children }) => (
              <ul className="space-y-4 mb-12 ml-6">
                {children}
              </ul>
            ),
            li: ({ children }) => (
              <li className="flex gap-4 text-xl text-slate-200 group transition-all duration-300">
                <span className="text-cyan-500 font-bold mt-1 group-hover:scale-125 transition-transform">•</span>
                <span className="leading-relaxed">{children}</span>
              </li>
            ),
            strong: ({ children }) => (
              <strong className="text-cyan-300 font-extrabold bg-cyan-400/5 px-2 py-0.5 rounded-md border border-cyan-500/10 tracking-tight">
                {children}
              </strong>
            ),
            table: ({ children }) => {
              // Check if this is a SWOT table by looking at the content
              const tableContent = String(children);
              const isSWOTTable = tableContent.includes('Strengths') && tableContent.includes('Weaknesses') && 
                                  tableContent.includes('Opportunities') && tableContent.includes('Threats');
              
              if (isSWOTTable) {
                return <SWOTGrid>{children}</SWOTGrid>;
              }
              
              return (
                <div className="my-16 overflow-hidden border border-slate-700/40 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] bg-slate-900/40 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
                  <table className="w-full border-collapse text-left">
                    {children}
                  </table>
                </div>
              );
            },
            thead: ({ children }) => (
              <thead className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700/50">
                {children}
              </thead>
            ),
            th: ({ children }) => (
              <th className="px-10 py-6 text-xs font-black text-cyan-400 uppercase tracking-[0.3em]">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="px-10 py-8 text-lg text-slate-300 border-b border-slate-800/40 leading-relaxed hover:bg-white/5 transition-all duration-300">
                {children}
              </td>
            ),
            code: ({ className, children, ...props }) => {
              const match = /language-(\w+)/.exec(className || '');
              const lang = match ? match[1] : '';
              const content = String(children).replace(/\n$/, '');
              
              if (lang === 'mermaid' || content.startsWith('mermaid') || content.startsWith('pie') || content.startsWith('graph TD')) {
                const mermaidContent = content.startsWith('mermaid') ? content.replace(/^mermaid\s*/, '') : content;
                return (
                  <div className="my-12 p-8 bg-slate-900/60 border border-slate-800 rounded-3xl shadow-2xl flex flex-col items-center overflow-auto animate-in fade-in zoom-in duration-500">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                      <Sparkles size={12} className="text-cyan-400" />
                      AI Generated Intelligence Graph
                    </div>
                    <MermaidChart chart={mermaidContent} />
                  </div>
                );
              }
              
              return (
                <code className="bg-slate-800/80 text-cyan-400 px-2 py-1 rounded-md text-sm font-mono border border-slate-700" {...props}>
                  {children}
                </code>
              );
            },
            blockquote: ({ children }) => (
              <blockquote className="border-l-4 border-cyan-500 bg-cyan-500/5 p-6 my-8 rounded-r-2xl italic text-slate-300">
                {children}
              </blockquote>
            )
          }}
        >
          {cleaned}
        </ReactMarkdown>
      </div>
    );
  }, [report, isEditing, editedReport]);

  if (isLoading && !report) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[600px] bg-transparent">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Brain className="w-8 h-8 text-cyan-500 animate-pulse" />
          </div>
        </div>
        <p className="mt-8 text-slate-400 font-bold uppercase tracking-[0.3em] text-sm animate-pulse">Synthesizing Intelligence</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto pb-20 overflow-visible">
      {/* HEADER TOOLBAR */}
      <div className="bg-slate-900/80 backdrop-blur-3xl border border-slate-700/50 rounded-3xl p-6 flex items-center justify-between sticky top-6 z-50 mb-12 shadow-2xl">
        <div className="flex items-center gap-5">
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-4 rounded-3xl shadow-[0_0_20px_rgba(6,182,212,0.3)] flex-shrink-0">
            <FileText className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">{extractTitle(report)}</h1>
            <div className="flex items-center gap-2.5 mt-1.5">
              <CheckCircle2 className={`w-4 h-4 ${isVerified ? 'text-cyan-400' : 'text-slate-500'}`} />
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                {isVerified ? 'Verified Intelligence' : 'Draft Intelligence'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-slate-800/50 p-1.5 rounded-2xl border border-slate-700/50">
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className={`p-3 rounded-xl transition-all duration-200 ${isChatOpen ? 'text-cyan-400 bg-cyan-400/10' : 'text-slate-400 hover:text-white hover:bg-slate-700'}`}
              title={isChatOpen ? 'Close AI Assistant' : 'Ask AI Assistant'}
            >
              <Sparkles size={20} />
            </button>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`p-3 rounded-xl transition-all duration-200 ${isEditing ? 'text-cyan-400 bg-cyan-400/10' : 'text-slate-400 hover:text-white hover:bg-slate-700'}`}
              title={isEditing ? 'Stop Editing' : 'Edit Report'}
            >
              <Edit3 size={20} />
            </button>
            <button
              onClick={handleShare}
              className="p-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700 transition-all duration-200"
              title="Share Report"
            >
              <Share2 size={20} />
            </button>
            <button
              onClick={handleCopy}
              className={`p-3 rounded-xl transition-all duration-200 ${isCopied ? 'text-cyan-400 bg-cyan-400/10' : 'text-slate-400 hover:text-white hover:bg-slate-700'}`}
              title={isCopied ? 'Copied!' : 'Copy Report'}
            >
              <Copy size={20} />
            </button>
          </div>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-2xl font-bold shadow-xl hover:shadow-cyan-500/20 active:scale-95 transition-all duration-300"
          >
            <Download size={20} />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className={`bg-slate-900/40 border border-slate-800/60 rounded-3xl backdrop-blur-md shadow-2xl h-auto min-h-[500px] overflow-visible transition-all duration-500 ${isEditing ? 'p-4 md:p-6' : 'p-8 md:p-12'}`}>
        {displayContent}
      </div>
    </div>
  );
};

export default ReportDisplay;
export { ReportDisplay };
