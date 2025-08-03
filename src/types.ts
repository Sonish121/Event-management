export interface Event {
  id: string;
  title: string;
  description: string;
  venue: string;
  date: string; // ISO format
  [key: string]: any;
}
