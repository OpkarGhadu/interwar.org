import type { EventIndex } from '../../types/Event';
import type { Topic, TopicIndex, TopicPath } from '../../types/Topic';
import { env } from 'cloudflare:workers';

export async function getTopicsIndex(): Promise<TopicIndex[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                t.EntityId,
                t.Slug,
                t.Name
            FROM Topics t
            JOIN Entities e ON t.EntityId = e.EntityId
            WHERE e.PublicationStatus = 1
            ORDER BY t.Name
        `)
    .all<TopicIndex>();

  return results;
}

export async function getTopicById(entityId: number): Promise<Topic> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                t.*,
                e.DateAdded,
                e.LastUpdated,
                e.PublicationStatus
            FROM Topics t
            JOIN Entities e ON t.EntityId = e.EntityId
            WHERE t.EntityId = ?
              AND e.PublicationStatus = 1
        `)
    .bind(entityId)
    .all<Topic>();

  const topic = results[0];

  if (!topic) {
    throw new Error(`Topic not found: ${entityId}`);
  }

  return topic;
}

export async function getTopicsPaths(): Promise<TopicPath[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT
                t.EntityId,
                t.Slug
            FROM Topics t
            JOIN Entities e ON t.EntityId = e.EntityId
            WHERE e.PublicationStatus = 1
        `)
    .all<TopicPath>();

  return results;
}


export async function getEventsForTopic(topicId: number): Promise<EventIndex[]> {
  const { results } = await env.interwarDB
    .prepare(`
            SELECT DISTINCT
                ev.EntityId,
                ev.Slug,
                ev.Name,
                ev.StartDate
            FROM Events ev
            JOIN Entities e ON ev.EntityId = e.EntityId
            JOIN Relationships rel ON ev.EntityId = rel.SubjectEntityId
            WHERE rel.ObjectEntityId = ?
              AND rel.RelationshipType = 'categorized_under'
              AND rel.PublicationStatus = 1
              AND e.PublicationStatus = 1
            ORDER BY COALESCE(ev.StartDate, e.DateAdded) DESC
        `)
    .bind(topicId)
    .all<EventIndex>();

  return results;
}

