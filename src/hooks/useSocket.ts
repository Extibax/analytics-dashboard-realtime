"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import type { AnalyticsEvent, DashboardSnapshot } from "@/types/analytics";
import { generateSnapshot, generateEvent } from "@/lib/mock-generator";

const MAX_EVENTS = 50;

export function useSocket() {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot | null>(null);
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [connected, setConnected] = useState(false);
  const initialized = useRef(false);

  const addEvents = useCallback((newEvents: AnalyticsEvent[]) => {
    setEvents((prev) => [...newEvents, ...prev].slice(0, MAX_EVENTS));
  }, []);

  useEffect(() => {
    // Prevent double initialization in React StrictMode
    if (initialized.current) return;
    initialized.current = true;

    // Simulate initial connection
    const connectTimeout = setTimeout(() => {
      const initialSnapshot = generateSnapshot();
      setSnapshot(initialSnapshot);
      setEvents(initialSnapshot.recentEvents);
      setConnected(true);
    }, 500);

    // Simulate new events every 2 seconds
    const eventsInterval = setInterval(() => {
      const batch = Array.from({ length: 5 }, () => generateEvent());
      addEvents(batch);
    }, 2000);

    // Simulate snapshot refresh every 30 seconds
    const snapshotInterval = setInterval(() => {
      setSnapshot(generateSnapshot());
    }, 30000);

    return () => {
      clearTimeout(connectTimeout);
      clearInterval(eventsInterval);
      clearInterval(snapshotInterval);
    };
  }, [addEvents]);

  return { snapshot, events, connected };
}
