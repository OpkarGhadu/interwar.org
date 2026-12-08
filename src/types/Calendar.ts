
export type Calendar = {
  CalendarId: number;
  ParentEventId: number;         

  Date: string;
  DateEnd: string;
  Time: string,
  SortOrder: number;
          
  Name: string;
  Description: string;
  City: string;
  Country: string;
  Sources: string;
};