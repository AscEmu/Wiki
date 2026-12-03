---
title: Clientversions
type: devGroup
layout: single_markdown
position: 1
---

# Clientversions
This table contains the information about client patch versions

## Expansions

Every expansion has a number. **ClientVersion** in world.conf selects the expansion a world server runs (1 to 12 and 100), the world database binds its rows to an expansion with the same numbers.

Number | Expansion      | Client build | Timeline | In timeline
------ | -------------- | ------------ | -------- | -----------
1      | Vanilla        | 5875         | main     | 1
2      | TBC            | 8606         | main     | 2
3      | WotLK          | 12340        | main     | 3
4      | Cata           | 15595        | main     | 4
5      | MoP            | 18414        | main     | 5
6      | WoD            | 21742        | main     | 6
7      | Legion         | 26972        | main     | 7
8      | BfA            | 35662        | main     | 8
9      | Shadowlands    | 45745        | main     | 9
10     | Dragonflight   | 55664        | main     | 10
11     | The War Within | 65299        | main     | 11
12     | Midnight       | 70783        | main     | 12
50     | Classic Era    |              | classic  | 1
51     | TBC Classic    |              | classic  | 2
52     | WotLK Classic  |              | classic  | 3
53     | Cata Classic   |              | classic  | 4
54     | MoP Classic    |              | classic  | 5
100    | WoW Forever    | 71139        | forever  | 1

### Database columns

Tables with one row per entry and expansion carry the number in **expansion**. The server loads the row with the highest number that does not exceed its own. A server of the main timeline reads the rows from 1 on, a server of the classic timeline the rows from 50 on, WoW Forever all rows up to 100.

Tables with a range carry **min_expansion**, **max_expansion** and **timeline_mask**. The range counts inside the timeline (column **In timeline**), the mask names the timelines the row is valid for, the values can be added. A row is loaded when the position of the server in its timeline lies in the range and its timeline is set in the mask.

<pre>
1 = main
2 = classic
4 = forever
</pre>

## Patches

patch      | date       | client_build | interface | comment                  
---------- | ---------- | ------------ | --------- | -------------------------
0.5.3      | 2003-12-11 | 3368         | 50        | Beta
0.5.5      | 2004-03-12 | 3494         | 50        | Beta
0.6.0      | 2004-04-13 | 3592         | 60        | Beta
0.7.0      | 2004-06-13 | 3694         | 70        | Beta
0.7.1      | 2004-06-14 | 3702         | 70        | Beta
0.7.2      | 2004-06-16 | 3705         | 70        | Beta
0.7.3      | 2004-06-17 | 3710         | 70        | Beta
0.7.5      | 2004-06-23 | 3711         | 70        | Beta
0.7.6      | 2004-06-26 | 3712         | 70        | Beta
0.8.0      | 2004-07-07 | 3734         | 80        | Beta
0.9.0      | 2004-08-17 | 3807         | 90        | Beta
0.9.1      | 2004-08-24 | 3810         | 91        | Beta
0.10.0     | 2004-09-18 | 3892         | 100       | Beta
0.11.0     | 2004-09-29 | 3925         | 110       | Beta
0.12.0     | 2004-10-11 | 3988         | 120       | Beta
1.1.0      | 2004-11-07 | 4044         | 1100      | World of Warcraft
1.1.1      | 2004-11-17 | 4062         | 1100      | World of Warcraft
1.1.2      | 2004-12-06 | 4125         | 1100      | World of Warcraft
1.2.0      | 2004-12-18 | 4149         | 1200      | Mysteries of Maraudon    
1.2.1      | 2004-12-21 | 4150         | 1200      | Mysteries of Maraudon    
1.2.2      | 2005-02-15 | 4196         | 1200      | Mysteries of Maraudon    
1.2.3      | 2005-02-22 | 4211         | 1200      | Mysteries of Maraudon    
1.2.4      | 2005-02-22 | 4222         | 1200      | Mysteries of Maraudon    
1.3.0      | 2005-03-07 | 4284         | 1300      | Ruins of the Dire Mau    
1.3.1      | 2005-03-22 | 4297         | 1300      | Ruins of the Dire Mau    
1.4.0      | 2005-04-08 | 4341         | 1300      | The Call to War          
1.4.1      | 2005-05-03 | 4364         | 1300      | The Call to War          
1.4.2      | 2005-05-03 | 4375         | 1300      | The Call to War          
1.5.0      | 2005-06-07 | 4442         | 1500      | Battlegrounds            
1.5.1      | 2005-06-14 | 4449         | 1500      | Battlegrounds            
1.6.0      | 2005-07-12 | 4500         | 1600      | Assault on Blackwing Lair
1.6.1      | 2005-08-02 | 4544         | 1600      | Assault on Blackwing Lair
1.7.0      | 2005-09-13 | 4671         | 1700      | Rise of the Blood God    
1.7.1      | 2005-09-22 | 4695         | 1700      | Rise of the Blood God    
1.8.0      | 2005-10-10 | 4735         | 1800      | Dragons of Nightmare     
1.8.1      | 2005-10-25 | 4769         | 1800      | Dragons of Nightmare     
1.8.2      | 2005-10-27 | 4784         | 1800      | Dragons of Nightmare     
1.8.3      | 2005-11-15 | 4807         | 1800      | Dragons of Nightmare     
1.8.4      | 2005-12-05 | 4878         | 1800      | Dragons of Nightmare     
1.9.0      | 2006-01-03 | 4937         | 10900     | The Gates of Ahn'Qiraj   
1.9.1      | 2006-01-10 | 4983         | 10900     | The Gates of Ahn'Qiraj   
1.9.2      | 2006-01-12 | 4996         | 10900     | The Gates of Ahn'Qiraj   
1.9.3      | 2006-02-07 | 5059         | 10900     | The Gates of Ahn'Qiraj   
1.9.4      | 2006-02-14 | 5086         | 10900     | The Gates of Ahn'Qiraj   
1.10       | 2006-03-28 | 5195         | 11000     | Storms of Azeroth        
1.10.1     | 2006-04-11 | 5230         | 11000     | Storms of Azeroth        
1.10.2     | 2006-05-02 | 5302         | 11000     | Storms of Azeroth        
1.11       | 2006-06-20 | 5428         | 11100     | Shadow of the Necropolis 
1.11.1     | 2006-06-28 | 5462         | 11100     | Shadow of the Necropolis 
1.11.2     | 2006-07-11 | 5464         | 11100     | Shadow of the Necropolis 
1.12       | 2006-08-22 | 5595         | 11200     | Drums of War             
1.12.1     | 2006-09-26 | 5875         | 11200     | Drums of War             
1.12.2     | 2006-10-13 | 6005         | 11200     | Drums of War             
2.0.0      | 2006-11-24 | 6080         | 20000     | Before the Storm         
2.0.1      | 2006-12-05 | 6180         | 20000     | Before the Storm         
2.0.3      | 2007-01-09 | 6299         | 20003     | Before the Storm         
2.0.4      | 2007-01-12 | 6314         | 20003     | Before the Storm         
2.0.5      | 2007-01-14 | 6320         | 20003     | Before the Storm         
2.0.6      | 2007-01-23 | 6337         | 20003     | Before the Storm         
2.0.7      | 2007-02-13 | 6383         | 20003     | Before the Storm         
2.0.8      | 2007-02-16 | 6403         | 20003     | Before the Storm         
2.0.10     | 2007-03-06 | 6448         | 20003     | Before the Storm         
2.0.12     | 2007-04-03 | 6546         | 20003     | Before the Storm         
2.1.0      | 2007-05-22 | 6692         | 20100     | The Black Temple         
2.1.0      | 2007-05-30 | 6729         | 20100     | The Black Temple         
2.1.1      | 2007-06-05 | 6739         | 20100     | The Black Temple         
2.1.2      | 2007-06-19 | 6803         | 20100     | The Black Temple         
2.1.3      | 2007-07-10 | 6898         | 20100     | The Black Temple         
2.2.0      | 2007-09-25 | 7272         | 20200     | Voice Chat!              
2.2.2      | 2007-10-02 | 7318         | 20200     | Voice Chat!              
2.2.3      | 2007-10-09 | 7359         | 20200     | Voice Chat!              
2.3.0      | 2007-11-13 | 7561         | 20300     | The Gods of Zul’Aman     
2.3.2      | 2008-01-08 | 7741         | 20300     | The Gods of Zul’Aman     
2.3.3      | 2008-01-22 | 7799         | 20300     | The Gods of Zul’Aman     
2.4.0      | 2008-03-25 | 8089         | 20400     | Fury of the Sunwell      
2.4.1      | 2008-04-01 | 8125         | 20400     | Fury of the Sunwell      
2.4.2      | 2008-05-13 | 8209         | 20400     | Fury of the Sunwell      
2.4.3      | 2008-07-15 | 8478         | 20400     | Fury of the Sunwell      
3.0.2      | 2008-10-14 | 9056         | 30000     | Echoes of Doom           
3.0.3      | 2008-11-04 | 9183         | 30000     | Echoes of Doom           
3.0.5      | 2008-12-10 | 9294         | 30000     | Echoes of Doom           
3.0.8      | 2009-01-21 | 9464         | 30000     | Echoes of Doom           
3.0.8a     | 2009-01-28 | 9506         | 30000     | Echoes of Doom           
3.0.9      | 2009-02-10 | 9551         | 30000     | Echoes of Doom           
3.1.0      | 2009-04-14 | 9767         | 30100     | Secrets of Ulduar        
3.1.1      | 2009-04-21 | 9806         | 30100     | Secrets of Ulduar        
3.1.1a     | 2009-04-28 | 9835         | 30100     | Secrets of Ulduar        
3.1.2      | 2009-05-19 | 9901         | 30100     | Secrets of Ulduar        
3.1.3      | 2009-06-02 | 9947         | 30100     | Secrets of Ulduar        
3.2.0      | 2009-08-04 | 10192        | 30200     | Call of the Crusade      
3.2.0a     | 2009-08-19 | 10314        | 30200     | Call of the Crusade      
3.2.2      | 2009-09-22 | 10482        | 30200     | Call of the Crusade      
3.2.2a     | 2009-09-25 | 10505        | 30200     | Call of the Crusade      
3.3.0      | 2009-12-08 | 10958        | 30300     | Fall of the Lich King    
3.3.0a     | 2009-12-14 | 11159        | 30300     | Fall of the Lich King    
3.3.2      | 2010-02-02 | 11403        | 30300     | Fall of the Lich King    
3.3.3      | 2010-03-23 | 11685        | 30300     | Fall of the Lich King    
3.3.3a     | 2010-03-26 | 11723        | 30300     | Fall of the Lich King    
3.3.5      | 2010-06-22 | 12213        | 30300     | Fall of the Lich King    
3.3.5a     | 2010-06-29 | 12340        | 30300     | Fall of the Lich King    
4.0.1      | 2010-10-12 | 13164        | 40000     | System Patch             
4.0.3      | 2010-11-16 | 13202        | 40000     | System Patch             
4.0.3a     | 2010-11-23 | 13329        | 40000     | System Patch             
4.0.6      | 2011-02-08 | 13596        | 40000     | System Patch             
4.0.6a     | 2011-02-11 | 13623        | 40000     | System Patch             
4.1.0      | 2011-04-26 | 13914        | 40100     | Rise of the Zandalari    
4.1.0a     | 2011-05-05 | 14007        | 40100     | Rise of the Zandalari    
4.2.0      | 2011-06-28 | 14333        | 40200     | Rage of the Firelands    
4.2.0a     | 2011-08-08 | 14480        | 40200     | Rage of the Firelands    
4.2.2      | 2011-08-30 | 14545        | 40200     | Rage of the Firelands    
4.3.0      | 2011-11-29 | 15005        | 40300     | Hour of Twilight         
4.3.0a     | 2011-12-02 | 15050        | 40300     | Hour of Twilight         
4.3.2      | 2012-01-31 | 15211        | 40300     | Hour of Twilight         
4.3.3      | 2012-02-28 | 15354        | 40300     | Hour of Twilight         
4.3.4      | 2012-04-17 | 15595        | 40300     | Hour of Twilight         
5.0.4      | 2012-08-28 | 16016        | 50001     | System Patch             
5.0.5      | 2012-09-13 | 16057        | 50001     | System Patch             
5.0.5b     | 2012-10-10 | 16135        | 50001     | System Patch             
5.1.0      | 2012-11-27 | 16309        | 50100     | Landfall                 
5.1.0A     | 2012-12-10 | 16357        | 50100     | Landfall                 
5.2.0      | 2013-03-05 | 16650        | 50200     | The Thunder King         
5.2.0a     | 2013-03-08 | 16669        | 50200     | The Thunder King         
5.2.0b     | 2013-03-11 | 16683        | 50200     | The Thunder King         
5.2.0c     | 2013-03-12 | 16685        | 50200     | The Thunder King         
5.2.0d     | 2013-03-14 | 16701        | 50200     | The Thunder King         
5.2.0e     | 2013-03-14 | 16709        | 50200     | The Thunder King         
5.2.0f     | 2013-03-18 | 16716        | 50200     | The Thunder King         
5.2.0g     | 2013-03-20 | 16733        | 50200     | The Thunder King         
5.2.0h     | 2013-03-25 | 16760        | 50200     | The Thunder King         
5.2.0i     | 2013-03-25 | 16769        | 50200     | The Thunder King         
5.2.0j     | 2013-04-09 | 16826        | 50200     | The Thunder King         
5.3.0      | 2013-05-21 | 16977        | 50300     | Escalation               
5.3.0h1    | 2013-05-22 | 16983        | 50300     | Escalation               
5.3.0h2    | 2013-05-23 | 16992        | 50300     | Escalation               
5.3.0h3    | 2013-06-11 | 17055        | 50300     | Escalation               
5.3.0h4    | 2013-06-26 | 17116        | 50300     | Escalation               
5.3.0a     | 2013-06-29 | 17128        | 50300     | Escalation               
5.4.0      | 2013-09-10 | 17359        | 50400     | Siege of Orgrimmar       
5.4.0h1    | 2013-09-13 | 17317        | 50400     | Siege of Orgrimmar       
5.4.0h2    | 2013-09-24 | 17399        | 50400     | Siege of Orgrimmar       
5.4.1      | 2013-10-26 | 17538        | 50400     | Siege of Orgrimmar       
5.4.2      | 2013-12-10 | 17658        | 50400     | Siege of Orgrimmar       
5.4.2h1    | 2013-12-18 | 17688        | 50400     | Siege of Orgrimmar       
5.4.7      | 2014-02-18 | 18019        | 50400     | Siege of Orgrimmar       
5.4.8      | 2014-05-20 | 18414        | 50400     | Siege of Orgrimmar       
6.0.1      | 2014-06-27 | 18482        | 60000     | The Iron Tide            
6.0.2      | 2014-10-14 | 19027        | 60000     | The Iron Tide            
6.0.2h1    | 2014-10-14 | 19034        | 60000     | The Iron Tide            
6.0.3      | 2014-10-28 | 19085        | 60000     | The Iron Tide            
6.0.3h1    | 2014-10-28 | 19102        | 60000     | The Iron Tide            
6.0.3h2    | 2014-10-28 | 19103        | 60000     | The Iron Tide            
6.0.3h3    | 2014-11-04 | 19116        | 60000     | The Iron Tide            
6.0.3h4    | 2014-12-03 | 19234        | 60000     | The Iron Tide            
6.0.3h5    | 2014-12-19 | 19342        | 60000     | The Iron Tide            
6.1.0      | 2015-02-24 | 19678        | 60100     | The Adventure Continues  
6.1.0h1    | 2015-02-27 | 19702        | 60100     | The Adventure Continues  
6.1.2      | 2015-03-24 | 19802        | 60100     | The Adventure Continues  
6.1.2h1    | 2015-04-01 | 19831        | 60100     | The Adventure Continues  
6.1.2h2    | 2015-04-06 | 19865        | 60100     | The Adventure Continues  
6.2.0      | 2015-06-22 | 20173        | 60200     | Fury of Hellfire         
6.2.0h1    | 2015-06-25 | 20182        | 60200     | Fury of Hellfire         
6.2.2      | 2015-09-01 | 20444        | 60200     | Fury of Hellfire
6.2.2a     | 2015-09-15 | 20574        | 60200     | Fury of Hellfire
6.2.3      | 2015-12-01 | 20779        | 60200     | Fury of Hellfire
6.2.3a     | 2016-01-07 | 20886        | 60200     | Fury of Hellfire
6.2.4      | 2016-03-22 | 21345        | 60200     | Fury of Hellfire
6.2.4a     | 2016-03-23 | 21742        | 60200     | Fury of Hellfire
7.0.3      | 2016-06-19 | 22248        | 70000     | Legion Pre-expansion     
7.0.3h10   | 2016-08-26 | 22522        | 70000     | Legion                   
7.1.0      | 2016-10-25 | 22900        | 70100     | Return to Karazhan       
7.1.5      | 2017-01-10 | 23360        | 70100     | Nighthold                
7.2.5      | 2017-06-13 | 24330        | 70200     | Deaths of Chromie        
7.3.0      | 2017-08-29 | 24920        | 70300     | Shadows of Argus         
7.3.2      | 2017-11-21 | 25549        | 70300     | Shadows of Argus         
7.3.5      | 2018-02-07 | 25996        | 70300     | Shadows of Argus         
8.0.1      | 2018-07-21 | 27026        | 80000     | Battle for Azeroth
8.1.0      | 2018-12-11 | 28724        | 80100     | Tides of Vengeance
8.1.0a     | 2019-01-22 | 29139        | 80100     | Tides of Vengeance
8.1.5      | 2019-03-12 | 29683        | 80100     | Tides of Vengeance
8.2.0      | 2019-06-25 | 30918        | 80200     | Rise of Azshara
8.2.5      | 2019-09-24 | 31921        | 80200     | Rise of Azshara
8.3.0      | 2020-01-14 | 33062        | 80300     | Visions of N'Zoth
8.3.7      | 2020-07-21 | 35249        | 80307     | Visions of N'Zoth
9.0.1      | 2020-10-13 | 36216        | 90001     | Shadowlands
9.0.2      | 2020-11-17 | 37474        | 90002     | Shadowlands
9.0.5      | 2021-03-09 | 37862        | 90005     | Shadowlands
9.1.0      | 2021-06-29 | 39185        | 90100     | Chains of Domination
9.1.5      | 2021-11-02 | 40871        | 90105     | Chains of Domination
9.2.0      | 2022-02-22 | 42423        | 90200     | Eternity's End
9.2.5      | 2022-05-31 | 43519        | 90205     | Eternity's End
9.2.7      | 2022-08-16 | 44981        | 90207     | Eternity's End
10.0.0     | 2022-10-25 | 46293        | 100000    | Dragonflight
10.0.2     | 2022-11-15 | 46658        | 100002    | Dragonflight
10.0.5     | 2023-01-24 | 47799        | 100005    | Dragonflight
10.0.7     | 2023-03-21 | 48520        | 100007    | Dragonflight
10.1.0     | 2023-05-02 | 49255        | 100100    | Embers of Neltharion
10.1.5     | 2023-07-11 | 50401        | 100105    | Fractures in Time
10.1.7     | 2023-09-05 | 50587        | 100107    | Fury Incarnate
10.2.0     | 2023-11-07 | 52068        | 100200    | Guardians of the Dream
10.2.5     | 2024-01-16 | 52902        | 100205    | Seeds of Renewal
10.2.6     | 2024-03-19 | 53840        | 100206    | Plunderstorm
10.2.7     | 2024-05-07 |              | 100207    | Dark Heart
11.0.0     | 2024-07-23 | 54605        | 110000    | The War Within
11.0.2     | 2024-08-13 | 55522        | 110002    | The War Within
11.0.5     | 2024-10-22 | 57171        | 110005    | The War Within
11.0.7     | 2024-12-17 | 58123        | 110007    | The War Within
11.1.0     | 2025-02-25 | 59347        | 110100    | Undermine
11.1.5     | 2025-04-22 | 60067        | 110105    | Undermine
11.1.7     | 2025-06-17 | 61069        | 110105    | Undermine
11.2.0     | 2025-08-05 | 62438        | 110200    | Ghosts of K'aresh
11.2.5     | 2025-10-07 | 63660        | 110205    | The War Within
11.2.7     | 2025-12-02 | 64632        | 110207    | The War Within
12.0.0     | 2026-01-20 | 65459        | 120000    | Midnight
12.0.1     | 2026-02-10 | 65867        | 120001    | Midnight
12.0.5     | 2026-04-21 | 67088        | 120005    | Midnight
12.0.7     | 2026-06-16 | 68182        | 120007    | Midnight
12.1.0     | 2026-08-11 | 69214        | 120100    | Midnight
12.1.5     | 2026-11-03 | 70783        | 120105    | Midnight
1.60.1     | 2026-09-16 | 69893        | 16001     | World of Warcraft: Forever
1.60.1     | 2026-09-24 | 70009        | 16001     | World of Warcraft: Forever
1.60.1     | 2026-10-26 | 70532        | 16001     | World of Warcraft: Forever

