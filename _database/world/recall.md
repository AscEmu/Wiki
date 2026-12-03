---
title: recall
type: worlddb
category: R
layout: single_markdown
---

# recall
This table contains spells that creatures use instead of advanced scripting.

## Structure

Field                                | Type             | Default | Comment
------------------------------------ | ---------------- | ------- | ---------
[id](#id)                            | bigint(20)       |         | key, auto
[min_expansion](#min_expansion)      | tinyint unsigned | 3       | key
[max_expansion](#max_expansion)      | tinyint unsigned | 3       |
[name](#name)                        | varchar(100)     |         |
[MapId](#MapId)                      | int(10)          | 0       |
[positionX](#positions)              | float(0)         | 0       |
[positionY](#positions)              | float(0)         | 0       |
[positionZ](#positions)              | float(0)         | 0       |
[Orientation](#positions)            | float(0)         | 0       |
[timeline_mask](#timeline_mask)      | tinyint unsigned | 1       | key

### id

Id for this recall, only used internal.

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

### name

The name of the port, used by the command .recall port and found with the command .recall list.

### MapId

The Map ID of the port point

### position

Alignement by arriving the point.