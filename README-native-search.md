# Native search

**Repository:** [pedromagnobr/prisme](https://github.com/pedromagnobr/prisme)

Search and edit in this note with Obsidian's native experience.

**Author:** [pedromagnobr](https://pedromx.com) · **Obsidian:** 1.7.2 or later, desktop and mobile.

## Installation

This component is part of the **Prisme** plugin. Install and enable only Prisme to use all the blocks. See the [Prisme README](README.md).

## Insert

The binoculars in the ribbon and the command **Insert native search** insert:

````markdown
```native-search
profile: none
elements: prisme, home, favorite, daily-note, h2, h3, h4, h5, tags, internal-link, external-link, attachments, settings, sidebar, previous, next, file-explorer, search, bookmarks, quick-switcher
text: Search this note
short-text: none
inverted: false
focus: false
home: https://pedromx.com/home-page
favorite: https://pedromx.com/obsidian
```
````

The box works in reading view and in Live Preview, with the cursor outside the block. In source mode, the block itself appears.

## Fields

| Field | Purpose | If empty or missing |
| --- | --- | --- |
| `focus` | Automatic focus when opening the note: `true` or `false` | Missing: `false` |
| `text` | Hint shown in the empty box | `Search this note` |
| `short-text` | Shorter hint, used on mobile or when `text` does not fit | No short text |
| `inverted` | `true` shows the results above the box | Missing: `false` |
| `elements` | Available buttons and their order | [Default list](#default-buttons) |
| `home` | Internal or external destination of Home | On click: Home not set |
| `favorite` | Note, link, protocol or command chosen by you | https://pedromx.com/prisme |
| `n1` to `n6` | Notes of the buttons `n1` to `n6`, internal links only | Required if the button is in `elements` |
| `u1` to `u6` | Addresses of the buttons `u1` to `u6`, external links only | Required if the button is in `elements` |
| `profile` | Name of the model or reference to another block | Uses the local values |

`text` and `short-text` accept **bold** and *italics*, as in `**Search** this *note*`. No other formatting has any effect: color, highlight, links and HTML are shown as text. To show a literal asterisk or underscore, use `\*` or `\_`.

The insert command fills in Home and Favorite as in the example above. If it is not set, Favorite opens https://pedromx.com/prisme. Home requires a destination. Daily note is a native action and uses no field in the block.

Without any settings, the box behaves like this block:

````markdown
```native-search
elements: prisme, home, favorite, daily-note, h2, h3, h4, h5, tags, internal-link, external-link, attachments, settings, sidebar, previous, next, file-explorer, search, bookmarks, quick-switcher
text: Search this note
short-text:
inverted: false
focus: false
home:
favorite:
profile:
```
````

Examples of destinations:

```text
home: [[Home]]
favorite: [[Folder/My Note#Section]]
n1: [[Projects]]
u1: https://pedromx.com
```

Each field must appear only once. Field names are not case-sensitive.

## Focus when opening the note

Use `focus: true` to open the note ready to type in the box, both in Live Preview and in reading view. Only the first box with focus turned on, in the order of the note, receives the focus. A missing field is the same as `false`.

This field is part of the configuration inherited from the profile and acts when the note is opened. Links to specific headings, blocks or positions keep the requested destination. With `focus: false`, the plugin does not place the focus in the box and Prisme's default positioning applies. Any interaction ends the automatic attempt, to preserve your choice of where to click or type.

Switching between reading and editing, changing tabs or windows and opening menus or side panels keeps the position, without applying the focus again.

## Embed the search of another note

Use `!((Summary))` to show a compact search linked to the content of Summary. Without `#profile`, the embed shows only the box, without the row of buttons, and does not inherit any search from the note. The note does not need to contain a search box. Without a custom name, the field shows **Search**.

```markdown
!((Summary))
!((Summary|Custom text))
```

The second form shows exactly **Custom text**, without a prefix. The custom name changes only the text shown; the content searched is still that of the cited note.

To add a single button to the compact box, enter the element after `##`:

```markdown
!((Summary##internal-link))
!((Summary##daily-note|Custom text))
```

The filters and shortcuts of `elements` are valid, except `home`, `favorite`, `n1` to `n6` and `u1` to `u6`. `b1` to `b6` are also valid, as in `!((Summary##b1))`.

Use `.here` instead of the name to refer to the note where the expression is written, as in `!((.here))`, `!((.here#main))` and `((.here#main|Custom text))`. `((.here))` creates a link with the name of the note itself.

To embed the configuration of an existing profile, enter it after `#`:

```markdown
!((Summary#main))
!((Summary#main|Custom text))
```

In this case, it uses the first box with the profile `main`, in the order of the file. The profile is case-sensitive. If it does not exist, the embed shows the native block **Prisme: Invalid search profile.**, without choosing another profile.

The form without the exclamation mark opens the note and focuses an existing search. It requires a valid profile. The profile is validated when the reference is rendered, and changes in the source note update the validation. A missing or nonexistent profile shows the native block **Prisme: Invalid search profile.**, without an active link.

```markdown
((Summary#main))
((Summary#main|Custom text))
```

`((Summary))` and `((Summary|Custom text))` show, in place of the reference, a native code block with **Prisme: Invalid search profile.** The message ends with a period and also replaces any custom name. There is no link or notice on click, and no search or heading is created in the note. This requirement holds even if the note has only one search or a single profile.

Without a custom name, `((Summary#main))` shows **Search in Summary**, using the name of the note without the folder, and `!((Summary#main))` shows the `text` field of the profile. With `|text`, both show exactly **text**, without a prefix.

The link with the binoculars shows the preview of the destination note, following the same rules as Obsidian's internal links: in text being edited, hover while holding `Ctrl` (`Cmd` on Mac); in embeds, in Welcome, in search results and in reading view, just hover. The core plugin **Page preview** must be enabled.

When you type `((` or `!((`, the native menu suggests notes. After `#`, it suggests only the profiles of the `native-search` boxes in that note, identified as **Profile**. In `!((`, after `##`, it suggests the elements, identified as **Filter** or **Shortcut**. Headings and content do not appear in this list. The suggestions keep a custom name already written after the cursor. After `|`, the list stays open using Obsidian's native rendering of **Display text**. It shows the name typed, lets you confirm it with Enter and offers aliases of the note when available. Tab confirms and selects the text for editing. The chosen note and profile are kept.

Use the complete path when there are notes with the same name, such as `!((Folder/My note))`. Valid links and embeds are classified as **Internal links** in the filter. The profile after `#` is part of the destination and is not classified as a tag. Examples inside code blocks are not embedded.

In Live Preview, when you move the cursor forward or back to the start, the inside or the end of a reference, the original syntax reappears for editing. Entering an embedded search with the keyboard does not move the focus to the field. Clicking the field still lets you search as usual.

The quick access reference keeps an inline representation while it validates the profile. The native error box is created only if the validation fails, which avoids reserving the height of a block for a valid link and leaving an extra line below it on Android. This behavior is the same on desktop and does not remove lines from the content of the note.

Both forms render in reading view, Live Preview and search results. The suggestions also work in the native editor of the results. The embed keeps the filters and the editing of the results in the source note. The expand button leads to the excerpt in that note. The copier preferences follow the mode of the note where the box is shown.

Access through a link with a valid profile works even with `focus: false` and keeps the destination over automatic positioning. Ctrl+Click or the middle button open it in another tab. No search or heading is created in the note during this navigation.

The default Favorite opens https://pedromx.com/prisme in the browser, without depending on a local README.

## Elements

There are no subdivisions or groups. List in `elements` each button you want, in the desired order.

Use `elements: none` to show only the search box, without the row of filters or navigation buttons. `none` must also be used on its own. The X inside the field remains available to clear the text.

The row of filters shows no scroll bar. On mobile, drag it horizontally when needed. On a PC with a mouse, when you hover over the menu, discreet arrows and a fade at the edges indicate the filters outside the visible area. With up to eight visible buttons, each click advances one button; with more, the arrow goes to the end or the start. When all the filters fit, the arrows do not appear. They can also be used with the keyboard.

Clicking the empty space outside the field does not start typing.

### Default buttons

The block inserted by Prisme already comes with these buttons, which also appear when the `elements` field is empty or missing:

```text
prisme, home, favorite, daily-note, h2, h3, h4, h5, tags, internal-link, external-link, attachments, settings, sidebar, previous, next, file-explorer, search, bookmarks, quick-switcher
```

`previous` and `next` open the previous and the next note of the folder, or of the neighboring folder at the same level when the current one ends, at the same scroll height where you were. The folders in the vault root are not connected to each other.

These other buttons can be added to the list:

- `h1` and `h6` filter the headings of those levels.
- `create` creates a new note and opens it, like the `obsidian://new` link. The note uses Obsidian's default name and folder.
- `back` and `forward` use Obsidian's own back and forward.
- `global-url` opens the same link as the **Prisme: Open global URL** command. The destination is set only in the [Prisme element](README.md#global-url-home-and-favorite-fields).
- `n1` to `n6` and `u1` to `u6` require the field with the same name.
- `b1` to `b6` press [your buttons](README.md#your-buttons) 1 to 6, with the name and icon set in the Prisme element of the Prisme note. While the button does not exist, the search shows a notice in place of the box.

```text
elements: previous, next, global-url, h1, n1, u1, tags
n1: [[Projects]]
u1: https://pedromx.com
```

To change the order or choose only some buttons, list each one individually:

```text
elements: favorite, home, tags, h2, internal-link
elements: h1, h2, h3, h4, h5, h6, tags, internal-link, external-link, attachments
```

Each line is an alternative. Use only one `elements:` line per box. Repeated or unknown elements show a notice so you can correct the block.

The X to clear filters appears automatically when a filter is selected. It does not need to be listed.

## Profiles

`profile: [[Note]]` is invalid and shows a notice. To inherit another block, enter the complete reference: `profile: [[Note]].profile.main` or `profile: [[Note]].line.13`. Local model names, `profile: none` and an empty field remain valid.

The behavior follows the Transparent Clock. A name identifies a block as a model:

````markdown
```native-search
text: Search in this note
elements: prisme, home, favorite, daily-note, h2, h3, h4, h5, tags, internal-link, external-link, attachments, settings, sidebar, previous, next, file-explorer, search, bookmarks, quick-switcher
home: [[Home]]
favorite: [[My Note]]
profile: main
```
````

The name on its own identifies the configuration of this block; it does not look for other profiles in the vault.

To use the model from the note Summary:

````markdown
```native-search
text: Local search
elements: tags, internal-link
home:
favorite:
profile: [[Summary]].profile.main
```
````

You can also point to the line where the block starts:

```text
profile: [[Summary]].line.13
```

The count starts at 1 and refers to the opening line of the block, including the YAML and empty lines of the note. Use the line of the `native-search` block, not a line inside its configuration.

- Profile names are case-sensitive. Use `_` instead of spaces.
- `profile: none`, an empty field or a missing field use only the local configuration.
- A valid reference uses the complete configuration of the model, without mixing it with the local values.
- Chained references are accepted. Cycles, nonexistent references and inconsistent models make the box silently use what is written in the block itself.
- When you change, rename, create or remove a note used as a model, the profiles are evaluated again. The typed search is kept.
- Internal links copied from the model are resolved from the note where the model was defined.
- The profile shares the configuration; the search is still limited to the note that contains each box.
- No sync message or hover hint is shown.

## Search and results

The search goes through the headings and the content of the sections of the note itself. It ignores differences in case and accents. All the words typed must occur in the same result.

Clicking the binoculars reverses the order of the results; clicking again returns to the original order. To show the results above the box, use `inverted: true`.

The headings and the content are rendered by native Markdown. For example, `# *Important*` appears as a heading in italics.

The Transparent Clock blocks also appear in the results. The Prisme copiers appear in the headings of the results and copy the original section of the note, with the same key combinations described in the [Prisme README](README.md#copiers). If Copy Section is enabled, its own buttons and options apply.

In `[[...]]` and `![[...]]` links, a destination without an extension or with the `.md` extension belongs to Internal links when the note exists. Nonexistent destinations are treated as text by the filter; their dimmed look stays the same. Any other extension belongs to Attachments. The presence of `!` does not change this classification. Aliases and references to headings do not affect it.

The **Internal links** filter also shows the addresses of Obsidian itself, such as `[New note](obsidian://new)`, and the search links `((...))` and `!((...))`. The **External links** filter shows websites, with `http` or `https`, and the addresses of other apps, such as `mailto:`, `tel:` and `spotify:`. A passage with both kinds appears in both filters. An app address written without `[text](address)` or `<address>` does not become a link in Obsidian and counts as text. Broken links stay out: a link to a note that does not exist, and a search link without a valid note or profile.

The h1–h6 filters keep the complete preview of the section, including subsections up to the next named heading of the same or a higher level. Searching for the heading itself can also show the complete section. Empty headings, such as a bare `#`, and the content directly under them are left out of the search and the preview. They do not block the named subsections that follow.

The link, tag and attachment filters show the corresponding excerpts of each section, without limiting their number or the height of the preview. When the link, tag or attachment is in the heading, as in `## Shopping #home`, the filter shows the section like the filter for that heading level: the complete preview, including subsections. A result never shows only the heading of a section that has content. In a text search, if the direct content of the section has up to ten lines and 800 characters, the preview shows that complete content. Larger sections show the excerpts that prove the match. Lists, tables, date searches and type filters keep the specific selection. Results in the heading come first, followed by those that have the words on the same line and then by those that find them on different lines. Links and Markdown formatting remain complete; the expand button gives access to the original section.

More specific searches consider the start of the words: `relat` finds `relation`, and `data` does not find `metadata`. The words can appear in any order, on different lines or paragraphs of the direct content of the same section. The heading of the section itself takes part in the search. Content from different subsections, different rows of a table and different items of a list is not combined. The numbers of list items do not count as searchable content. A complete number, such as `2`, does not match `20` or `12`. Dates must appear without interruption: when you type `2026-12-02`, the preview does not include the other days of that month. Typing part of a date still works.

Each excerpt is shown only once. Complete previews do not repeat their subsections as separate results. Repeated items in the same section are grouped; occurrences in different sections and links with different destinations remain available.

Links to notes not yet created use the theme's unresolved link style. Notes that exist but are empty, or contain only properties and comments, receive the same lighter look. When you create or fill in the note, the style is updated. This check is cached to avoid unnecessary reads.

When there are several results, long previews have a limited height; a single result appears larger. Even when limited, the preview shows at least three lines of content, not counting subheadings, up to 75% of the window height. Use the up and down arrows, next to the edit and expand controls, to move through the content. Previews of link, tag and attachment filters, and those of short sections, appear whole, without this scrolling. A section with the link, tag or attachment in its heading follows the height of the h1–h6 filters. The up arrow is dimmed at the start of the content, and the down arrow disappears when there is nothing more below.

Expanded embeds, such as `![[Note]]` and `![[Note#Heading]]`, keep the frame, identification, controls and access to the source provided by Obsidian. Hover hints are hidden throughout the search and its results. The controls of the box itself also have no hover hints.

The expand button selects the heading and the content under it in the original body of the same note, outside the search. The same tab switches to editing when needed, without opening another note or tab.

## Edit in the results

The pencil opens Obsidian's native editor inside the result. You can change the heading, the text and the formatting without leaving the search. When you edit a compact preview, the editor shows the complete original section, including its subsections, so the text left out of the preview is preserved.

- **✓** or **Ctrl+Enter** (Cmd+Enter on macOS) applies the edit to the source note.
- **X** discards the draft of the edit. The note stays as it was.
- Changing the search or choosing another filter finishes the edit before updating the results.

While a section is being edited, the other results of the same box show a crossed-out pencil, because only one edit stays open at a time. While you type in the editor, the results remain stable. Changes are applied when you finish, not on every key. Links, suggestions and editing features available in the embedded editor follow Obsidian and its settings.

An expanded embed has its own pencil, which edits the cited note. In `![[Note#Heading]]`, it edits only the cited section and its subsections; in `![[Note#^block]]`, only the block; in `![[Note]]`, the whole cited note. The button to open the source is next to the pencil. When the result contains only one existing Markdown embed, the controls of the outer section are omitted to avoid two pencils for the same context. Results with their own text and an embed keep the controls of each content.

If the source is changed in another tab while you edit, the plugin checks the excerpt before saving. Changes outside it are preserved when the same region can be found safely. A conflict inside the excerpt keeps the draft and does not overwrite the other edit.

If the edit is interrupted, the draft is stored on this device. Click the pencil of the same result to resume it. While there is a pending draft, the other results of the same note do not open for editing.

The embedded editor uses an internal Obsidian interface, with availability detection. If a version of the app does not offer this editor, the search keeps working and an attempt to edit reports that it is unavailable.

The results appear in groups of 40, with **Show more** when needed. YAML properties and the blocks of the box itself are excluded from the search.

## Filters and navigation

- Only one filter can be active. Clicking another switches the selection; clicking the active one clears it.
- Selecting a filter shows the results even without typed text.
- `h1` to `h6` select the heading level; tags, links and attachments select the type of content.
- The type filters show the corresponding excerpt or subheading, without repeating the whole section above it. When the link, tag or attachment is in the heading itself, the content of the section also appears.
- Without text or an active filter, the results area is hidden.
- The X inside the box clears the search. The X in the row clears the filter. Escape clears the search.
- The navigation buttons keep the search and the filter.
- Bookmarks opens the native Bookmarks tab, which must be enabled in Obsidian.

## Appearance and focus

The outer frame of the block and the native edit block button are hidden in all elements, including when you hover over or focus the block. The dividers of the clock and the outlines of the search fields and filters are preserved.

Transparent background, with the font and colors inherited from the theme and CSS of Obsidian. The text of the box uses 115% of the size of the note text; the mini search keeps the normal size. The binoculars and the other icons keep the normal color. Only the outline receives the accent color when you focus the box or select a filter.

The buttons are on the left and on the same line, aligned with the edge of the box. The row of filters has no scroll bar: on mobile, drag it; on a PC, use the arrows that appear on hover when needed. The result count keeps its own indentation.

There are no hover hints. The accessible names of the controls are kept for screen readers.

When navigation directs the focus to the block itself, it is moved to the text field. Without `focus: true`, opening the note or hovering does not capture the focus. Chosen buttons and links remain the targets of the navigation.

## Examples

Download [Example Native Search.md](Example%20Native%20Search.md) from the repository and place the note in your vault to try the filters and define the profile called `main`. [Example Native Search Profile.md](Example%20Native%20Search%20Profile.md) shows a box that uses this model. The example notes do not come with the plugin installation.

The search is local, does not change the note and collects no data. External destinations are opened only when their buttons are used. The code in `main.js` requires no compilation and is readable, except for the copier engine, which is included in a compact version.

See [LICENSE](LICENSE) and [NOTICE](NOTICE) for the licenses of Prisme and of each component.

## Native shortcuts

**Sidebar** (`sidebar`) toggles the left sidebar. **File explorer** (`file-explorer`) uses the plain folder icon.

Daily note opens or creates the daily note in the current vault, using Obsidian's native feature. Quick switcher opens the native note switcher. Both are buttons without a field of their own in the block. **Prisme** (`prisme`) does the same as the [Prisme button](README.md#action-field): it opens the Prisme note or, when it is locked, follows the `action` field.

`file-explorer`, `search`, `bookmarks` and `settings` open Obsidian's native features. They are only actions and use no extra fields in the block. `tags` is the name of the Tags element.

The binoculars in the ribbon show the hint **Insert native search**. The controls of the box remain without hover hints.

## Favorite

The `favorite` field sets the destination of the star button. It accepts `[[My note]]`, Markdown links, external addresses, app protocols and native commands such as `command: switcher:open`. Plain text is treated as the name of a note.

The insert command fills in `https://pedromx.com/obsidian`. With the field empty or missing, the button opens https://pedromx.com/prisme. There is no `note` field or `note` element: use `daily-note`, `favorite` or the buttons `n1` to `n6`.
