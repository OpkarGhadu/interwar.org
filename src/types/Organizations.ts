import type { EntityMetadata } from "./EntityMetadata";

export type Organization = EntityMetadata & {
  Slug: string;
  Name: string;
  SortName: string;
  Aliases: string | null;
  FoundedDate: string | null;
  DissolvedDate: string | null;
  Description: string | null;
  Sources: string | null;
};

export type OrganizationIndex = {
  EntityId: number;
  Slug: string;
  Name: string;
  SortName: string;
};

export type OrganizationPath = {
  EntityId: number;
  Slug: string;
};