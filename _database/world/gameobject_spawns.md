---
title: gameobject_spawns
type: worlddb
category: G
layout: single_markdown
---

# gameobject_spawns
This table contains the position and custom data for the spawned gameobject.

## Structure

Field                                   | Type             | Default | Comment
--------------------------------------- | ---------------- | ------- | -------
[id](#id)                               | int unsigned     |         | key
[min_expansion](#min_expansion)         | tinyint unsigned | 3       | key
[max_expansion](#max_expansion)         | tinyint unsigned | 3       |
[entry](#entry)                         | int unsigned     | 0       |
[map](#map)                             | int unsigned     | 0       |
[phase](#phase)                         | int unsigned     | 1       |
[position_x](#position_x_z)             | float            | 0       |
[position_y](#position_x_z)             | float            | 0       |
[position_z](#position_x_z)             | float            | 0       |
[orientation](#orientation)             | float            | 0       |
[rotation0](#rotation_0-3)              | float            | 0       |
[rotation1](#rotation_0-3)              | float            | 0       |
[rotation2](#rotation_0-3)              | float            | 0       |
[rotation3](#rotation_0-3)              | float            | 0       |
[spawntimesecs](#spawntimesecs)         | int              | 0       |
[state](#state)                         | int unsigned     | 0       |
[event_entry](#event_entry)             | int              | 0       |
[timeline_mask](#timeline_mask)         | tinyint unsigned | 1       | key

### id

The unique id of the spawn. Together with **min_expansion** and **timeline_mask** it is the key of the row.

### min_expansion

First expansion the row is valid for, counted inside the timeline (see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions")). A row is used when the expansion of the server lies between **min_expansion** and **max_expansion** and **timeline_mask** contains its timeline. A spawn that exists unchanged in several expansions keeps one row whose **max_expansion** is raised; a moved spawn gets a new row.

### max_expansion

Last expansion the row is valid for.

### timeline_mask

The timelines the row is valid for, the values can be added.

<pre>
1 = main timeline (Vanilla ... Midnight)
2 = classic timeline (Classic Era ... MoP Classic)
4 = WoW Forever
</pre>

### entry

The entry ID of the gameobject from the [gameobject_properties](/Wiki/database/world/gameobject_properties/ "Gameobject properties") table.

### map

The map ID where the gameobject is spawned.

### phase

The phase mask in which the gameobject is visible, 1 = the default phase.

### position_x_z

The position of the gameobject on the map.

### orientation

The facing of the gameobject in radians.

### rotation_0-3

The rotation of the gameobject as a quaternion (x, y, z, w). The client needs it for doors, chests and other objects that are not upright; 0 in all four lets the server derive it from the orientation.

### spawntimesecs

The respawn time in seconds after the object was used or destroyed, 0 = the default of the gameobject type.

### state

<pre>
0 = open
1 = closed
2 = alternative open
3 = destroyed
</pre>

### event_entry

The entry from the [gameevent_properties](/Wiki/database/world/gameevent_properties/ "Gameevent properties") table, 0 = always spawned. The object is only spawned while the event runs.
