export type CalendarItem = {
  CalendarId: number;
  ParentEventId: number;

  Date: string | null;
  DateEnd: string | null;
  Time: string | null;
  SortOrder: number;

  Name: string;
  Description: string | null;
  City: string | null;
  Country: string | null;
  Sources: string | null;
}
