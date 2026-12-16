
// New Relationship Directions
/* 
- ('contributors' , 00000001), 00000001 -> 01000000 (1 Million)
- ('organization' , 01000001), 01000001 -> 02000000 (1 Million)
- ('topic'        , 02000001), 02000001 -> 10000000 (8 Million)

- ('person'       , 10000001), 10000001 -> 20000000 (10 Million)
- ('event'        , 20000001), 20000001 -> 50000000 (30 Million)
- ('record'       , 50000001); 50000001 -> 80000000 (30 Million)


| Relationship      | Subject | Object           | Meaning 

  created_by	        Record  → Person / Org.    | Some records, like dispatches, have no author, so will be credited to organisation NOTE: or UNKNOWN
  features	          Record  → Person           | Person mentioned in story, or seen in photo
  about	              Record  → Event            | A record is about some event
  participated_in	    Person  → Event            | Connect people to events without needing to infer from records 
  categorized_under	  Event   → Topic            |
  
  
  // published_by 	      Record  → Organization     | To collect certain records together, like NBC shows NOTE: May replace with TOPIC
  // restored_from	      Record  → Record           | If a record is every restored into a new version
  // added_by 	          Record  → Contributor      | 
  // translated_by	      Record  → Contributor      |
*/
