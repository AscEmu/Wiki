---
title: playercreateinfo_spell_learn
type: worlddb
category: P
layout: single_markdown
---

# playercreateinfo_spell_learn
This table contains the spells for new created players to learn.

## Structure

Field                           | Type             | Default | Comment
------------------------------- | ---------------- | ------- | -------
[min_expansion](#min_expansion) | tinyint unsigned | 1       | key
[max_expansion](#max_expansion) | tinyint unsigned | 5       | key
[raceMask](#raceMask)           | int()            | 0       | key
[classMask](#classMask)         | int()            | 0       | key
[spellid](#spellid)             | mediumint(10)    | 0       |
[note](#note)                   | VARCHAR(200)     | 0       |
[timeline_mask](#timeline_mask) | tinyint unsigned | 1       | key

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

### raceMask

...

### classMask

...

### spellid

The ID of the spell...

### note

...