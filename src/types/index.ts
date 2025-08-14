export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: Date;
}

export interface Note {
  id: string;
  content: string;
  domain: string;
  createdAt: Date;
}

export interface Timer {
  id: string;
  duration: number; // in seconds
  isActive: boolean;
  startTime?: Date;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  description?: string;
}