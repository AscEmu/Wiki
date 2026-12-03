---
title: playercreateinfo
type: worlddb
category: P
layout: single_markdown
---

# playercreateinfo
This table contains the needed information for new players.

## Structure

Field                               | Type             | Default | Comment
----------------------------------- | ---------------- | ------- | -------
[expansion](#expansion)             | tinyint unsigned | 5       | key
[race](#race)                       | tinyint(3)       | 0       |
[class](#class)                     | tinyint(3)       | 0       |
[mapID](#mapID)                     | int(10)          | 0       |
[zoneID](#zoneID)                   | int(10)          | 0       |
[positionX](#position)              | float(0)         | 0       |
[positionY](#position)              | float(0)         | 0       |
[positionZ](#position)              | float(0)         | 0       |
[orientation](#position)            | float(0)         | 0       |

### expansion

Expansion the row is valid from, see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions"). The server loads, for every race and class, the row with the highest expansion that does not exceed its own, so a row is only needed where the data differs from the previous expansion.

### race

...

### class

...

### mapID

...

### zoneID

...

### position

...
