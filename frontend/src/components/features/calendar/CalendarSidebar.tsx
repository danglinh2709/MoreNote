import React from "react";

interface CalendarSidebarProps {
  selectedDate: Date;
  onDateClick: (date: Date) => void;
}

const CalendarSidebar: React.FC<CalendarSidebarProps> = ({ selectedDate, onDateClick }) => {
  const currentMonth = selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="w-full md:w-80 bg-gray-50 border-r border-gray-100 p-8 space-y-10 font-sans">
      <div className="space-y-4 text-center md:text-left">
        <h3 className="text-xl font-black text-gray-900 tracking-tight">{currentMonth}</h3>
        <div className="grid grid-cols-7 gap-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
            <span key={d} className="text-[10px] font-black text-gray-400 text-center uppercase">{d}</span>
          ))}
          {days.map((day) => {
            const date = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day);
            const isSelected = selectedDate.getDate() === day;
            return (
              <button
                key={day}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                  isSelected 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                    : "text-gray-600 hover:bg-white hover:shadow-sm"
                }`}
                onClick={() => onDateClick(date)}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4 pt-10 border-t border-gray-100">
        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Integrations</h4>
        <div className="space-y-3">
          <button className="w-full flex items-center space-x-3 p-3 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all group">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs group-hover:bg-blue-600 group-hover:text-white transition-all">
              <i className="fa-brands fa-google"></i>
            </div>
            <span className="text-sm font-bold text-gray-700">Google Calendar</span>
          </button>
          <button className="w-full flex items-center space-x-3 p-3 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all group">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs group-hover:bg-blue-600 group-hover:text-white transition-all">
              <i className="fa-solid fa-cloud"></i>
            </div>
            <span className="text-sm font-bold text-gray-700">Outlook</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CalendarSidebar;
