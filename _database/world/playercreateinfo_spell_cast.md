---
title: playercreateinfo_spell_cast
type: worlddb
category: P
layout: single_markdown
---

# playercreateinfo_spell_cast
This table contains the spells for new created players to cast on.

## Structure

Field                       | Type             | Default | Comment
--------------------------- | ---------------- | ------- | -------
[expansion](#expansion)     | tinyint unsigned | 5       | key
[raceMask](#raceMask)       | int()            | 0       | key
[classMask](#classMask)     | int()            | 0       | key
[spellid](#spellid)         | mediumint(10)    | 0       |
[note](#note)               | VARCHAR(200)     | 0       |

### expansion

Expansion the row is valid from, see [Expansions](/Wiki/docs/docs_dev/clientversions/#expansions "Client versions"). The server loads the rows of the highest expansion that does not exceed its own, the spells of that expansion are taken as a whole.

### raceMask

...

### classMask

...

### spellid

The ID of the spell...

### note

...