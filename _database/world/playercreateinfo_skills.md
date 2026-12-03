---
title: playercreateinfo_skills
type: worlddb
category: P
layout: single_markdown
---

# playercreateinfo_skills
This table contains the skills for the players on create.

## Structure

Field                           | Type                   | Default | Comment
------------------------------- | ---------------------- | ------- | -------
[min_expansion](#min_expansion) | tinyint unsigned       | 1       | key
[max_expansion](#max_expansion) | tinyint unsigned       | 5       | key
[raceMask](#raceMask)           | int                    | 0       | key
[classMask](#classMask)         | int                    | 0       | key
[skillid](#skillid)             | smallint(5)            | 0       |        
[level](#level)                 | smallint(5)            | 0       |        
[note](#note)                   | VARCHAR(100)           | 0       |       
[timeline_mask](#timeline_mask) | tinyint unsigned       | 1       | key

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

Bit mask of the races the row applies to, 0 = every race. The bit of a race is 1 << (race id - 1).

### classMask

Bit mask of the classes the row applies to, 0 = every class. The bit of a class is 1 << (class id - 1).

### skillid

The skill line a new character of the race and class starts with. From 8.x on the rows follow the SkillRaceClassInfo data of the client.

### level

Minimum character level for the skill, 0 = from the start.

### note

Free text for the row, not read by the server.