---
title: totemdisplayids
type: worlddb
category: T
layout: single_markdown
---

# totemdisplayids
This table contains the displayids for the totems. 

## Structure

Field                                 | Type             | Default | Comment
------------------------------------- | ---------------- | ------- | -------
[race](#race)                         | smallint(2)      |         | key
[expansion](#expansion)               | tinyint unsigned | 3       | key
[totem](#totem)                       | int(8)           |         | key
[displayid](#displayid)               | int(8)           | NULL    |

### race

Race id of the character.

### expansion

Expansion the row is valid from, see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions"). The server loads, for every race and totem, the row with the highest expansion that does not exceed its own, so a row is only needed where the data differs from the previous expansion.

### totem

DisplayId of the basic totem.

### displayid

Race specific displayid for the totem.
