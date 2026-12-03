---
title: player_classlevelstats
type: worlddb
category: P
layout: single_markdown
---

# player_classlevelstats
This table provides levelstats for level based on the class

## Structure

Field                               | Type             | Default | Comment
----------------------------------- | ---------------- | ------- | -------
[expansion](#expansion)             | tinyint unsigned | 2       | key
[class](#class)                     | tinyint(3)       | 0       |
[level](#level)                     | int(10)          | 0       |
[BaseHealth](#BaseHealth)           | int(10)          | 0       |
[BaseMana](#BaseMana)               | int(10)          | 0       |

### expansion

Expansion the row is valid from, see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions"). The server loads, for every class and level, the row with the highest expansion that does not exceed its own, so a row is only needed where the data differs from the previous expansion.

### class

The class this levelstat is for.

### level

the level for this stat

### BaseHealth

...

### BaseMana

...