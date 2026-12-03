---
title: player_xp_for_level
type: worlddb
category: P
layout: single_markdown
---

# player_xp_for_level
This table defines the needed xp for player levelup.

## Structure

Field                               | Type             | Default | Comment
----------------------------------- | ---------------- | ------- | -------
[player_lvl](#player_lvl)           | tinyint(3)       |         | key
[expansion](#expansion)             | tinyint unsigned | 3       | key
[next_lvl_req_xp](#next_lvl_req_xp) | int(11)          |         |

### player_lvl

The (current) playerlevel.

### expansion

Expansion the row is valid from, see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions"). The server loads, for every level, the row with the highest expansion that does not exceed its own, so a row is only needed where the data differs from the previous expansion.

### next_lvl_req_xp

The needed xp for the next level.