---
title: graveyards
type: worlddb
category: G
layout: single_markdown
---

# graveyards
This table contains the graveyard positions per expansion. The positions of a graveyard change with the terrain of an expansion, a wrong height lets ghosts fall through the map.

## Structure

Field                                                                                    | Type             | Default | Comment
---------------------------------------------------------------------------------------- | ---------------- | ------- | ----------------------------------
[id](#id)                                                                                | int unsigned     |         | key, the safe loc id of the client
[expansion](#expansion)                                                                  | tinyint unsigned | 1       | key
[position_x](#position)                                                                  | float(0)         | 0       |
[position_y](#position)                                                                  | float(0)         | 0       |
[position_z](#position)                                                                  | float(0)         | 0       |
[orientation](#position)                                                                 | float(0)         | 0       |
[zoneid](#zoneid)                                                                        | tinyint(1)       |         | not used in core.
[adjacentzoneid](#adjacentzoneid)                                                        | tinyint(1)       |         | unused
[mapid](#mapid)                                                                          | smallint(3)      |         |
[faction](#faction)                                                                      | enum(0)          |         |
[name](#name)                                                                            | varchar(255)     |         | not used in core.

### id

The WorldSafeLocs id of the client. Together with the expansion it is the key of the row.

### expansion

Expansion the row is valid from, see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions"). The server loads, for every id, the row with the highest expansion that does not exceed its own, so a row is only needed where the data differs from the previous expansion.

### position

The position on map and the orientation.

### zoneid

Not used by core!

### adjacentzoneid

Not used by core!

### mapid

The map ID of the graveyard.

### faction

Factions can be combined... don't know why...

<pre>
0 = Alliance
1 = Horde
3 = Both
</pre>

### name

Not used by core. Just for MySQL development!