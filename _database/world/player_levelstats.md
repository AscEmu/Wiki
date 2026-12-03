---
title: player_levelstats
type: worlddb
category: P
layout: single_markdown
---

# player_levelstats
This table provides base level stats for class/race combination.

## Structure

Field                               | Type             | Default | Comment
----------------------------------- | ---------------- | ------- | -------
[expansion](#expansion)             | tinyint unsigned | 5       | key
[race](#race)                       | tinyint(3)       | 0       |
[class](#class)                     | tinyint(3)       | 0       |
[level](#level)                     | int(10)          | 0       |
[BaseStrength](#BaseStrength)       | tinyint(3)       | 0       |
[BaseAgility](#BaseAgility)         | tinyint(3)       | 0       |
[BaseStamina](#BaseStamina)         | tinyint(3)       | 0       |
[BaseIntellect](#BaseIntellect)     | tinyint(3)       | 0       |
[BaseSpirit](#BaseSpirit)           | tinyint(3)       | 0       |

### expansion

Expansion the row is valid from, see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions"). The server loads, for every race, class and level, the row with the highest expansion that does not exceed its own, so a row is only needed where the data differs from the previous expansion.

### race

...

### class

...

### level

The player level to apply these stats.

### BaseStrength

...

### BaseAgility

...

### BaseStamina

...

### BaseIntellect

...

### BaseSpirit

...
