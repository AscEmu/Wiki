---
title: gameevent_properties
type: worlddb
category: G
layout: single_markdown
---

# gameevent_properties
This table contains the start/endtime for auto events.

## Structure

Field                           | Type             | Default             | Comment
------------------------------- | ---------------- | ------------------- | -------
[entry](#entry)                 | tinyint(3)       |                     | key
[min_expansion](#min_expansion) | tinyint unsigned | 3                   | key
[max_expansion](#max_expansion) | tinyint unsigned | 3                   |
[start_time](#start_time)       | timestamp        | NULL                |
[end_time](#end_time)           | timestamp        | NULL                |
[occurence](#occurence)         | bigint(20)       | 5184000             |
[length](#length)               | bigint(20)       | 2592000             |
[holiday](#holiday)             | mediumint(8)     | 0                   |
[description](#description)     | varchar(255)     |                     |
[world_event](#world_event)     | tinyint(3)       | 0                   |
[announce](#announce)           | tinyint(3)       | 2                   |
[timeline_mask](#timeline_mask) | tinyint unsigned | 1                   | key

### entry

The entry ID of the event.

### min_expansion

First expansion the row is valid for, counted inside the timeline (see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions")). A row is used when the expansion of the server lies between **min_expansion** and **max_expansion** and **timeline_mask** contains its timeline. The dumps of the newer clients only add a row where occurence, length, holiday or the world event flag differ.

### max_expansion

Last expansion the row is valid for.

### timeline_mask

The timelines the row is valid for, the values can be added.

<pre>
1 = main timeline (Vanilla ... Midnight)
2 = classic timeline (Classic Era ... MoP Classic)
4 = WoW Forever
</pre>

### start_time

the absolute start time. Events will never start before.

### end_time

the absolute end time. Events will never start after.

### occurence

Delay in minutes between occurences of the event.

### length

Length in minutes of the event.

### holiday

The holiday id from dbc.

### description

The name/description of the event.

### world_event

<pre>
0 = normal event
1 = world event
</pre>

### announce

<pre>
0 = no announce
1 = announce
2 = custom - not used
</pre>