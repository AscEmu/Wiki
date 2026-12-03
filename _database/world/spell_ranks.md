---
title: spell_ranks
type: worlddb
category: S
layout: single_markdown
---

# spell_ranks
This table defines spell rank chains. Single spell can only be part of one rank chain.

## Structure

Field                                                                       | Type             | Default | Comment
--------------------------------------------------------------------------- | ---------------- | ------- | -------
[spell_id](#spell_id)                                                       | int(10)          | 0       |
[min_expansion](#min_expansion)                                             | tinyint unsigned | 3       | key
[max_expansion](#max_expansion)                                             | tinyint unsigned | 3       |
[first_spell](#first_spell)                                                 | int(10)          | 0       | key
[rank](#rank)                                                               | tinyint(3)       | 0       | key
[comment](#comment)                                                         | varchar(50)      | ""      |
[timeline_mask](#timeline_mask)                                             | tinyint unsigned | 1       | key

### spell_id

The spell entry ID.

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

### first_spell

Spell entry ID of the first spell in rank chain.

### rank

The rank number of this spell entry in rank chain.

### comment

Comment about this spell entry (most of the time spell's name).
