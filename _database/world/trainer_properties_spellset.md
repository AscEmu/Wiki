---
title: trainer_properties_spellset
type: worlddb
category: T
layout: single_markdown
---

# trainer_properties_spells
This table defines the trainable spells for a trainer.

## Structure

Field                                                                                    | Type             | Default | Comment
---------------------------------------------------------------------------------------- | ---------------- | ------- | ----------
[id](#id)                                                                                | int(11)          | 0       | Unique Key
[min_expansion](#min_expansion)                                                          | tinyint unsigned | 1       | Unique Key
[max_expansion](#max_expansion)                                                          | tinyint unsigned | 4       |
[cast_spell](#cast_spell)                                                                | int(11)          | 0       | Unique Key
[learn_spell](#learn_spell)                                                              | int(11)          | 0       | Unique Key
[spellcost](#spellcost)                                                                  | int(11)          | 0       |
[reqspell](#reqspell)                                                                    | int(11)          | 0       |
[reqskill](#reqskill)                                                                    | int(11)          | 0       |
[reqskillvalue](#reqskillvalue)                                                          | int(11)          | 0       |
[reqlevel](#reqlevel)                                                                    | int(11)          | 0       |
[deletespell](#deletespell)                                                              | int(11)          | 0       |
[static](#static)                                                                        | int(11)          | 0       |
[timeline_mask](#timeline_mask)                                                          | tinyint unsigned | 1       | Unique Key

### id

The Id for defining a set of spells for a trainer.

### min_expansion

First expansion this row is valid to train, counted inside the timeline (see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions")). A set holds the rows of every expansion, the server loads the rows whose range contains its expansion and whose **timeline_mask** contains its timeline.

### max_expansion

Last expansion this row is valid to train.

### timeline_mask

The timelines the row is valid for, the values can be added.

<pre>
1 = main timeline (Vanilla ... Midnight)
2 = classic timeline (Classic Era ... MoP Classic)
4 = WoW Forever
</pre>

### cast_spell

The spell ID which would be cast by the trainer.

### learn_spell

The spell ID which would be teached by the trainer.

### spellcost

The cost to learn this spell.  

### reqspell

The spell entry ID which is required to learn the new spell.

### reqskill

The required skill entry ID.

### reqskillvalue

The required skill value of the required skill.

### reqlevel

The required level of the player to learn this spell.

### deletespell

The spell entry ID which would be removed.

### static

1 = this spell is always visible in this spell set.

### under development

This table is not in production.