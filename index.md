---
layout: default
home: true
title: AscEmu Wiki
description: Documentation, guides and resources for the AscEmu project.
---

<header class="wk-home-intro">
    <h1>AscEmu Wiki</h1>
    <p>Documentation, guides and resources for the AscEmu project.</p>
</header>

<section class="wk-home-search" aria-label="Search documentation">
    <form role="search" action="#" onsubmit="return false;">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>
        <input type="search" id="wk-home-search" placeholder="Enter a page title or keywords" aria-label="Enter a page title or keywords" autocomplete="off">
    </form>
    <div class="wk-home-results" id="wk-home-results" aria-live="polite" hidden></div>
</section>

<section class="wk-home-cards" aria-label="Wiki sections">
    {% for section in site.data.navigation %}
        {% assign card_url = section.href %}
        {% if section.children and section.children.size > 0 and card_url == nil %}
            {% assign card_url = section.children.first.href %}
        {% endif %}
        {% if section.type %}
            {% assign section_pages = site.docs | where: "type", section.type | sort: "title" %}
            {% if section_pages.size > 0 %}{% assign card_url = section_pages.first.url | prepend: "/Wiki" %}{% endif %}
        {% endif %}
        <a class="wk-home-card" href="{{ site.url }}{{ card_url }}">
            <span class="wk-home-card-icon" aria-hidden="true">
                {% case section.icon %}
                {% when "book-open" %}<svg viewBox="0 0 24 24"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H20v17H5.5A2.5 2.5 0 0 0 3 22z"></path><path d="M3 5.5v14A2.5 2.5 0 0 1 5.5 17H20M8 7h8M8 11h8"></path></svg>
                {% when "database" %}<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8.5" ry="3"></ellipse><path d="M3.5 5v14c0 1.7 3.8 3 8.5 3s8.5-1.3 8.5-3V5M3.5 12c0 1.7 3.8 3 8.5 3s8.5-1.3 8.5-3"></path></svg>
                {% when "terminal" %}<svg viewBox="0 0 24 24"><rect x="2.5" y="3.5" width="19" height="17" rx="2"></rect><path d="m6 8 4 4-4 4m6 0h6"></path></svg>
                {% when "code" %}<svg viewBox="0 0 24 24"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16"></path></svg>
                {% when "server" %}<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="8" rx="2"></rect><rect x="3" y="13" width="18" height="8" rx="2"></rect><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"></path></svg>
                {% when "file-code" %}<svg viewBox="0 0 24 24"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><path d="M13 2v7h7m-11 4-2 2 2 2m6-4 2 2-2 2"></path></svg>
                {% when "history" %}<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"></path><path d="M3 3v5h5m4-1v5l3 2"></path></svg>
                {% endcase %}
            </span>
            <span class="wk-home-card-title">{{ section.title }}</span>
            <span class="wk-home-card-description">{{ section.description }}</span>
            <span class="wk-home-card-arrow" aria-hidden="true">→</span>
        </a>
    {% endfor %}
</section>

<section class="wk-home-about" aria-label="About AscEmu">
    <div>
        <h2>Educational project</h2>
        <p>AscEmu exists to learn and teach how an MMORPG server works: networking, packet structures, game logic and databases.</p>
    </div>
    <div>
        <h2>Open source · C++</h2>
        <p>Written in modern C++ with CMake, Lua scripting and MySQL. The full source is public on GitHub, licensed under AGPLv3, with new files under MIT. Read it, build it, change it and send us a pull request.</p>
    </div>
    <div>
        <h2>Freedom of use</h2>
        <p>AscEmu does not dictate how your server must run. You decide how things work, from flight paths to phasing, and switch between client versions with one config value. Build what once was or something entirely new.</p>
    </div>
</section>
