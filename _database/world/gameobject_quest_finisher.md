---
title: gameobject_quest_finisher
type: worlddb
category: G
layout: single_markdown
---

# gameobject_quest_finisher
This table contains the gameobjects which finish a quest.

## Structure

Field                                                                               | Type             | Default | Comment
----------------------------------------------------------------------------------- | ---------------- | ------- | -------
[id](#id)                                                                           | int(11)          | 0       |
[quest](#quest)                                                                     | int(11)          | 0       |
[min_expansion](#min_expansion)                                                     | tinyint unsigned | 3       | key
[max_expansion](#max_expansion)                                                     | tinyint unsigned | 3       |
[timeline_mask](#timeline_mask)                                                     | tinyint unsigned | 1       | key

### id

The entry ID of the gameobject from [gameobject_properties](/Wiki/database/world/gameobject_properties/ "Gameobject properties") table.

### quest

The quest ID to finish from [quest_properties](/Wiki/database/world/quest_properties/ "Quest properties") table.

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
