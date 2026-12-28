# Prisme

**Search, navigation and shortcuts inside your Obsidian notes.**

Turn a daily note, an index or a dashboard into the starting point of your vault. With Prisme, you can find a section, edit the result right there and move on to the next note without losing your place.

## What you can do

- **Search inside the note.** Find excerpts and filter the results by headings, tags, links and attachments. Open or edit the excerpt right in the result, and embed searches of other notes.
- **Create an entrance to your vault.** Build a Welcome with text, an icon, images and navigation arrows. Use a shorter text when space is tight.
- **Reach your favorite destinations.** Gather your home page, notes and URLs in buttons and shortcuts. Mark a note with the `prisme` checkbox to make it the destination of the **Prisme: Action** command.
- **Copy sections precisely.** Copy the content, only the heading, the complete section or the section with its subsections. You can also paste the copy as plain text.
- **Know when each note was created and changed.** Give new notes a tag, the creation date and other properties, and let Prisme update the date and time of the last change.
- **Choose where to start writing.** Set the line where the cursor should be when you open a note, such as the start, the end or a specific section.
- **Add a clock to the note.** Show the time and date with a transparent clock and a configurable format and time zone.

The elements live in the Markdown of the note itself and can be reused through profiles. Use Prisme on desktop and mobile, in reading view or Live Preview.

## Installation

Prisme requires Obsidian 1.7.2 or later.

### From Obsidian

1. Open **Settings → Community plugins** and turn on community plugins if needed.
2. Select **Browse** and search for **Prisme**, by Pedro Azevedo.
3. Select **Install**, then **Enable**.

You can also start from the [Prisme page in the Obsidian community](https://community.obsidian.md/plugins/prisme).

### Manually

1. Download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/pedromagnobr/prisme/releases/latest).
2. Place the three files in the `.obsidian/plugins/prisme` folder of your vault.
3. Restart Obsidian and enable **Prisme** in **Settings → Community plugins**.

## Usage

1. Open a note in editing mode and place the cursor on an empty line.
2. Open the command palette with `Ctrl+P` (`Cmd+P` on macOS) and choose an element:
   - **Prisme: Insert native search**
   - **Prisme: Insert welcome**
   - **Prisme: Insert transparent clock**
3. Move the cursor out of the inserted block, or switch to reading view, to see the element.
4. To customize it, edit the fields of the block, such as the text, the icon, the links or the time zone. To avoid accidental changes later, use the button to [lock](#lock).

You can insert the same elements with the ribbon buttons. For example, this block creates a search in the note itself:

````markdown
```native-search
text: Search this note
elements: home, h1, h2, tags, internal-link
home: [[My home page]]
```
````

Other useful commands:

- **Prisme: Action** opens the note marked with the `prisme` checkbox property, or the destination of the [`action`](#action-field) field. Without a marked note, it creates and opens the [Prisme note](#prisme-note).
- **Prisme: Toggle copiers** cycles through the three options of the [copiers](#copiers): showing, always visible or hiding.
- **Prisme: Toggle positioning** switches where the cursor goes when you open a note.
- **Prisme: Lock/Unlock** [locks](#lock) or unlocks. All three commands save the choice in the [Prisme note](#prisme-note) and show a short notice with the new option.
- **Prisme: Open global URL** (`Alt+F2`) opens the link in the [`global-url`](#global-url-home-and-favorite-fields) field of the Prisme element of the marked note. Without that field, it opens the first link of the note. Without a marked note, or without links in it, it opens [pedromx.com](https://pedromx.com).
- **Prisme: Previous note** (`Alt+Page Up`) and **Prisme: Next note** (`Alt+Page Down`) open the previous and the next note of the same folder. At the last note, Next note continues to the first note of the next folder at the same level. At the first note, Previous note continues to the last note of the previous folder. Folders at the same level are those inside the same folder, in alphabetical order, and folders without notes are skipped. The folders in the vault root are not connected to each other. The note reopens as in Obsidian's own back and forward: where you were in it, or at the top if it has not been opened in that tab yet. When you click the button, the arrow appears inside a circle, in the same color. When there are no more notes, it points to a bar, is dimmed and the click does nothing.
- **Prisme: Open home** (`Alt+Home`) and **Open favorite** (`Alt+End`) use the [`home` and `favorite`](#global-url-home-and-favorite-fields) fields of the marked note.
- **Prisme: Open first note** to sixth and **Open first URL** to sixth use the fields `n1` to `n6` and `u1` to `u6` of the Native searches of the marked note.

### Prisme note

Without a marked note, the ribbon button shows the plugin version. When you use the button or the **Prisme: Action** command, the note `Prisme` is created in the vault root, with the `prisme` checkbox already checked, the other [Prisme properties](#property-icons) and the Prisme element:

````markdown
---
tags: configure
created: 2026-12-25
modified: 2026-12-25T11:36
copy: 0
position: 0
prisme: true
---
```prisme
profile: none
inset: 0
scale: 175%-150%
calendar: none
properties: tags, created, modified, copy, position
tags: draft
copy: 1
position: 0
corrective-paste: true
modify-bars: true
lock: false
menu: true
home: https://pedromx.com/home-page
favorite: https://pedromx.com/obsidian
global-url: https://pedromx.com
action: configure
```
````

`created` and `modified` receive the day and time of creation. With these defaults, every new note receives the tag `draft` and the other four properties. To add nothing, use `properties: none`.

With a marked note, the button shows only **Prisme**, in the accent color.

All of Prisme's configuration lives in this note: there is no settings page and no `data.json`. Whatever you edit in it takes effect immediately. Without a marked note, the defaults apply.

The copier, positioning and lock buttons save to it. If it does not exist, the first click creates it. If it does not have the field, the click adds it as the last line of the element in use. For positioning, that click saves `0`, the start of the note, and takes you to the line of the field, so you can change the value if you want. If the marked note does not have the Prisme element, nothing changes and a notice explains why.

If there is already a `Prisme` note in the root without the box checked:

- **With the Prisme element:** it is opened at the element, with a notice asking you to check the box. No other note is created.
- **Without the element:** it is an ordinary note and is not changed. Prisme creates `Prisme-1` or, if that name is also taken, the next one, up to `Prisme-9` and finally `Prisme-0`. If all the names are taken, a notice asks you to mark a note.

#### More than one marked note

Only one note is in use: the one closest to the vault root. At the same depth, it is the first one in the order of the file explorer. While more than one is marked, the Prisme button turns red, and the Prisme element of the notes that are not in use shows the name of the one that is. When you unmark or delete the extra ones, everything returns to normal immediately.

### Prisme element

The Prisme element holds the destinations of the shortcuts and shows the Prisme icon and version, with a button on each side. Both buttons can be hidden with `menu: false`:

- **On the left**, it turns the note on or off: it checks or unchecks the `prisme` checkbox of the note where the element is, creating the property if it does not exist. The button follows the property, even when it is changed in another way.
- **On the right**, it opens the code of the element for editing, with the cursor in the fields. In reading view, the note switches to editing mode. This element is never locked: you can also move the cursor to the block or use source mode.

It accepts only these fields, all optional. Any other field shows a notice:

- `profile`: copies the configuration of [another Prisme element](#prisme-element-profile). The default is `none`.
- `inset`: `0` to `3`, or a pair such as `0-3`. Moves the buttons closer to the icon. On desktop, `0` and `1` give the same position. The default is `0`.
- `scale`: `100%`, `125%`, `150%`, `175%` or `200%`, or a pair such as `175%-150%`. Sets the size of the icon. The default is `175%-150%`.
- `calendar`: the date shown above the icon, as in [Welcome](README-welcome.md#calendar). Use `today` for the current day or the name of a date property of the note, such as `created` or `modified`. With `none`, empty or without the field, nothing appears.
- `properties`: the list of what every new note receives: `tags`, `created`, `modified`, `copy` and `position`, separated by commas, or `none`. Without the field, nothing is added. See [Properties in new notes](#properties-in-new-notes).
- `tags`: the tag, without spaces, used in new notes when `tags` is in `properties`, such as `project` or `project/idea`. With `none`, empty or without the field, no tag is added.
- `copy`: `0` hides the copiers, `1` shows them on hover and `2` keeps them always visible. `10` and `20` are the same as `1` and `2`, but make [new notes](#properties-in-new-notes) receive the property as a number. The default is `1`. See [Copiers](#copiers).
- `position`: the number of the position where notes open. The default is `0`. See [Positioning](#positioning).
- `corrective-paste`: `true` or `false`. With `false`, it turns off [corrective paste](#corrective-paste). The default is `true`.
- `modify-bars`: `true` or `false`. With `false`, on desktop, the top bar and the ribbon go back to how they were. The default is `true`. See [Desktop bars](#desktop-bars).
- `lock`: `true` or `false`. With `true`, it prevents accidental changes in the editor. The default is `false`. See [Lock](#lock).
- `menu`: `true` or `false`. With `false`, the buttons to turn the note on or off and to edit the element disappear. The default is `true`.
- `home`, `favorite` and `global-url`: the [destinations of the shortcuts](#global-url-home-and-favorite-fields).
- `action`: what the Prisme button and the **Prisme: Action** command do. The default is `configure`. See [`action` field](#action-field).

`inset`, `scale` and `calendar` work as in [Welcome](README-welcome.md).

If the note has more than one Prisme element, each field uses the first element that has it.

#### Prisme element profile

`profile` works as in the other elements. Give a name to the element that serves as the model, in any note, even one that is not marked. For example, in the note `Summary`:

````markdown
```prisme
profile: main
copy: 2
position: 10
properties: created, modified
```
````

In the marked note, point to it:

````markdown
```prisme
profile: [[Summary]].profile.main
copy: 1
position: 0
```
````

A valid profile copies the whole configuration of the model, and the copier, positioning and lock buttons start saving to the model. If the reference does not exist or is invalid, the element's own fields apply. You can also use the line where the model starts, such as `[[Summary]].line.13`, as long as it has a `profile`. `[[Summary]]` alone is invalid and shows a notice. Names are case-sensitive and use `_` instead of spaces.

### Properties in new notes

The `properties` field of the Prisme element of the marked note lists what each note created in Obsidian receives, in the order of the list:

| Property | Value in the new note |
| --- | --- |
| `tags` | The tag in the `tags` field of the element, if the note has no tag yet. With `none` or empty, not even the property is added |
| `created` | The [day of creation](#created) |
| `modified` | The day and time of creation, [updated on every edit](#modified) |
| `copy` | According to the `copy` field of the element, in the table below |
| `position` | The value of the `position` field of the element, except `999`, which is not valid in notes |

| `copy` in the element | `copy` property in the new note |
| --- | --- |
| `1` | Unchecked checkbox |
| `2` | Checked checkbox |
| `10` | Number `1` |
| `20` | Number `2` |
| `0` | Number `0` |

- Each property is added only if the note does not have it yet. Those already filled in, such as the ones from a template, are kept. Empty ones are filled in. If the note is created with a tag, in the properties or in the text, the tag of the element is not added.
- The values are those at the time of creation. After that, you can change or remove the properties: changing the element does not alter notes that already exist. Only `modified` keeps being updated.
- Notes that already existed, that arrive through sync or that are copied into the vault from outside Obsidian are not changed.
- Notes created in the template folder of Obsidian or Templater are not changed either.

The tag cannot have spaces or be made only of numbers.

#### Created

With `created` in `properties`, each note created in Obsidian receives the `created` property with the day of creation, such as `2026-12-23`.

- A daily note created for another day, such as yesterday or tomorrow, receives the date of its own day. It is recognized by the folder and format set in the core plugin Daily notes, which must be enabled.
- The old name of this property is `date`, which still works. Notes that already have `date` keep it and do not receive `created`. In `properties`, `date` is the same as `created`.

To show the date in the note, use `calendar: created` in the Prisme element or in [Welcome](README-welcome.md#calendar).

#### Modified

The `modified` property holds the day and time of the last change to the note, such as `2026-12-25T11:36`, in the time of the device and without the seconds. Prisme updates it the moment you edit, at most once per minute. When you paste properties into a note that has none, the `modified` that came with the text stays as it is until the next edit.

- It applies to every note that has the property, including those where you added it by hand, empty or with a date. It does not depend on the Prisme note. To stop updating a note, remove its property.
- Notes without the property are never changed, and opening a note without changing anything does not alter it either.
- Changes that arrive through sync or are made outside Obsidian do not count. Neither do the links that Obsidian fixes in closed notes when you rename another note.
- A value that is not a date, such as text, is kept. Notes in the template folder are not updated.
- While the cursor is in a property of the note, the update waits until you leave it. In the properties, in table cells and in source mode with the cursor in the properties, it takes a few seconds. If you close Obsidian before that, the time of that edit may not be saved.
- On the phone, the update waits for the keyboard to finish the word you are typing.

### `global-url`, `home` and `favorite` fields

The three fields are optional and set what **Prisme: Open global URL**, **Open home** and **Open favorite** open:

| Element | `global-url` | `home` and `favorite` |
| --- | --- | --- |
| Prisme | Yes | Yes |
| [Native search](README-native-search.md) | No | Yes, also for the buttons of the search itself |
| [Welcome](README-welcome.md) and [Transparent clock](README-transparent-clock.md) | No | No |

The shortcuts use the Prisme element of the marked note. If it is missing `home` or `favorite`, they use the field of the first Native search in the same note that has it. The buttons of a search always use its own fields.

With `none` or empty, the field is ignored. The `global-url` field only accepts an external link with a protocol, such as `https://`.

### `action` field

Sets what happens when you click the Prisme button in the ribbon, use the **Prisme: Action** command or open the `obsidian://prisme` link, when there is a marked note:

| `action` | What it does |
| --- | --- |
| `configure`, empty or without the field | Opens the Prisme note |
| `none` | Nothing |
| Internal link, such as `[[My note]]` | Opens the note |
| External link, such as `https://pedromx.com` | Opens the address |

The old name of the field, `run`, is still accepted. If both are in the element, `action` applies.

### Links to the shortcuts

You can also trigger the shortcuts from outside Obsidian, such as from a website, another app or the home screen of your phone:

| Link | What it does |
| --- | --- |
| `obsidian://prisme` or `obsidian://prisme?action` | **Prisme: Action** |
| `obsidian://prisme?global-url` | **Prisme: Open global URL** |
| `obsidian://prisme?home` | Opens the home page |
| `obsidian://prisme?favorite` | Opens the favorite |
| `obsidian://prisme?note1` to `obsidian://prisme?note6` | Opens the note in the fields `n1` to `n6` |
| `obsidian://prisme?url1` to `obsidian://prisme?url6` | Opens the URL in the fields `u1` to `u6` |

To choose the vault, add `vault` with its name: `obsidian://prisme?vault=My%20vault` or `obsidian://prisme?vault=My%20vault&note1`. Replace the spaces in the name with `%20`. Prisme must be enabled in that vault. The old link `?run` still works.

### Desktop bars

On desktop, Prisme arranges the two bars on the left:

- **Top bar**, in the row of tabs of the left sidebar: Prisme, Today's note, Previous note, Next note, Bookmarks and Search.
- **Ribbon**, the vertical bar: Home, Favorite, Open global URL, Insert native search, Insert welcome, Insert transparent clock, copiers, positioning, lock and File explorer. The other Obsidian and plugin buttons come after them.

This order is applied once, also for people who already used Prisme. After that, your own order applies: drag the buttons and tabs wherever you want within each bar. The order is kept in Obsidian, on each device, outside the Prisme note and without a `data.json`.

The file explorer opens from its ribbon button, even with the sidebar collapsed, and its tab leaves the top bar. If you hide that button or the whole ribbon, the tab comes back. Prisme, Previous note, Next note and the daily note are hidden in the ribbon, because they are in the top bar. To show them in both, right-click an empty space in the ribbon.

With the left sidebar collapsed, Obsidian hides the top bar too. Hotkeys and commands still work.

To go back to the previous bars, set `modify-bars: false` in the Prisme element of the [Prisme note](#prisme-note). Your previous button order returns, and the order of the new bars is kept for when you turn it on again. Nothing changes on phones and tablets.

### Ribbon buttons

This section applies to phones, tablets and desktop with `modify-bars: false`.

The first time, the Prisme buttons are placed at the top of the ribbon, in this order: Prisme, Home, Favorite, Open global URL, Insert welcome, Insert transparent clock, Insert native search, copiers, positioning, lock, Previous note and Next note. After that, your own order applies. Updating the plugin does not move the buttons.

Three of these buttons are optional and hidden by default: Home, Favorite and Open global URL. They use the marked note, like the corresponding commands. The Open global URL button shows the name of the link when the `global-url` field has one: with `global-url: [Obsidian](https://obsidian.md)`, it is called **Obsidian**. With only the address, or without the field, it remains **Open global URL**. To show them:

- On desktop, right-click an empty space in the ribbon and check the buttons you want.
- On mobile, open the Obsidian settings, go to **Interface** and edit the items of the ribbon menu.

Your choice to show or hide these three buttons is also kept when you update the plugin. The order and visibility of the buttons are stored on each device.

### Navigation bar and gesture on mobile

Starting with Obsidian 1.16 for mobile, with the native interface turned on, the navigation bar accepts commands. The first time Prisme opens on each device, it sets:

- **Navigation bar:** Prisme, Daily note, Previous note, Next note, Bookmarks and Search in all files. Buttons that do not fit the width of the screen go into the **•••** menu.
- **Pull down:** **Prisme: Open home**. In earlier versions of Obsidian, only this default is applied.

If you have already chosen the buttons or the action, your choice is kept. To change it, open the Obsidian settings and go to **Interface**.

In this bar, Previous note and Next note are hidden when there is no note to go to, and return when there is one. Elsewhere, they remain visible and dimmed.

### Copiers

The copier button in the ribbon cycles through three options and saves the choice in the `copy` field of the [Prisme note](#prisme-note):

| Button | `copy` | What it does |
| --- | --- | --- |
| Showing copiers | `1` or `10` | They appear when you hover over the heading |
| Copiers always visible | `2` or `20` | They are always visible in the headings |
| Hiding copiers | `0` | They do not appear |

With `10` in the field, the button goes to `20` and then to `0`. From `0`, it always returns to `1`.

For an exception in one note, use the `copy` property in it, with one of these types:

- **Checkbox:** unchecked, the copiers appear on hover; checked, they are always visible.
- **Number:** `0` hides, `1` shows on hover and `2` keeps them always visible. This is the type that lets you hide the copiers in a single note.

Without the property, or with another value, the note follows the Prisme element. The property works even without a Prisme note. An embedded excerpt follows the note it comes from.

Each heading has a copy button:

| Action | What is copied |
| --- | --- |
| Click | Content of the section, without the heading or the subsections |
| `Ctrl` + click | Only the heading |
| `Ctrl+Alt` + click | Heading and content, without the subsections |
| `Ctrl+Shift` + click | Heading, content and subsections |

Paste with `Ctrl+Shift+V` to insert it as plain text. If the Copy Section plugin is enabled, the Prisme copiers are hidden.

### Property icons

The Prisme properties have their own icons, and valid values appear in the accent color, including a `created` written as text, such as `2026-12-24`:

| Property | Icon |
| --- | --- |
| `created` and the old `date` | Calendar |
| `modified` | Square with a pencil |
| `copy`, checkbox | Pages with `−` when unchecked and with `✓` when checked |
| `copy`, number | Pages with `×` for `0`, `−` for `1` and `✓` for `2` |
| `position` | Changes with the value: up arrow for the start, down arrow for the end (with a bar for `9`, without a bar for `8` and only the tip for `7`), `H1` to `H6` for headings and a prohibition sign for `99`, empty or invalid |
| `prisme` | Pyramid |

### Corrective paste

When you paste text with several lines from the keyboard clipboard on a phone, Obsidian can remove line breaks elsewhere in the note, next to properties, elements, tables and horizontal rules. It is a bug in Obsidian itself, which happens even without plugins.

Prisme corrects this paste by default, even without the field or without a marked note. To use Obsidian's own paste, set `corrective-paste: false` in the Prisme element of the [Prisme note](#prisme-note). The option has no button and no property. The old name of the field, `paste`, is still accepted. If both are in the element, `corrective-paste` applies.

It does not act inside tables. If the keyboard is still underlining the word you are typing, add a space before you paste.

### Lock

The padlock button in the ribbon locks or unlocks. Locking prevents accidental changes to Welcome, the Transparent clock and Native search. The button saves the choice in the `lock` field of the [Prisme note](#prisme-note):

| Button | `lock` | What it does |
| --- | --- | --- |
| Unlocked, with the open padlock | `false` | Everything can be edited. It is the default, also without the field or without a marked note |
| Locked, with the closed padlock | `true` | Prevents editing and deleting in the editor |

The button also follows what you change directly in the note. The **Prisme: Lock/Unlock** command does the same and accepts a hotkey. When locked:

- The cursor passes over the element without opening the code.
- Deleting, cutting, pasting over, moving lines and replacing do not change the element. If the selection has text and elements, only the text changes.
- In source mode, you can see and copy the code, but not edit it.
- An element you are typing or have just pasted stays free until the cursor leaves it.

When a change is prevented, a notice explains how to unlock: click the **Locked** button or use `lock: false`. The Prisme element is the only one that is always free.

The old name of the field, `protect-elements`, is still accepted. If both are in the element, `lock` applies. The button replaces the old name with the new one when it saves.

Locking only covers what you do in the editor. It does not prevent deleting the note, undoing a recent insertion, or changes made by sync, by other plugins or outside Obsidian. It also does not reach elements inside callouts or searches embedded with `!((...))`. With corrective paste off, multi-line text pasted from the phone keyboard next to an element may be refused.

### Positioning

The positioning button switches where the cursor goes when you open a note and saves the choice in the `position` field of the [Prisme note](#prisme-note): start (`0`), end (`9`), first heading 1 (`1`), last heading 1 (`10`) or off (`999`). In the note, you can use any value from the table. The button shows the name and icon of each one. If the value is not one of these five options, the click returns to the start of the note (`0`) and continues in the normal order.

In two cases, the click takes you to the line of the `position` field in the Prisme note, so you can adjust the value:

- **Set up positioning** appears without the Prisme note, without the field or when it is empty. The click also creates what is missing, with `position: 0`.
- **Invalid position** appears when the value is not in the table. The click does not change the value.

In both, notes open at the start, which is the default, except those with the `position` property.

For an exception in one note, use the numeric property `position` in it, with the same values, which takes precedence over the Prisme note:

| Value | Position |
| --- | --- |
| `0` | Start of the note, after the properties and the Prisme elements |
| `1` to `6` | First heading 1 to 6 |
| `7` | Very end: in reading view, it scrolls past the footnotes; in editing mode, the cursor goes to the last character |
| `8` | The very last line, even if it is a footnote |
| `9` | End of the note: the last line before the final footnotes |
| `10`, `20`, `30`, `40`, `50` and `60` | Last heading 1 to 6 |
| `100`, `200`, `300`, `400`, `500` and `600` | End of the section of the first heading 1 to 6 |
| `1000`, `2000`, `3000`, `4000`, `5000` and `6000` | End of the section of the last heading 1 to 6 |
| `99` | Off, meant for the property of a note. In the Prisme element, a note with the property still uses its own position |
| `999` | Off in the whole vault, ignoring the property of the notes. Only valid in the Prisme element |

The button and the property show the same icon. The button also shows the name, where `N` is the heading level:

| Value | Name on the button | Icon |
| --- | --- | --- |
| `0` | Position at start of note | Up arrow with a bar |
| `9` | Position at end of note | Down arrow with a bar |
| `8` | Position at last line | Down arrow without a bar |
| `7` | Position at very end | Tip of a down arrow |
| `1` to `6` | Position at first heading N | `H1` to `H6` |
| `10` to `60` | Position at last heading N | `H1` to `H6` |
| `100` to `600` | Position at end of first heading N | `H1` to `H6` |
| `1000` to `6000` | Position at end of last heading N | `H1` to `H6` |
| `99` and `999` | Positioning off | Prohibition sign |
| Another value | Invalid position | Prohibition sign |
| Without the field or without a value | Set up positioning | Numbers `0` and `1`, only on the button |

With a decimal, the icon is the same as for the whole number and the name shows the line: **Position at line 4 of note** (`0.4`), **Position at line 2 from the end** (`9.2`) and **Position at line 3 of first heading 2** (`2.3`).

For `0`, `9` and the headings (`1` to `6` and `10` to `60`), a decimal from `.1` to `.9` chooses the line: `0.4` is the fourth line of the note, `9.1` is the same line as `9`, `9.2` is the one above and `1.3` is the third line of the section of the first heading 1, counting the heading. The cursor is not placed inside the Prisme elements. Links to a heading or block and the `focus` field of Native search take precedence. Previous note, Next note and the arrows of the elements do not use positioning.

## Elements

- [Native search](README-native-search.md)
- [Welcome](README-welcome.md)
- [Transparent clock](README-transparent-clock.md)
