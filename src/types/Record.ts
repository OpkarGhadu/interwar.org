import type { EntityMetadata } from "./EntityMetadata";

export type Record = EntityMetadata & {
  Slug: string;
  RecordType: string;
  MediaFormat: "image" | "audio" | "text" | "video";
  DocumentTitle: string;
  Abstract: string | null;
  Description: string | null;
  Sources: string | null;
  OriginalLanguage: string | null;
  OriginalText: string | null;
  TranslatedText: string | null;
  Date: string | null;
  DateEnd: string | null;
  InternetArchiveLink: string | null;
  StorageKey: string | null;
  Rights: string | null;
  Notes: string | null;
  City: string | null;
  Country: string | null;
};

export type RecordIndex = {
  EntityId: number;
  Slug: string;
  DocumentTitle: string;
  RecordType: string;
  MediaFormat: "image" | "audio" | "text" | "video";
  Date: string | null;
};

export type RecordPath = {
  EntityId: number;
  Slug: string;
};

export type RecordCreator = {
    EntityId: number;
    Slug: string;
    Name: string;
}

export type RecordEvent = {
    EntityId: number;
    Slug: string;
    Name: string;
    StartDate: string | null;
    EndDate: string | null;
}

// For the people a record is about
export type RecordPerson = {
    EntityId: number;
    Slug: string;
    Name: string;
}