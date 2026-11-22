import type { Contributor, ContributorIndex, ContributorPath } from '../../types/Contributor';
import { env } from 'cloudflare:workers';

export async function getContributorIndex(): Promise<ContributorIndex[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                c.EntityId,
                c.Slug,
                c.Name,
                c.SortName
            FROM Contributors c
            JOIN Entities e ON c.EntityId = e.EntityId
            WHERE e.PublicationStatus = 1
            ORDER BY c.SortName
        `)
    .all<ContributorIndex>();

  return results;
}

export async function getContributorById(entityId: number): Promise<Contributor> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                c.*,
                e.DateAdded,
                e.LastUpdated,
                e.PublicationStatus
            FROM Contributors c
            JOIN Entities e ON c.EntityId = e.EntityId
            WHERE c.EntityId = ?
              AND e.PublicationStatus = 1
        `)
    .bind(entityId)
    .all<Contributor>();

  const contributor = results[0];

  if (!contributor) {
    throw new Error(`Contributor not found: ${entityId}`);
    }

    return contributor;
}

export async function getContributorPaths(): Promise<ContributorPath[]> {
    const { results } = await env.interwarDB
        .prepare(`
            SELECT
                c.EntityId,
                c.Slug
            FROM Contributors c
            JOIN Entities e ON c.EntityId = e.EntityId
            WHERE e.PublicationStatus = 1
        `)
        .all<ContributorPath>();

    return results;
}