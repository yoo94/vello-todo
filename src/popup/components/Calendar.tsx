import React from 'react';

interface CalendarProps {
  selectedDate: Date;
  selectedTime: string;
  onDateChange: (date: Date) => void;
  onTimeChange: (time: string) => void;
}

const Calendar: React.FC<CalendarProps> = ({ 
  selectedDate, 
  selectedTime, 
  onDateChange, 
  onTimeChange 
}) => {
  const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onDateChange(new Date(event.target.value));
  };

  const handleTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onTimeChange(event.target.value);
  };

  return (
    <div>
      <h2>Select Due Date & Time</h2>
      <div>
        <label>Date: </label>
        <input
          type="date"
          value={selectedDate.toISOString().split('T')[0]}
          onChange={handleDateChange}
        />
      </div>
      <div>
        <label>Time: </label>
        <input
          type="time"
          value={selectedTime}
          onChange={handleTimeChange}
        />
      </div>
      <p>Selected: {selectedDate.toDateString()} at {selectedTime}</p>
    </div>
  );
};

export default Calendar;