import type { Record, RecordCreator, RecordEvent, RecordIndex, RecordPath, RecordPerson } from '../../types/Record';
import { env } from 'cloudflare:workers';

// Full record for an individual record page
export async function getRecordById(entityId: number): Promise<Record> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                r.*,
                e.DateAdded,
                e.LastUpdated,
                e.PublicationStatus
            FROM Records r
            JOIN Entities e ON r.EntityId = e.EntityId
            WHERE r.EntityId = ?
              AND e.PublicationStatus = 1
        `)
    .bind(entityId)
    .all<Record>();

  const record = results[0];

  if (!record) {
    throw new Error(`Record not found: ${entityId}`);
  }

  return record;
}

// See who created a record
export async function recordCreatedBy(
  entityId: number): Promise<RecordCreator[]>  {
    const { results } = await env.interwarDB
        .prepare(`
            SELECT
                p.EntityId,
                p.Slug,
                p.Name
            FROM Relationships r
            JOIN People p
                ON p.EntityId = r.ObjectEntityId
            WHERE r.RelationshipType = 'created_by'
              AND r.SubjectEntityId = ?
              AND r.PublicationStatus = 1
            ORDER BY p.SortName ASC
        `)
        .bind(entityId)
        .all<RecordCreator>();

    return results;
};

// Get all events a record is part of
export async function recordAssociatedEvents(
    entityId: number
): Promise<RecordEvent[]> {
    const { results } = await env.interwarDB
        .prepare(`
            SELECT
                e.EntityId,
                e.Slug,
                e.Name,
                e.StartDate,
                e.EndDate
            FROM Relationships r
            JOIN Events e
                ON e.EntityId = r.ObjectEntityId
            WHERE r.RelationshipType = 'about'
              AND r.SubjectEntityId = ?
              AND r.PublicationStatus = 1
              AND e.EntityId IN (
                  SELECT EntityId
                  FROM Entities
                  WHERE PublicationStatus = 1
              )
            ORDER BY e.StartDate ASC
        `)
        .bind(entityId)
        .all<RecordEvent>();

    return results;
}

// Get all people a record is about
export async function recordAssociatedPeople(
    entityId: number
): Promise<RecordPerson[]> {
    const { results } = await env.interwarDB
        .prepare(`
            SELECT
                p.EntityId,
                p.Slug,
                p.Name
            FROM Relationships r
            JOIN People p
                ON p.EntityId = r.ObjectEntityId
            WHERE r.RelationshipType = 'features'
              AND r.SubjectEntityId = ?
              AND r.PublicationStatus = 1
              AND p.EntityId IN (
                  SELECT EntityId
                  FROM Entities
                  WHERE PublicationStatus = 1
              )
            ORDER BY p.SortName ASC
        `)
        .bind(entityId)
        .all<RecordPerson>();

    return results;
}

// index for a particular person's page
/*
export async function getRecordsForPerson(entityId: number): Promise<RecordIndex[]> {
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
            JOIN Entities person ON rel.ObjectEntityId = person.EntityId
            WHERE rel.ObjectEntityId = ?
              AND rel.RelationshipType IN ('features', 'created_by')
              AND rel.PublicationStatus = 1
              AND e.PublicationStatus = 1
              AND person.EntityType = 'person'
              AND person.PublicationStatus = 1
            ORDER BY COALESCE(r.Date, e.DateAdded) DESC
        `)
    .bind(entityId)
    .all<RecordIndex>();

  return results;
}
*/

// Records created by a particular person
export async function getRecordsCreatedByPerson(entityId: number): Promise<RecordIndex[]> {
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
            JOIN Entities person ON rel.ObjectEntityId = person.EntityId
            WHERE rel.ObjectEntityId = ?
              AND rel.RelationshipType = 'created_by'
              AND rel.PublicationStatus = 1
              AND e.PublicationStatus = 1
              AND person.EntityType = 'person'
              AND person.PublicationStatus = 1
            ORDER BY COALESCE(r.Date, e.DateAdded) DESC
        `)
    .bind(entityId)
    .all<RecordIndex>();

  return results;
}

// Records featuring a particular person
export async function getRecordsFeaturingPerson(entityId: number): Promise<RecordIndex[]> {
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
            JOIN Entities person ON rel.ObjectEntityId = person.EntityId
            WHERE rel.ObjectEntityId = ?
              AND rel.RelationshipType = 'features'
              AND rel.PublicationStatus = 1
              AND e.PublicationStatus = 1
              AND person.EntityType = 'person'
              AND person.PublicationStatus = 1
            ORDER BY COALESCE(r.Date, e.DateAdded) DESC
        `)
    .bind(entityId)
    .all<RecordIndex>();

  return results;
}

// Entity IDs and slugs for static paths
export async function getRecordPaths(): Promise<RecordPath[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                r.EntityId,
                r.Slug
            FROM Records r
            JOIN Entities e ON r.EntityId = e.EntityId
            WHERE e.PublicationStatus = 1
        `)
    .all<RecordPath>();

  return results;
}

export async function getRecordIndex(): Promise<RecordIndex[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                r.EntityId,
                r.Slug,
                r.DocumentTitle,
                r.RecordType,
                r.MediaFormat,
                r.Date
            FROM Records r
            JOIN Entities e ON r.EntityId = e.EntityId
            WHERE e.PublicationStatus = 1
            ORDER BY COALESCE(r.Date, e.DateAdded) ASC
        `)
    .all<RecordIndex>();

  return results;
}