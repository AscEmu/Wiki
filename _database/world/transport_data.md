---
title: transport_data
type: worlddb
category: T
layout: single_markdown
---

# transport_data
This table includes all transport data needed to create it. 

## Structure

Field                           | Type             | Default | Comment
------------------------------- | ---------------- | ------- | -------
[entry](#entry)                 | mediumint(8)     | 0       | key
[min_expansion](#min_expansion) | tinyint unsigned | 3       | key
[max_expansion](#max_expansion) | tinyint unsigned | 3       |
[name](#name)                   | text             |         |
[timeline_mask](#timeline_mask) | tinyint unsigned | 1       | key

### entry

The transport entry ID.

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

The transport name (optional).
