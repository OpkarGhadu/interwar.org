export type PublicationStatus = 0 | 1 | 2;

export type EntityType =
  | "person"
  | "record"
  | "event"
  | "organization"
  | "topic"
  | "contributor";

export type RelationshipType =
  | "created_by"      // Person
  | "features"        // Person
  | "about"           // Event|Person|Topic
  | "published_by"    // Organization
  | "delivered_at"    // Location
  | "restored_from"   // Record
  | "added_by"        // Contributor
  | "translated_by";  // Contributor

export type Entity = {
  EntityId: number;
  EntityType: EntityType;
  PublicationStatus: PublicationStatus;
  DateAdded: string;
  LastUpdated: string;
};

export type EntityMetadata = {
  EntityId: number;
  DateAdded: string;
  LastUpdated: string;
  PublicationStatus: PublicationStatus;
};

/* 
| Relationship   | Subject | Object             | Meaning |
| `created_by`   | Record  | Person             | Person who created the record |
| `features`     | Record  | Person             | Person depicted, interviewed, or addressed |
| `about       ` | Record  | Event\Person\Topic | Subject matter of the record |
| `published_by` | Record  | Organization       | Organization that published or broadcast the record |
| `delivered_at` | Record  | Event              | Event at which a speech or recording was delivered |
*/

/* 
| Relationship    | Subject      | Object       | Meaning |
| 'contributed_by'| Page/Record  | Contributor  | Person who added a page or record
| 'translated_by  | Record       | Contributor  | Person who translated a record
*/
