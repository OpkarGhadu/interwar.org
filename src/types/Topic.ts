import type { EntityMetadata } from "./EntityMetadata";

export type Topic = EntityMetadata & {
  Slug: string;
  Name: string;
  Description: string | null;
  Sources: string | null;
};

export type TopicIndex = {
  EntityId: number;
  Slug: string;
  Name: string;
};

export type TopicPath = {
  EntityId: number;
  Slug: string;
};