/* 
| Relationship   | Subject | Object             | Meaning |

| `created_by`   | Record  | Person             | Person who created the record |
| `features`     | Record  | Person             | Person depicted, interviewed, or addressed |
| `about       ` | Record  | Event\Topic        | Subject matter of the record |
| `published_by` | Record  | Organization       | Organization that published or broadcast the record |
| `delivered_at` | Record  | Event              | Event at which a speech or recording was delivered |
| 'contains'     | Event   | Event              | Subject is Parent Event
*/

/* CONTRIBUTORS TABLE
| Relationship    | Subject      | Object       | Meaning |
| 'contributed_by'| Page/Record  | Contributor  | Person who added a page or record
| 'translated_by  | Record       | Contributor  | Person who translated a record
*/
