import type { EntityMetadata } from "./EntityMetadata";

export type Event = EntityMetadata & {
  Slug: string;
  Name: string;
  StartDate: string | null;
  EndDate: string | null;
  Location: string | null;
  Description: string | null;
  Sources: string | null;
};

export type EventIndex = {
  EntityId: number;
  Slug: string;
  Name: string;
  StartDate: string | null;
};

export type EventPath = {
  EntityId: number;
  Slug: string;
};