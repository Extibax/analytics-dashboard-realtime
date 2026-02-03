"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import type { AnalyticsEvent, DashboardSnapshot } from "@/types/analytics";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4000";
const MAX_EVENTS = 50;

export function useSocket() {
  const socketRef = useRef<Socket | null>(null);
  const [snapshot, setSnapshot] = useState<DashboardSnapshot | null>(null);
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [connected, setConnected] = useState(false);

  const addEvents = useCallback((newEvents: AnalyticsEvent[]) => {
    setEvents((prev) => [...newEvents, ...prev].slice(0, MAX_EVENTS));
  }, []);

  useEffect(() => {
    const socket = io(SOCKET_URL, { transports: ["websocket"] });
    socketRef.current = socket;

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    socket.on("snapshot", (data: DashboardSnapshot) => {
      setSnapshot(data);
      setEvents(data.recentEvents);
    });

    socket.on("events", (batch: AnalyticsEvent[]) => {
      addEvents(batch);
    });

    return () => {
      socket.disconnect();
    };
  }, [addEvents]);

  return { snapshot, events, connected };
}
