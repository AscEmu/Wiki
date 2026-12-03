---
title: gameobject_spawns_overrides
type: worlddb
category: G
layout: single_markdown
---

# gameobject_spawns_overrides
This table contains data which differ from the gameobject_properties table to overwrite them on spawn.

## Structure

Field                                   | Type             | Default | Comment
--------------------------------------- | ---------------- | ------- | ---------
[id](#id)                               | int(11)          |         | key, auto
[min_expansion](#min_expansion)         | tinyint unsigned | 3       | key
[max_expansion](#max_expansion)         | tinyint unsigned | 3       |
[scale](#scale)                         | float(0)         | 0       |
[faction](#faction)                     | int(10)          | 0       |
[flags](#flags)                         | int(10)          | 0       |
[timeline_mask](#timeline_mask)         | tinyint unsigned | 1       | key

### id

spawnID to a matching gameobject_spawns entry.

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

### scale

The customized scale. It would be saved after .go mod scale X.

### faction

The faction. It would be saved after .go mod faction X.

### flags

Value | Bit   | Named                  | Description                        
----- | ----- | ---------------------- | -----------------------------------
1     | 0x001 | GO_FLAG_NONSELECTABLE  | Not selectable while animation     
2     | 0x002 | GO_FLAG_LOCKED         | Locked, needs a key to open        
4     | 0x004 | GO_FLAG_UNTARGETABLE   | not targetable                     
8     | 0x008 | GO_FLAG_TRANSPORT      | Used for transporters (ship....)?  
16    | 0x010 | GO_FLAG_NOT_SELECTABLE | Not selectable                     
32    | 0x020 | GO_FLAG_NEVER_DESPAWN  | Never despawn (mostly for doors...)
64    | 0x040 | GO_FLAG_TRIGGERED      | controled by an spell?             
512   | 0x200 | GO_FLAG_DAMAGED        | Gameobject is damaged              
1024  | 0x400 | GO_FLAG_DESTROYED      | Gameobject is destroyed            

You can combine these flags.
