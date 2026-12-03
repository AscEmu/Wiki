---
title: npc_gossip_properties
type: worlddb
category: N
layout: single_markdown
---

# npc_gossip_properties
This table defines the gossip textids for creatures. 

## Structure

Field                                                                                 | Type             | Default | Comment
------------------------------------------------------------------------------------- | ---------------- | ------- | -------
[creatureid](#creatureid)                                                             | int(10)          | 0       |
[expansion](#expansion)                                                               | tinyint unsigned | 1       | key
[textid](#textid)                                                                     | int(10)          | 0       |

### creatureid

The entry ID from [creature_properties](/Wiki/database/world/creature_properties/ "Creature properties")

### expansion

Expansion the row is valid from, see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions"). The server loads, for every creature, the row with the highest expansion that does not exceed its own, so a row is only needed where the data differs from the previous expansion.

### textid

The text ID from [npc_gossip_texts](/Wiki/database/world/npc_gossip_texts/ "Npc gossip texts")