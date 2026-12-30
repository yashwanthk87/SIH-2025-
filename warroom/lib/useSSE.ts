'use client';

import { useEffect, useState, useRef } from 'react';

export function useSSE<T>(url: string, initialData: T) {
    const [data, setData] = useState<T>(initialData);
    const [error, setError] = useState<string | null>(null);
    const [isConnected, setIsConnected] = useState(false);
    const eventSourceRef = useRef<EventSource | null>(null);
    const reconnectTimeoutRef = useRef<NodeJS.Timeout>();

    useEffect(() => {
        const connect = () => {
            try {
                const eventSource = new EventSource(url);
                eventSourceRef.current = eventSource;

                eventSource.onopen = () => {
                    setIsConnected(true);
                    setError(null);
                };

                eventSource.onmessage = (event) => {
                    try {
                        const parsed = JSON.parse(event.data);
                        setData(parsed);
                    } catch (err) {
                        console.error('Failed to parse SSE data:', err);
                    }
                };

                eventSource.onerror = () => {
                    setIsConnected(false);
                    eventSource.close();

                    // Reconnect after 3 seconds
                    reconnectTimeoutRef.current = setTimeout(() => {
                        connect();
                    }, 3000);
                };
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error');
            }
        };

        connect();

        return () => {
            if (eventSourceRef.current) {
                eventSourceRef.current.close();
            }
            if (reconnectTimeoutRef.current) {
                clearTimeout(reconnectTimeoutRef.current);
            }
        };
    }, [url]);

    return { data, error, isConnected };
}
