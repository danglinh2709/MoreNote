import React, { useState } from "react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface EventPopupProps {
  onClose: () => void;
  onSave: (event: any) => void;
  defaultDate: Date;
}

const EventPopup: React.FC<EventPopupProps> = ({ onClose, onSave, defaultDate }) => {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("09:00");
  const [date, setDate] = useState(defaultDate.toISOString().slice(0, 10));
  const [color, setColor] = useState("#2563eb");
  const [repeat, setRepeat] = useState("none");

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({ id: Date.now(), title, time, date, color, repeat });
    onClose();
  };

  const footer = (
    <div className="flex w-full gap-4">
      <Button onClick={handleSave} className="flex-1">Save Event</Button>
      <Button variant="ghost" onClick={onClose} className="px-8 font-bold">Cancel</Button>
    </div>
  );

  return (
    <Modal isOpen={true} onClose={onClose} title="New Event" footer={footer}>
      <div className="space-y-6">
        <Input
          label="Title"
          placeholder="What's happening?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Time"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
          <Input
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-4">Repeat</label>
          <select 
            className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-blue-100 rounded-2xl outline-none font-bold text-gray-800 transition-all appearance-none"
            value={repeat} 
            onChange={(e) => setRepeat(e.target.value)}
          >
            <option value="none">No Repeat</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-4">Color Tag</label>
          <div className="flex items-center space-x-4 px-6 py-4 bg-gray-50 rounded-2xl">
            <input
              type="color"
              className="w-10 h-10 rounded-lg cursor-pointer border-none bg-transparent"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
            <span className="font-bold text-gray-400 uppercase text-xs tracking-widest">{color}</span>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default EventPopup;
