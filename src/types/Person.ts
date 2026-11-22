import type { EntityMetadata } from "./EntityMetadata";

export type Person = EntityMetadata & {
  Slug: string;
  Name: string;
  SortName: string;
  Aliases: string | null;
  WikidataId: string | null;
  BirthDate: string | null;
  DeathDate: string | null;
  Abstract: string | null;
  Quote: string | null;
  QuoteSource: string | null;
  Biography: string | null;
};

export type PersonIndex = {
  EntityId: number;
  Slug: string;
  Name: string;
  SortName: string;
};

export type PersonPath = {
  EntityId: number;
  Slug: string;
};