import type { Record } from '../../types/Record';
import { env } from 'cloudflare:workers';

/*
DISTINCT prevents duplicate records.
Sort by publication date, then creation date, then date added.
*/
export async function getRecordsForPerson(personId: number): Promise<Record[]> {
    const { results } = await env.interwarDB
        .prepare(`
            SELECT DISTINCT
                r.*,
                e.DateAdded,
                e.LastUpdated,
                e.PublicationStatus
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
        .bind(personId)
        .all<Record>();

    return results;
}