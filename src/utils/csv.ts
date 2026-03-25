import { StudioClass } from '../data/types';

export function generateCSV(classes: StudioClass[]): string {
  const headers = ['Title', 'Type', 'Instructor', 'Room', 'Date', 'Time', 'Capacity', 'Enrolled', 'Waitlist', 'Status'];
  const rows = classes.map(c => [
    c.title,
    c.classType,
    c.instructorName,
    c.room,
    c.date,
    `${c.startTime}–${c.endTime}`,
    c.capacity.toString(),
    c.enrolledCount.toString(),
    c.waitlistCount.toString(),
    c.status,
  ]);
  const csvContent = [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
  return csvContent;
}

export function downloadCSV(classes: StudioClass[], filename = 'studiosync-classes.csv') {
  const csv = generateCSV(classes);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
