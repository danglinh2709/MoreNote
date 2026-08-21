import apiClient from "@/api/client";

export interface CalendarEventDto {
  id: number;
  title: string;
  startUtc: string;
  endUtc: string;
  isAllDay: boolean;
  calendarKey: string;
}

export const calendarEventsService = {
  list: async (fromUtc?: string, toUtc?: string) => {
    const res = await apiClient.get<CalendarEventDto[]>("calendar/events", {
      params: { fromUtc, toUtc },
    });
    return res.data;
  },
  create: async (body: {
    title: string;
    startUtc: string;
    endUtc: string;
    isAllDay: boolean;
    calendarKey?: string;
  }) => {
    const res = await apiClient.post<CalendarEventDto>("calendar/events", body);
    return res.data;
  },
  update: async (
    id: number,
    body: {
      title: string;
      startUtc: string;
      endUtc: string;
      isAllDay: boolean;
      calendarKey?: string;
    }
  ) => {
    await apiClient.put(`calendar/events/${id}`, body);
  },
  delete: async (id: number) => {
    await apiClient.delete(`calendar/events/${id}`);
  },
};
