import type { EntityMetadata } from "./EntityMetadata";

export type Event = EntityMetadata & {
  Slug: string;
  Name: string;
  StartDate: string | null;
  EndDate: string | null;
  Description: string | null;
  Sources: string | null;
  City: string | null;
  Country: string | null;
};

export type EventIndex = {
  EntityId: number;
  Slug: string;
  Name: string;
  StartDate: string | null;
  EndDate: string | null;
};

export type EventPath = {
  EntityId: number;
  Slug: string;
};