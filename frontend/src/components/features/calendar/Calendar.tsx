import React, { useState } from "react";
import CalendarSidebar from "./CalendarSidebar";
import EventPopup from "./EventPopup";

interface CalendarEvent {
  id: number;
  title: string;
  time: string;
  date: string;
  color: string;
  repeat: string;
}

const CalendarEventItem: React.FC<{ event: CalendarEvent }> = ({ event }) => (
  <div 
    className="px-4 py-2 rounded-xl text-white text-xs font-bold shadow-sm transition-transform hover:scale-[1.02] cursor-pointer"
    style={{ backgroundColor: event.color }}
  >
    <div className="flex items-center justify-between">
      <span className="truncate">{event.title}</span>
      <span className="opacity-80 text-[10px]">{event.time}</span>
    </div>
  </div>
);

const Calendar: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<"day" | "week" | "month">("day");
  const [showEventPopup, setShowEventPopup] = useState(false);
  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: 1,
      title: "Meeting with team",
      time: "10:00",
      date: new Date().toISOString().slice(0, 10),
      color: "#2563eb",
      repeat: "none",
    },
    {
      id: 2,
      title: "Finish report",
      time: "14:00",
      date: new Date().toISOString().slice(0, 10),
      color: "#dc2626",
      repeat: "none",
    },
  ]);

  const handleDateClick = (date: Date) => setSelectedDate(date);

  const filteredEvents = events.filter((e) => {
    const eventDate = new Date(e.date);
    if (viewMode === "day") {
      return eventDate.toDateString() === selectedDate.toDateString();
    } else if (viewMode === "week") {
      const startOfWeek = new Date(selectedDate);
      startOfWeek.setDate(selectedDate.getDate() - selectedDate.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      return eventDate >= startOfWeek && eventDate <= endOfWeek;
    } else if (viewMode === "month") {
      return (
        eventDate.getMonth() === selectedDate.getMonth() &&
        eventDate.getFullYear() === selectedDate.getFullYear()
      );
    }
    return false;
  });

  return (
    <div className="flex flex-col md:flex-row min-h-[600px] bg-white rounded-[2.5rem] border border-gray-100 shadow-xl overflow-hidden font-sans">
      <CalendarSidebar
        selectedDate={selectedDate}
        onDateClick={handleDateClick}
      />

      <div className="flex-1 flex flex-col p-8 md:p-12 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="space-y-1">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </h2>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Ongoing Schedule</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-gray-50 p-1.5 rounded-2xl flex items-center space-x-1 border border-gray-100">
              {(["day", "week", "month"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                    viewMode === mode 
                      ? "bg-white text-gray-900 shadow-sm" 
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <button
              className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-gray-200 transition-all active:scale-95 flex items-center space-x-2"
              onClick={() => setShowEventPopup(true)}
            >
              <i className="fa-solid fa-plus text-xs"></i>
              <span>New Event</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar">
          {viewMode === "day" && (
            <div className="space-y-1">
              {Array.from({ length: 24 }, (_, hour) => (
                <div key={hour} className="group relative flex items-start h-24 border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <div className="w-16 pt-2 text-[10px] font-black text-gray-300 uppercase tracking-widest">
                    {hour}:00
                  </div>
                  <div className="flex-1 pt-2 px-4 flex flex-col gap-2">
                    {filteredEvents
                      .filter((e) => e.time.startsWith(hour.toString().padStart(2, "0")))
                      .map((event) => (
                        <CalendarEventItem key={event.id} event={event} />
                      ))}
                  </div>
                  {/* Current Time Indicator would go here */}
                </div>
              ))}
            </div>
          )}

          {(viewMode === "week" || viewMode === "month") && (
            <div className="grid grid-cols-1 gap-4">
              {filteredEvents.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                  <p className="text-gray-400 font-bold italic">No events scheduled for this {viewMode}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredEvents.map((event) => (
                    <div key={event.id} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all hover:border-blue-100 space-y-4">
                       <div className="flex items-center justify-between">
                         <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{event.date}</span>
                         <div className="w-3 h-3 rounded-full" style={{ backgroundColor: event.color }}></div>
                       </div>
                       <h4 className="text-xl font-bold text-gray-900 leading-tight">{event.title}</h4>
                       <div className="flex items-center text-sm font-bold text-gray-500 space-x-2">
                         <i className="fa-regular fa-clock"></i>
                         <span>{event.time}</span>
                       </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {showEventPopup && (
          <EventPopup
            defaultDate={selectedDate}
            onClose={() => setShowEventPopup(false)}
            onSave={(newEvent) => setEvents([...events, newEvent])}
          />
        )}
      </div>
    </div>
  );
};

export default Calendar;
