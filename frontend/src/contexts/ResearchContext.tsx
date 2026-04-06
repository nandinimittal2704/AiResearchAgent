import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { ResearchRequest, StreamUpdate, AgentLog } from './types';

interface ResearchContextType {
  isLoading: boolean;
  logs: AgentLog[];
  sources: any[];
  report: string;
  isVerified: boolean;
  error: string | null;
  isChatOpen: boolean;
  setIsChatOpen: (isOpen: boolean) => void;
  startResearch: (request: ResearchRequest) => Promise<void>;
  stopResearch: () => void;
  clearResearch: () => void;
  updateReport: (newReport: string) => void;
  refineReport: (instruction: string) => Promise<void>;
  setReportData: (report: string, sources: any[], isVerified: boolean) => void;
}

const ResearchContext = createContext<ResearchContextType | undefined>(undefined);

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const ResearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [sources, setSources] = useState<any[]>([]);
  const [report, setReport] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedReport = localStorage.getItem('currentReport');
    const savedSources = localStorage.getItem('currentSources');
    const savedVerified = localStorage.getItem('currentVerified');
    const savedLogs = localStorage.getItem('currentLogs');

    if (savedReport) setReport(savedReport);
    if (savedSources) setSources(JSON.parse(savedSources));
    if (savedVerified) setIsVerified(JSON.parse(savedVerified));
    if (savedLogs) setLogs(JSON.parse(savedLogs));
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (report) localStorage.setItem('currentReport', report);
    if (sources.length > 0) localStorage.setItem('currentSources', JSON.stringify(sources));
    localStorage.setItem('currentVerified', JSON.stringify(isVerified));
    if (logs.length > 0) localStorage.setItem('currentLogs', JSON.stringify(logs));
  }, [report, sources, isVerified, logs]);

  const addLog = useCallback((type: AgentLog['type'], message: string, node?: string) => {
    const newLog: AgentLog = {
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date().toISOString(),
      message,
      node,
      type,
    };
    setLogs(prev => [...prev, newLog]);
  }, []);

  const handleStreamUpdate = useCallback((update: StreamUpdate) => {
    console.log('Handling stream update:', update);

    switch (update.type) {
      case 'status':
        addLog('status', update.message || '', update.node);
        break;
      case 'source':
        if (update.url) {
          setSources(prev => {
            const newSource = {
              url: update.url,
              title: update.url,
              domain: new URL(update.url!).hostname
            };
            return [...prev, newSource];
          });
          addLog('source', `Found source: ${update.url}`);
        }
        break;
      case 'complete':
        if (update.report) {
          setReport(update.report);
        }
        if (update.verified !== undefined) {
          setIsVerified(update.verified);
        }
        addLog('complete', 'Research completed successfully');
        break;
      case 'error':
        setError(update.message || 'Unknown error');
        addLog('error', update.message || 'Unknown error');
        break;
    }
  }, [addLog]);

  const startResearch = useCallback(async (request: ResearchRequest) => {
    setIsLoading(true);
    setLogs([]);
    setSources([]);
    setReport('');
    setIsVerified(false);
    setError(null);

    abortControllerRef.current = new AbortController();

    try {
      const response = await fetch(`${API_BASE_URL}/research/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error('Response body is not readable');

      let buffer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              handleStreamUpdate(data);
            } catch (e) {
              console.error('Error parsing stream data:', e);
            }
          }
        }
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        console.log('Research was aborted');
      } else {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
        setError(errorMessage);
        addLog('error', `Error: ${errorMessage}`);
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, [handleStreamUpdate, addLog]);

  const stopResearch = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  const clearResearch = useCallback(() => {
    setReport('');
    setSources([]);
    setLogs([]);
    setIsVerified(false);
    setError(null);
    localStorage.removeItem('currentReport');
    localStorage.removeItem('currentSources');
    localStorage.removeItem('currentVerified');
    localStorage.removeItem('currentLogs');
  }, []);

  const updateReport = useCallback((newReport: string) => {
    setReport(newReport);
    localStorage.setItem('currentReport', newReport);
  }, []);

  const refineReport = useCallback(async (instruction: string) => {
    setIsLoading(true);
    setError(null);
    addLog('status', `AI Assistant: Refining report based on your request...`);

    try {
      const response = await fetch(`${API_BASE_URL}/api/research/refine`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify({
          report,
          instruction
        }),
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      if (data.report) {
        updateReport(data.report);
        addLog('complete', 'AI Assistant: Report refined successfully');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Refinement failed';
      setError(errorMessage);
      addLog('error', `AI Assistant Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [report, updateReport, addLog]);

  const setReportData = useCallback((newReport: string, newSources: any[], newVerified: boolean) => {
    setReport(newReport);
    setSources(newSources);
    setIsVerified(newVerified);
  }, []);

  return (
    <ResearchContext.Provider value={{
      isLoading, logs, sources, report, isVerified, error, isChatOpen, setIsChatOpen,
      startResearch, stopResearch, clearResearch, updateReport, refineReport, setReportData
    }}>
      {children}
    </ResearchContext.Provider>
  );
};

export const useResearch = () => {
  const context = useContext(ResearchContext);
  if (context === undefined) {
    throw new Error('useResearch must be used within a ResearchProvider');
  }
  return context;
};
