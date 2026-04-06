import { useState, useCallback, useRef } from 'react';
import { ResearchRequest, StreamUpdate, AgentLog } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const useResearchStream = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [sources, setSources] = useState<string[]>([]);
  const [report, setReport] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const startResearch = useCallback(async (request: ResearchRequest) => {
    console.log('Starting research with request:', request);
    
    // Reset state
    setIsLoading(true);
    setLogs([]);
    setSources([]);
    setReport('');
    setIsVerified(false);
    setError(null);

    // Create new abort controller
    abortControllerRef.current = new AbortController();

    try {
      console.log('Making request to:', `${API_BASE_URL}/research/stream`);
      const response = await fetch(`${API_BASE_URL}/research/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
        signal: abortControllerRef.current.signal,
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('Response body is not readable');
      }

      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          console.log('Processing line:', line);
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              console.log('Parsed stream data:', data);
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
  }, []);

  const handleStreamUpdate = (update: StreamUpdate) => {
    console.log('Handling stream update:', update);

    switch (update.type) {
      case 'status':
        addLog('status', update.message || '', update.node);
        break;
      case 'source':
        if (update.url) {
          setSources(prev => [...prev, update.url!]);
          addLog('source', `Found source: ${update.url}`);
        }
        break;
      case 'complete':
        console.log('🎉 Research completed, setting report:', update.report);
        console.log('🎉 Report length:', update.report?.length);
        console.log('🎉 Report content preview:', update.report?.substring(0, 200) + '...');
        if (update.report) {
          setReport(update.report);
          console.log('✅ Report state set successfully');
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
  };

  const addLog = (type: AgentLog['type'], message: string, node?: string) => {
    const newLog: AgentLog = {
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date().toISOString(),
      message,
      node,
      type,
    };
    setLogs(prev => [...prev, newLog]);
  };

  const stopResearch = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  return {
    isLoading,
    logs,
    sources,
    report,
    isVerified,
    error,
    startResearch,
    stopResearch,
  };
};
