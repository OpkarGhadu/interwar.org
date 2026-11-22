import type { EntityMetadata } from "./EntityMetadata";

export type Contributor = EntityMetadata & {
  Slug: string;
  Name: string;
  Biography: string | null;
  Website: string | null;
};

export type ContributorIndex = {
  EntityId: number;
  Slug: string;
  Name: string;
};

export type ContributorPath = {
  EntityId: number;
  Slug: string;
};