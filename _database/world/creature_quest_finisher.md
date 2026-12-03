---
title: creature_quest_finisher
type: worlddb
category: C
layout: single_markdown
---

# creature_quest_finisher
This table contains the creatures which finish quests

## Structure

Field                                                                             | Type                 | Default    | Comment
--------------------------------------------------------------------------------- | -------------------- | ---------- | -------
[id](#id)                                                                         | int(10)              | 0          |        
[quest](#quest)                                                                   | int(10)              | 0          |        
[min_expansion](#min_expansion)                                                   | tinyint unsigned     | 3          |
[max_expansion](#max_expansion)                                                   | tinyint unsigned     | 3          |
[timeline_mask](#timeline_mask)                                                   | tinyint unsigned     | 1          |

### id

The Entry ID of the mob that completes the quest, from [creature_properties](/Wiki/database/world/creature_properties/ "Creature properties").

### quest

The Entry ID for the quest to be completed, from [quest_properties](/Wiki/database/world/quest_properties/ "Quest properties").

### min_expansion

First expansion the row is valid for, counted inside the timeline (see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions")). A row is used when the expansion of the server lies between **min_expansion** and **max_expansion** and **timeline_mask** contains its timeline.

### max_expansion

Last expansion the row is valid for.

### timeline_mask

The timelines the row is valid for, the values can be added.

<pre>
1 = main timeline (Vanilla ... Midnight)
2 = classic timeline (Classic Era ... MoP Classic)
4 = WoW Forever
</pre>
