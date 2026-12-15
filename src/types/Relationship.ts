
// New Relationship Directions
/* 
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
