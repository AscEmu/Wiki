---
title: gameobject_spawns_extra
type: worlddb
category: G
layout: single_markdown
---

# gameobject_spawns_extra

This table contains the parent rotation for the spawned gameobject.

## Structure

Field                                   | Type             | Default | Comment
--------------------------------------- | ---------------- | ------- | ---------
[id](#id)                               | int(11)          |         | key, auto
[min_expansion](#min_expansion)         | tinyint unsigned | 3       | key
[max_expansion](#max_expansion)         | tinyint unsigned | 3       |
[parent_rotation0](#parent_rotation0-3) | float(0)         | 0       |
[parent_rotation1](#parent_rotation0-3) | float(0)         | 0       |
[parent_rotation2](#parent_rotation0-3) | float(0)         | 0       |
[parent_rotation3](#parent_rotation0-3) | float(0)         | 0       |
[timeline_mask](#timeline_mask)         | tinyint unsigned | 1       | key

### id

spawnID to a matching gameobject_spawns entry.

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

### parent_rotation0-3

......
