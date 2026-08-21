import React from "react";
import Calendar from "@/components/features/calendar/Calendar";

const CalendarRouteView: React.FC = () => (
  <div className="flex-1 overflow-hidden bg-[#fafafa] min-h-0 p-4 lg:p-6">
    <div className="h-full min-h-[480px]">
      <Calendar />
    </div>
  </div>
);

export default CalendarRouteView;
