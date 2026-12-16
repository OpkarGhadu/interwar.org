import type { Event, EventIndex, EventPath } from '../../types/Event';
import { env } from 'cloudflare:workers';
import type { RecordIndex } from '../../types/Record';
import type { PersonIndex } from '../../types/Person';
import type { CalendarItem } from '../../types/Calendar';

export async function getEventsIndex(): Promise<EventIndex[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                ev.EntityId,
                ev.Slug,
                ev.Name,
                ev.StartDate,
                ev.EndDate
            FROM Events ev
            JOIN Entities e ON ev.EntityId = e.EntityId
            WHERE e.PublicationStatus = 1
            ORDER BY ev.StartDate
        `)
    .all<EventIndex>();

  return results;
}

export async function getEventById(entityId: number): Promise<Event> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                ev.*,
                e.DateAdded,
                e.LastUpdated,
                e.PublicationStatus
            FROM Events ev
            JOIN Entities e ON ev.EntityId = e.EntityId
            WHERE ev.EntityId = ?
              AND e.PublicationStatus = 1
        `)
    .bind(entityId)
    .all<Event>();

  const event = results[0];

  if (!event) {
    throw new Error(`Event not found: ${entityId}`);
  }

  return event;
}

export async function getEventsPaths(): Promise<EventPath[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                ev.EntityId,
      ev.Slug
            FROM Events ev
            JOIN Entities e ON ev.EntityId = e.EntityId
            WHERE e.PublicationStatus = 1
      `)
    .all<EventPath>();

  return results;
}

export async function getRecordsForEvent(entityId: number): Promise<RecordIndex[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT DISTINCT
                r.EntityId,
                r.Slug,
                r.DocumentTitle,
                r.RecordType,
                r.MediaFormat,
                r.Date
            FROM Records r
            JOIN Entities e ON r.EntityId = e.EntityId
            JOIN Relationships rel ON r.EntityId = rel.SubjectEntityId
            JOIN Entities event ON rel.ObjectEntityId = event.EntityId
            WHERE rel.ObjectEntityId = ?
              AND rel.RelationshipType IN ('about', 'delivered_at')
              AND rel.PublicationStatus = 1
              AND e.PublicationStatus = 1
              AND event.EntityType = 'event'
              AND event.PublicationStatus = 1
            ORDER BY COALESCE(r.Date, e.DateAdded) DESC
        `)
    .bind(entityId)
    .all<RecordIndex>();

  return results;
}


export interface EventParticipant {
  EntityId: number;
  Name: string;
  Slug: string;
}

export async function getParticipantsForEvent(entityId: number): Promise<EventParticipant[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                p.EntityId,
                p.Name,
                p.Slug
            FROM Relationships r
            JOIN People p
                ON p.EntityId = r.SubjectEntityId
            WHERE r.RelationshipType = 'participated_in'
              AND r.ObjectEntityId = ?
              AND r.PublicationStatus = 1
            ORDER BY p.SortName ASC
        `)
    .bind(entityId)
    .all<EventParticipant>();

  return results;
}

export async function getCalendarForEvent(
  entityId: number): Promise<CalendarItem[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                CalendarId,
                ParentEventId,
                Date,
                DateEnd,
                Time,
                SortOrder,
                Name,
                Description,
                City,
                Country,
                Sources
            FROM Calendar
            WHERE ParentEventId = ?
            ORDER BY Date ASC, SortOrder ASC
        `)
    .bind(entityId)
    .all<CalendarItem>();

  return results;

}