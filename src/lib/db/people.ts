import type { Person, PersonIndex, PersonPath } from '../../types/Person';
import { env } from 'cloudflare:workers';

export async function getPeopleIndex(): Promise<PersonIndex[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                p.EntityId,
                p.Slug,
                p.Name,
                p.SortName
            FROM People p
            JOIN Entities e ON p.EntityId = e.EntityId
            WHERE e.PublicationStatus = 1
            ORDER BY p.SortName
        `)
    .all<PersonIndex>();

  return results;
}

export async function getPersonById(entityId: number): Promise<Person> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                p.*,
                e.DateAdded,
                e.LastUpdated,
                e.PublicationStatus
            FROM People p
            JOIN Entities e ON p.EntityId = e.EntityId
            WHERE p.EntityId = ?
              AND e.PublicationStatus = 1
        `)
    .bind(entityId)
    .all<Person>();

  const person = results[0];

  if (!person) {
    throw new Error(`Person not found: ${entityId}`);
  }

  return person;
}

export async function getPeoplePaths(): Promise<PersonPath[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                p.EntityId,
                p.Slug
            FROM People p
            JOIN Entities e ON p.EntityId = e.EntityId
            WHERE e.PublicationStatus = 1
        `)
    .all<PersonPath>();

  return results;
}