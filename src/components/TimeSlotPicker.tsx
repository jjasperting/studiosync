import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { getWeekDates, getDayName, formatTime } from '../utils/date';

const HOURS = Array.from({ length: 12 }, (_, i) => i + 9); // 9am to 8pm (last slot 8-9pm)

interface TimeSlotPickerProps {
  selectedDate: string | null;
  selectedTime: string | null;
  selectedRoom: string | null;
  onChange: (date: string, time: string, room: string) => void;
  excludeClassId?: string;
}

export default function TimeSlotPicker({ selectedDate, selectedTime, selectedRoom, onChange, excludeClassId }: TimeSlotPickerProps) {
  const { classes } = useAppContext();
  const today = new Date().toISOString().split('T')[0];
  const [weekStart, setWeekStart] = useState(today);
  const dates = useMemo(() => getWeekDates(weekStart), [weekStart]);
  const [viewDate, setViewDate] = useState<string>(selectedDate || dates[0]);

  const occupiedSlots = useMemo(() => {
    const map: Record<string, string> = {};
    classes.forEach(c => {
      if (c.status === 'Cancelled') return;
      if (c.id === excludeClassId) return;
      const key = `${c.date}-${c.startTime}-${c.room}`;
      map[key] = c.title;
    });
    return map;
  }, [classes, excludeClassId]);

  const prevWeek = () => {
    const d = new Date(weekStart + 'T00:00:00');
    d.setDate(d.getDate() - 7);
    const newStart = d.toISOString().split('T')[0];
    setWeekStart(newStart);
    setViewDate(getWeekDates(newStart)[0]);
  };

  const nextWeek = () => {
    const d = new Date(weekStart + 'T00:00:00');
    d.setDate(d.getDate() + 7);
    const newStart = d.toISOString().split('T')[0];
    setWeekStart(newStart);
    setViewDate(getWeekDates(newStart)[0]);
  };

  const isPast = (date: string, hour: number) => {
    const now = new Date();
    const slotDate = new Date(date + 'T00:00:00');
    slotDate.setHours(hour);
    return slotDate < now;
  };

  return (
    <div className="time-slot-picker">
      <div className="time-slot-header">
        <button className="btn btn-ghost btn-sm" onClick={prevWeek}><ChevronLeft size={16} /></button>
        <div style={{ display: 'flex', gap: 'var(--space-xs)', flex: 1 }}>
          {dates.map(d => (
            <button
              key={d}
              className={`btn btn-sm ${d === viewDate ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setViewDate(d)}
              style={{ flex: 1, justifyContent: 'center', fontSize: 11 }}
            >
              {getDayName(d)} {new Date(d + 'T00:00:00').getDate()}
            </button>
          ))}
        </div>
        <button className="btn btn-ghost btn-sm" onClick={nextWeek}><ChevronRight size={16} /></button>
      </div>

      <div className="time-slot-grid">
        <div className="time-slot-room-header"></div>
        <div className="time-slot-room-header">Room A</div>
        <div className="time-slot-room-header">Room B</div>

        {HOURS.map(h => {
          const timeStr = `${h.toString().padStart(2, '0')}:00`;
          const keyA = `${viewDate}-${timeStr}-Room A`;
          const keyB = `${viewDate}-${timeStr}-Room B`;
          const occA = occupiedSlots[keyA];
          const occB = occupiedSlots[keyB];
          const past = isPast(viewDate, h);
          const selA = selectedDate === viewDate && selectedTime === timeStr && selectedRoom === 'Room A';
          const selB = selectedDate === viewDate && selectedTime === timeStr && selectedRoom === 'Room B';

          return (
            <React.Fragment key={h}>
              <div className="time-slot-label">{formatTime(timeStr)}</div>
              <div
                className={`time-slot ${past ? 'time-slot-past' : ''} ${occA ? 'time-slot-occupied' : ''} ${selA ? 'time-slot-selected' : ''}`}
                onClick={() => !past && !occA && onChange(viewDate, timeStr, 'Room A')}
                title={occA || undefined}
              >
                {occA ? occA.slice(0, 16) + (occA.length > 16 ? '…' : '') : selA ? '● Selected' : ''}
              </div>
              <div
                className={`time-slot ${past ? 'time-slot-past' : ''} ${occB ? 'time-slot-occupied' : ''} ${selB ? 'time-slot-selected' : ''}`}
                onClick={() => !past && !occB && onChange(viewDate, timeStr, 'Room B')}
                title={occB || undefined}
              >
                {occB ? occB.slice(0, 16) + (occB.length > 16 ? '…' : '') : selB ? '● Selected' : ''}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
