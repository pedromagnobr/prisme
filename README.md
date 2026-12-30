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
- **Prisme: Create new note** creates a note with Obsidian's default name and folder and opens it, like the `obsidian://new` link. It has no hotkey at first: choose one in the Obsidian settings, under **Hotkeys**.
- **Prisme: Previous note** (`Alt+Page Up`) and **Prisme: Next note** (`Alt+Page Down`) open the previous and the next note of the same folder. At the last note, Next note continues to the first note of the next folder at the same level. At the first note, Previous note continues to the last note of the previous folder. Folders at the same level are those inside the same folder, in alphabetical order, and folders without notes are skipped. The folders in the vault root are not connected to each other. The note reopens as in Obsidian's own back and forward: where you were in it, or at the top if it has not been opened in that tab yet. When you click the button, the arrow appears inside a circle, in the same color. When there are no more notes, it points to a bar, is dimmed and the click does nothing; in the [top bar on desktop](#desktop-bars) and in the navigation bar on phones, it disappears.
- **Prisme: Open home** (`Alt+Home`) and **Open favorite** (`Alt+End`) use the [`home` and `favorite`](#global-url-home-and-favorite-fields) fields of the marked note.
- **Prisme: Press button 1** to 9 and 0 do what is in the `action` field of each of [your buttons](#your-buttons). Only the commands of the buttons you created exist, without a hotkey: choose one in the Obsidian settings, under **Hotkeys**.
- **Prisme: Open first note** to sixth and **Open first URL** to sixth use the fields `n1` to `n6` and `u1` to `u6` of the Native searches of the marked note.

### Prisme note

Without a marked note, the ribbon button is called **Set up Prisme**; with one, **Prisme**. When you use the button or the **Prisme: Action** command, the note `Prisme` is created in the vault root, with the `prisme` checkbox already checked, the other [Prisme properties](#property-icons) and the Prisme element:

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
lock: false
inset: 0
scale: 175%-150%
calendar: none
menu: true
properties: tags, created, modified, copy, position
tags: draft
copy: 1
position: 0
corrective-paste: true
indicators: true
modified-appearance: true
modified-interface: true
home: [[Index]]
favorite: https://pedromx.com/en-US/obsidian
global-url: [Open browser](https://pedromx.com/home-page)
action: https://community.obsidian.md/plugins/prisme
```
````

`created` and `modified` receive the day and time of creation. With these defaults, every new note receives the tag `draft` and the other four properties. To add nothing, use `properties: none`.

With a marked note, the button shows only **Prisme**, in the accent color. With `modified-interface` on, the button keeps the normal color, and, on desktop, the accent color appears on the [Prisme icon in the status bar](#prisme-in-the-status-bar).

All of Prisme's configuration lives in this note: there is no settings page and no `data.json`. Whatever you edit in it takes effect immediately. Without a marked note, the defaults apply, and the indicators, the modified appearance and the modified interface are off: they only appear when the Prisme note exists.

The copier, positioning and lock buttons save to it. If it does not exist, the first click creates it. If it does not have the field, the click adds it to the element in use: `lock` as the first line, the others as the last. For copiers and positioning, that click saves the default (`copy: 1` or `position: 0`) and takes you to the line of the field, so you can change the value if you want. If the marked note does not have the Prisme element, nothing changes and a notice explains why.

If there is already a `Prisme` note in the root without the box checked:

- **With the Prisme element:** it is opened at the element, with a notice asking you to check the box. No other note is created.
- **Without the element:** it is an ordinary note and is not changed. Prisme creates `Prisme-1` or, if that name is also taken, the next one, up to `Prisme-9` and finally `Prisme-0`. If all the names are taken, a notice asks you to mark a note.

#### More than one marked note

Only one note is in use: the one closest to the vault root. At the same depth, it is the first one in the order of the file explorer. While more than one is marked, the Prisme button turns red (on desktop, with `modified-interface` on, the Prisme icon in the status bar), and the Prisme element of the notes that are not in use shows the name of the one that is. When you unmark or delete the extra ones, everything returns to normal immediately.

### Prisme element

The Prisme element holds the destinations of the shortcuts and shows the Prisme icon and version, with a button on each side. Both buttons can be hidden with `menu: false`:

- **On the left**, it turns the note on or off: it checks or unchecks the `prisme` checkbox of the note where the element is, creating the property if it does not exist. The button follows the property, even when it is changed in another way.
- **On the right**, it opens the code of the element for editing, with the cursor in the fields. In reading view, the note switches to editing mode. You can also move the cursor to the block or use source mode.

It accepts only these fields, all optional. Any other field shows a notice:

- `lock`: `true` or `false`. With `true`, it prevents accidental changes to the other elements. This one stays free. The default is `false`. See [Lock](#lock).
- `inset`: `0` to `3`, or a pair such as `0-3`. Moves the buttons closer to the icon. On desktop, `0` and `1` give the same position. The default is `0`.
- `scale`: `100%`, `125%`, `150%`, `175%` or `200%`, or a pair such as `175%-150%`. Sets the size of the icon. The default is `175%-150%`.
- `calendar`: the date shown above the icon, as in [Welcome](README-welcome.md#calendar). Use `today` for the current day or the name of a date property of the note, such as `created` or `modified`. With `none`, empty or without the field, nothing appears.
- `menu`: `true` or `false`. With `false`, the buttons to turn the note on or off and to edit the element disappear. The default is `true`.
- `properties`: the list of what every new note receives: `tags`, `created`, `modified`, `copy` and `position`, separated by commas, or `none`. Without the field, nothing is added. See [Properties in new notes](#properties-in-new-notes).
- `tags`: the tag, without spaces, used in new notes when `tags` is in `properties`, such as `project` or `project/idea`. With `none`, empty or without the field, no tag is added.
- `copy`: `0` hides the copiers, `1` shows them on hover and `2` keeps them always visible. `10` and `20` are the same as `1` and `2`, but make [new notes](#properties-in-new-notes) receive the property as a number. The default is `1`. See [Copiers](#copiers).
- `position`: the number of the position where notes open. The default is `0`. See [Positioning](#positioning).
- `corrective-paste`: `true` or `false`. With `false`, it turns off [corrective paste](#corrective-paste). The default is `true`.
- `indicators`: `true` or `false`. With `false` or without the field, the [Prisme icons next to links](#link-indicators) disappear.
- `modified-appearance`: `true` or `false`. With `false` or without the field, Obsidian goes back to its own colors and icons. See [Modified appearance](#modified-appearance).
- `modified-interface`: `true` or `false`. With `true`, Prisme arranges the [desktop bars](#desktop-bars) and the [bars on mobile](#bars-and-gesture-on-mobile). With `false` or without the field, Obsidian goes back to how it was, and only the Prisme and Lock buttons stay visible.
- `home`, `favorite` and `global-url`: the [destinations of the shortcuts](#global-url-home-and-favorite-fields).
- `action`: what the **Prisme: Action** command and, when the note is [locked](#lock), the Prisme button do. Without the field, `configure` applies. See [`action` field](#action-field).
- `name-1`, `icon-1`, `hover-1` and `action-1`: a [button of your own](#your-buttons). There can be up to ten, numbered `1` to `9` and `0`.

The note created by Prisme already has `indicators`, `modified-appearance` and `modified-interface` set to `true`. They only accept `true` or `false`: with any other value, the element says that the field is invalid, and the option stays off.

`inset`, `scale` and `calendar` work as in [Welcome](README-welcome.md).

If the note has more than one Prisme element, each field uses the first element that has it.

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

In `home`, a note name without a folder, such as `[[Index]]`, opens the note at the root of the vault. If it exists only in a folder, that one opens. If it does not exist anywhere, it is created at the root. This also applies to the Home button of Native search.

With `none` or empty, the field is ignored. The three fields accept addresses with a protocol, plain or with a name: `https://pedromx.com`, `obsidian://new`, `spotify:`, `mailto:`, `tel:` or `[Call](tel:+15555550100)`. The `global-url` field only accepts these addresses; the other two also accept notes. `javascript:` and `data:` addresses are refused.

A field can use a [shortcut link](#links-to-the-shortcuts), such as `obsidian://prisme?favorite`. If it ends up pointing to the field itself, Prisme shows a notice instead of opening it.

### `action` field

Sets what happens when you use the **Prisme: Action** command, open the `obsidian://prisme` link or click the Prisme button, when there is a marked note. The button only follows the field when the note is [locked](#lock): when it is unlocked, the button always opens the Prisme note. The command, with its hotkey, and the link follow the field in both cases. The button rule applies in the ribbon, the top bar, the navigation bar on phones and Native search.

| `action` | What it does |
| --- | --- |
| `configure`, empty or without the field | Opens the Prisme note |
| `create` | Creates a new note and opens it |
| `daily-note` | Opens the daily note, or creates it if it does not exist |
| `none` | Nothing |
| Internal link, such as `[[My note]]` | Opens the note |
| Address with a protocol, such as `https://pedromx.com`, `obsidian://new` or `spotify:` | Opens the address |

### Your buttons

You can create up to ten buttons in the Prisme element of the marked note. They are not part of the default element: add the fields whenever you want.

````markdown
```prisme
name-1: Planner
icon-1: calendar
hover-1: calendar-check
action-1: [[Planner]]
name-2: Mail
icon-2: mail
action-2: https://mail.google.com
```
````

| Field | What it sets |
| --- | --- |
| `name-1` | The name of the button, up to 30 characters. Required |
| `icon-1` | Any [Obsidian icon](https://lucide.dev/icons/), by name. Required |
| `hover-1` | The icon shown on mouse hover. Optional: without it, or with `none`, the icon does not change |
| `action-1` | What the button opens: an internal link, such as `[[Planner]]`, a website or any address with a protocol, such as `obsidian://new` or `spotify:`. Without it, the button appears and clicking it tells you the field is missing |

Replace the `1` with the number of the button, from `1` to `9` and, last, `0`.

- **On desktop**, with `modified-interface` on, the button goes into the [ribbon](#desktop-bars), between Search and File explorer, in the order `1` to `9` and `0`. It is hidden at first: to show it, right-click an empty space in the ribbon and check it. Then drag it wherever you want. Changing its name or icon, or deleting the button and creating it again with the same number, does not change its place or whether it is checked.
- **On any device**, each button has the command **Prisme: Press button 1**, with the icon you chose, and the [link](#links-to-the-shortcuts) `obsidian://prisme?button1`. On phones, add the command to the navigation bar, under **Interface**, in the Obsidian settings: there, it appears with the name you gave it. Without the native interface, on Android, you can also show the button in the [menu of the bottom bar](#android-without-the-native-interface).
- **In [Native search](README-native-search.md)**, `b1` to `b6` place buttons 1 to 6 in the search box. In [Welcome](README-welcome.md), they also work as icons.

If the name or the icon is missing, or if a value is not valid, the element shows a notice and only that button is left out.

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
| `obsidian://prisme?button1` to `obsidian://prisme?button9` and `obsidian://prisme?button0` | Presses one of [your buttons](#your-buttons) |

To choose the vault, add `vault` with its name: `obsidian://prisme?vault=My%20vault` or `obsidian://prisme?vault=My%20vault&note1`. Replace the spaces in the name with `%20`. Prisme must be enabled in that vault.

### Link indicators

Prisme shows an icon next to links, in Live Preview, in Reading view and in Welcome:

| Link | Icon |
| --- | --- |
| Internal, such as `[[My note]]` | Internal link |
| Broken internal link, when the destination note or file does not exist | Broken link |
| Obsidian's own address, `obsidian://` | Square with an arrow going in |
| Other app addresses, such as `mailto:`, `tel:` or `spotify:` | Square with an arrow going out |
| Link that opens a [Native search](README-native-search.md) profile | Magnifying glass |
| Website, with `http` or `https` | Horizontal link |

Links also show the icon in properties and in Bases. On phones and tablets, from Obsidian 1.16 on, the menu of the link button in the editor toolbar uses the same icons for **Add internal link** and **Add external link**.

The broken link icon goes back to the internal link icon as soon as the destination is created, and comes back if it is deleted or renamed without updating the link. A link to a heading or block that does not exist, in a note that exists, keeps the internal link icon.

To hide the Prisme icons, use **Turn off indicators** in the [status bar menu](#prisme-in-the-status-bar) or set `indicators: false` in the Prisme element of the [Prisme note](#prisme-note). With them hidden, Obsidian's own external link arrow comes back, on websites and on app addresses.

### Modified appearance

With `modified-appearance: true`, as in the note created by Prisme, it adjusts two details of Obsidian:

- **Accent color:** text over the accent color becomes light or dark according to it, so that it is always readable.
- **Expand icon:** the icon that opens the note of an embedded passage is vertically centered on its first line, heading or text.

To go back to the original, use **Turn off modified appearance** in the [status bar menu](#prisme-in-the-status-bar) or set `modified-appearance: false` in the Prisme element of the [Prisme note](#prisme-note).

The indicators, the modified appearance and the modified interface are independent: each one can be on or off without changing the others.

### Desktop bars

With `modified-interface: true`, as in the note created by Prisme, it arranges on desktop the two bars on the left and the right bar:

- **Top bar**, in the row of tabs of the left sidebar: Prisme, Daily note, Previous note, Next note, Bookmarks and Search, with Close to its right while the search is open. Tabs from other plugins come after them.
- **Ribbon**, the vertical bar: Home, Favorite, Open global URL, Insert welcome, Insert transparent clock, Insert native search, copiers, positioning, lock and Create new note. The other Obsidian and plugin buttons come after them.
- **Right bar**, in the row of tabs of the right sidebar: only the other tabs. The search opens there, with no magnifying glass or X.
- **Status bar**, at the bottom right: [Prisme](#prisme-in-the-status-bar), with a menu.

The ribbon order is applied once, also for people who already used Prisme. After that, your own order applies: drag the buttons wherever you want. It is kept in Obsidian, on each device, outside the Prisme note and without a `data.json`.

Some ribbon buttons are hidden at first: Prisme, Daily note, Previous note, Next note, Bookmarks, Search, [your buttons](#your-buttons), if any, and File explorer, in this order, after Create new note. To show them, right-click an empty space in the ribbon and check the ones you want. That menu follows the same order as the ribbon. Obsidian's own daily note button is also hidden and leaves that menu, because Prisme's Daily note does the same.

In the top bar, **Previous note** disappears when there is no previous note, and **Next note** when there is no next one. The other buttons take up the space, and the arrow returns when there is a note to go to. If it disappears because of your click, that happens after one second, so that the next click does not land on the button beside it. The two arrows are a single block: they always stay together, nothing goes between them, and dragging one takes the other along, even when hidden.

**Bookmarks** and **Search** light up for one second when clicked and do not stay lit while their panels are open.

With Prisme [unlocked](#lock), the top bar is yours to arrange: drag the buttons to change their order and add tabs from other panels by dragging them there. The Prisme buttons cannot leave the bar or go to another window; the tabs you added can. With Prisme locked, the bar does not change, and clicks still work. The order is kept on each device.

**Search** always opens the Obsidian search in the right sidebar, and the next click collapses that sidebar. The command, the hotkey and clicking a tag also open the search on the right. Bookmarks stay on the left. On phones, the same applies to the Search button in the navigation bar.

**Close** is the X to the right of the magnifying glass, in the top bar. It only appears while the search is in view in the right sidebar and disappears when the search closes or when you open another tab. Close clears the search text and collapses the right sidebar; a second click on Search only collapses it and keeps the text. Closing the search tab with the hotkey also only collapses the sidebar. The magnifying glass and the X are a single block: dragging one moves the other. With Prisme [unlocked](#lock), drag the other tabs of the right bar to change their order. With Prisme locked, the right bar does not change either.

**Obsidian Sync in the top right corner.** With Sync connected, its button, with the sync status, is to the left of the down arrow, and the button that opens the right sidebar is removed. The Sync icon also leaves the status bar, where Prisme is. Clicking it shows the Sync menu. It also appears in separate windows. To open the right sidebar, use Search or the Obsidian command that toggles that sidebar. Without Sync connected, the original button stays in place.

The file explorer does not appear in the top bar. To open it with a click, check **File explorer** in the ribbon, as above.

#### Prisme in the status bar

The Prisme icon is at the bottom right, in the accent color. With more than one marked note, it is red. Clicking it opens a menu that starts with **Prisme: Configured**:

| Option | What it does |
| --- | --- |
| Lock or Unlock | The same as the padlock button |
| Toggle copiers | Moves to the next [copiers](#copiers) option, like the command with the same name |
| Toggle positioning | Moves to the next [positioning](#positioning) option, like the command with the same name |
| Plugin settings | Opens the Prisme note, or creates it, right at the code of the Prisme element, with the cursor in the fields, like the element's edit button |
| Turn off or Turn on indicators | Hides or shows the [icons next to links](#link-indicators) |
| Turn off or Turn on modified appearance | Turns the [modified appearance](#modified-appearance) off or on |
| Turn off modified interface | Saves `modified-interface: false` to the Prisme note without opening it |

The last three options save the choice to the Prisme note. The lock, copiers, positioning, indicators and appearance options show a short notice with the new choice. When you turn off the interface, the icon disappears too, and a notice explains how to turn it on again.

With the left sidebar collapsed, Obsidian hides the top bar too. Hotkeys and commands still work.

To go back to the previous bars, use **Turn off modified interface** in the Prisme menu of the status bar or set `modified-interface: false` in the Prisme element of the [Prisme note](#prisme-note). The bars return to how they were, the Obsidian search returns to the left sidebar if Prisme was the one that moved it, the right sidebar button comes back, the search tab has its magnifying glass again, the Prisme icon leaves the status bar, the Sync icon returns to it, and Prisme leaves only two buttons visible in the ribbon: Prisme and Lock. The arrangement of the new ribbon is kept for when you turn it on again.

### Ribbon buttons

This section applies to phones, tablets and desktop with `modified-interface: false`.

With `modified-interface: false`, only Prisme and Lock are visible. The other Prisme buttons are hidden, available in the menu. This applies on desktop, phones and tablets.

The first time, the Prisme buttons are placed at the top of the ribbon. After that, your own order applies. Updating the plugin does not move the buttons you arranged.

- **On desktop:** Home, Favorite, Open global URL, Insert welcome, Insert transparent clock, Prisme, Insert native search, copiers, positioning, lock, Create new note, Previous note and Next note.
- **On phones and tablets**, except [Android phones](#android-without-the-native-interface): Prisme, Home, Favorite, Open global URL, Insert welcome, Insert transparent clock, Insert native search, copiers, positioning, lock, Create new note, Previous note and Next note.

On phones and tablets with `modified-interface: true`, Home, Favorite and Open global URL are hidden by default, and the others are visible, except on Android phones. These three use the marked note, like the corresponding commands. The Open global URL button shows the name of the link when the `global-url` field has one: with `global-url: [Obsidian](https://obsidian.md)`, it is called **Obsidian**. With only the address, or without the field, it remains **Open global URL**. To show or hide them:

- On desktop, right-click an empty space in the ribbon and check the buttons you want.
- On mobile, with the native interface turned off, open the Obsidian settings, go to **Interface** and edit the items of the ribbon menu.

Your choice to show or hide each button is also kept when you update the plugin, separately for the field on and off. The order and visibility of the buttons are stored on each device.

### Bars and gesture on mobile

Starting with Obsidian 1.16 for mobile, with the native interface turned on, the bars accept commands. Prisme sets:

- **Navigation bar:** Prisme, Daily note, Previous note, Next note, Bookmarks and Search in all files. Buttons that do not fit the width of the screen go into the **•••** menu. Search opens the search in the right sidebar.
- **Editor toolbar**, above the keyboard: Commands, Undo, Redo, Insert welcome, Insert transparent clock and Insert native search. The buttons you already had come next, in the same order. This also applies to tablets.
- **Pull down:** **Prisme: Open home**. This default is applied once on each device, with `modified-interface` on, and an action you have already chosen is kept. To change it, open the Obsidian settings and go to **Interface**.
- **Obsidian Sync in the header**, on Android phones only: when Sync is connected, its button, with the sync status, replaces the right sidebar button, before the three dots. The Sync button at the bottom of the right sidebar stays there, as in Obsidian. To open the right sidebar, swipe from right to left. Without Sync, the header does not change.

#### Android without the native interface

With Obsidian's native interface turned off on an Android phone and `modified-interface: true`, Prisme arranges the bars that Obsidian itself draws:

- **Bottom bar:** the same buttons as the navigation bar with the native interface: Prisme, Daily note, Previous note, Next note, Bookmarks and Search. Create new note and the menu button come next. Previous note and Next note disappear when there is nowhere to go. If you changed the navigation bar with the native interface turned on, your choice applies, with Create new note at the end.
- **Three-line menu:** the same as the [ribbon on desktop](#desktop-bars), with the same items, in the same order and with the same items checked: it starts with Home, Favorite and Open global URL. After Create new note, these are hidden by default: Prisme, Daily note, Previous note, Next note, Bookmarks, Search, [your buttons](#your-buttons) and File explorer. This is applied once; after that, your choice applies.
- **Header:** with Sync connected, its button is to the left of the three dots, in place of the reading view button, which stays inside the three dots. Without Sync, the reading view button stays.

With `modified-interface: false`, the bars go back to Obsidian's own.

In earlier versions of Obsidian, the navigation bar does not accept commands, and the first button of the editor toolbar is the Command palette.

Both bars are arranged once on each device when `modified-interface` is `true`. After that, whatever you change in them in **Interface**, in the Obsidian settings, applies. With `modified-interface: false`, the bars you had before return, without the buttons Prisme added, and pulling down goes back to the Obsidian action. When you turn it on again, the Prisme arrangement is applied again.

In the navigation bar, the Prisme button opens the Prisme note, or creates it if it does not exist. When the note is [locked](#lock), it does what the [`action`](#action-field) field says.

There, Previous note and Next note are hidden when there is no note to go to, and return when there is one. The same applies to the [top bar on desktop](#desktop-bars). Elsewhere, they remain visible and dimmed.

### Copiers

The copier button in the ribbon cycles through three options and saves the choice in the `copy` field of the [Prisme note](#prisme-note):

| Button | `copy` | What it does |
| --- | --- | --- |
| Showing copiers | `1` or `10` | They appear when you hover over the heading |
| Copiers always visible | `2` or `20` | They are always visible in the headings |
| Hiding copiers | `0` | They do not appear |
| Set up copiers | Without the note, without the field or empty | The click creates what is missing, with `copy: 1`, and takes you to the line of the field |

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
| `created` | Calendar |
| `modified` | Square with a pencil |
| `copy`, checkbox | Pages with `−` when unchecked and with `✓` when checked |
| `copy`, number | Pages with `×` for `0`, `−` for `1` and `✓` for `2` |
| `position` | Changes with the value: up arrow for the start, down arrow for the end (with a bar for `9`, without a bar for `8` and only the tip for `7`), `H1` to `H6` for headings and a prohibition sign for `99`, empty or invalid |
| `prisme` | Pyramid |

### Corrective paste

When you paste text with several lines from the keyboard clipboard on a phone, Obsidian can remove line breaks elsewhere in the note, next to properties, elements, tables and horizontal rules. It is a bug in Obsidian itself, which happens even without plugins.

Prisme corrects this paste by default, even without the field or without a marked note. To use Obsidian's own paste, set `corrective-paste: false` in the Prisme element of the [Prisme note](#prisme-note). The option has no button and no property.

It does not act inside tables. If the keyboard is still underlining the word you are typing, add a space before you paste.

### Lock

The padlock button in the ribbon locks or unlocks. Locking prevents accidental changes to Welcome, the Transparent clock and Native search. The Prisme element is not locked: you can edit it without unlocking. The button saves the choice in the `lock` field of the [Prisme note](#prisme-note):

| Button | `lock` | What it does |
| --- | --- | --- |
| Unlocked, with the open padlock | `false` | Everything can be edited. It is the default, also without the field or without a marked note |
| Locked, with the closed padlock | `true` | Prevents editing and deleting the other elements in the editor and changing the [top bar and the right bar](#desktop-bars) on desktop |

The button also follows what you change directly in the note. The **Prisme: Lock/Unlock** command does the same and accepts a hotkey. When locked:

- The code does not open in Live Preview: the element stays drawn even when the note opens on it, when you click, select or use the arrow keys, and the cursor passes over it.
- Deleting, cutting, pasting over, moving lines and replacing do not change the element. If the selection has text and elements, only the text changes.
- In source mode, you can see and copy the code, but not change it.
- An element you are typing or have just pasted stays free until the cursor leaves it.

When a change is prevented, a notice explains how to unlock: click the **Locked** button or use the **Prisme: Lock/Unlock** command, which is also in the command palette on mobile.

Locking only covers what you do in the editor. It does not prevent deleting the note, undoing a recent insertion, or changes made by sync, by other plugins or outside Obsidian. It also does not reach elements inside callouts or searches embedded with `!((...))`. With corrective paste off, multi-line text pasted from the phone keyboard next to an element may be refused.

### Positioning

The positioning button switches where the cursor goes when you open a note and saves the choice in the `position` field of the [Prisme note](#prisme-note): start (`0`), end (`9`), first heading 1 to 6 (`1` to `6`), last heading 1 to 6 (`10` to `60`) or off (`99`), in that order. In the note, you can use any value from the table. With `999`, the button shows **Positioning disabled**; with the other values, **Custom positioning**. In these cases, the click returns to the start of the note (`0`) and continues in the normal order.

In two cases, the click takes you to the line of the `position` field in the Prisme note, so you can adjust the value:

- **Set up positioning** appears without the Prisme note, without the field or when it is empty. The click also creates what is missing, with `position: 0`.
- **Custom positioning** with a value that is not in the table. The click does not change the value.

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
| `99` | Off. In the Prisme element, a note with the property still uses its own position |
| `999` | Disabled in the whole vault, ignoring the property of the notes. Only valid in the Prisme element |

The button shows the name and icon of the option, where `N` is the heading level:

| Value | Name on the button | Icon on the button |
| --- | --- | --- |
| `0` | Position at start of note | Up arrow with a bar |
| `9` | Position at end of note | Down arrow with a bar |
| `1` to `6` | Position at first heading N | `H1` to `H6` |
| `10` to `60` | Position at last heading N | `H1` to `H6` |
| `99` | Positioning off | Prohibition sign |
| `999` | Positioning disabled | Prohibition sign |
| Any other value | Custom positioning | Sliders |
| Without the field or without a value | Set up positioning | Mouse pointer |

In notes, the `position` property shows the icon of each value, as described in [Property icons](#property-icons).

For `0`, `9` and the headings (`1` to `6` and `10` to `60`), a decimal from `.1` to `.9` chooses the line: `0.4` is the fourth line of the note, `9.1` is the same line as `9`, `9.2` is the one above and `1.3` is the third line of the section of the first heading 1, counting the heading. The cursor is not placed inside the Prisme elements. Links to a heading or block and the `focus` field of Native search take precedence. Previous note, Next note and the arrows of the elements do not use positioning.

## Elements

- [Native search](README-native-search.md)
- [Welcome](README-welcome.md)
- [Transparent clock](README-transparent-clock.md)
