"use client";
import { Card, CardContent, Typography, List, ListItem, ListItemText, Chip, Box } from "@mui/material";
import type { AnalyticsEvent } from "@/types/analytics";

const TYPE_COLORS: Record<string, "primary" | "success" | "warning" | "error" | "info"> = {
  page_view: "primary",
  click: "info",
  purchase: "success",
  signup: "warning",
  error: "error",
};

export default function EventFeed({ events }: { events: AnalyticsEvent[] }) {
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Live Event Feed
        </Typography>
        <List dense sx={{ maxHeight: 400, overflow: "auto" }}>
          {events.map((event) => (
            <ListItem key={event.id} divider sx={{ px: 0 }}>
              <ListItemText
                primary={
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Chip
                      label={event.type}
                      size="small"
                      color={TYPE_COLORS[event.type] || "default"}
                      variant="outlined"
                    />
                    <Typography variant="body2">{event.source}</Typography>
                  </Box>
                }
                secondary={new Date(event.timestamp).toLocaleTimeString()}
              />
              {event.value != null && (
                <Typography variant="body2" fontWeight={600}>
                  ${event.value.toFixed(2)}
                </Typography>
              )}
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}
