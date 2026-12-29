# Welcome

**Repository:** [pedromagnobr/prisme](https://github.com/pedromagnobr/prisme)

A phrase between images from your vault, with an icon in the center and a look adapted to Obsidian. Transparent background, theme fonts and icon outlines in the accent color. Optional arrows lead to the previous and next note of the folder, in alphabetical or date order. No dividers or hover hints.

[pedromagnobr](https://pedromx.com) · Obsidian 1.7.2 or later · Desktop and mobile.

## Installation

This component is part of the **Prisme** plugin. Install and enable only Prisme to use all the blocks. See the [Prisme README](README.md).

## Insert

The command and the ribbon button **Insert welcome** insert:

````markdown
```welcome
profile: none
icon: sun
text: **Welcome**
short-text: none
inset: 0
scale: 175%-150%
calendar: today
arrows: hierarchy
right-png: none
left-png: none
```
````

The block renders in reading view, in Live Preview with the cursor outside it and in the results of Native search that preserve this block. If it is [locked](README.md#lock), unlock it before editing the settings.

## Fields

| Field | Purpose | Empty or missing |
| --- | --- | --- |
| `profile` | Name of the model, reference to another block or `none` | Local configuration |
| `text` | Formatted text and links below the icon; `none` hides it | No phrase |
| `short-text` | Shorter text, used on mobile or when the main one does not fit | No short text |
| `left-png` | PNG image from the vault or `none` | No image on the left |
| `icon` | One of the [names below](#icons), the name of any Obsidian icon or `none` | `sun` |
| `right-png` | PNG image from the vault or `none` | No image on the right |
| `inset` | `0` to `3`, or a pair such as `0-3`: moves the images closer to the icon | `0` |
| `scale` | `100%`, `125%`, `150%`, `175%` or `200%`, or a pair such as `175%-150%`: size of the icon and the images | `175%-150%` |
| `arrows` | `hierarchy`, the name of a date property, such as `created` or `modified`, or `none`: [order of the arrows](#arrows) to the previous and next note | `hierarchy` |
| `calendar` | `today`, the name of a date property of the note, such as `created` or `modified`, or `none`: [date shown](#calendar) above the icon | No date |

Fields cannot be repeated. `inset`, `scale` and `arrows` do not accept an empty value: to use the default, remove the line. To include a colon, just write it as usual after `text:`.

## Icons

The outer frame of the block and the native edit block button are hidden in all elements, including when you hover over or focus the block. The dividers of the clock and the outlines of the search fields and filters are preserved.

If `icon` is empty or missing, the sun appears. `editing` uses the pencil, `reading` uses the native reading view icon and `favorite` uses the star. The **Insert welcome** button uses the sun icon.

Use `icon: none` to hide the icon without reserving its height. `left-png: none` and `right-png: none` hide the respective images. These values are also inherited from the profile.

The name of any icon that your Obsidian has is accepted, such as `heart`, `rocket` or `book-open`. The names are at [lucide.dev/icons](https://lucide.dev/icons). A very recent icon may not exist in Obsidian yet; in that case, the invalid icon message appears.

```text
icon: heart
```

Prisme also has its own names, which take precedence when they match an Obsidian name. The names of the Native search buttons that have an icon are accepted:

```text
home, favorite, daily-note, tags, internal-link, external-link, attachments, quick-switcher, sidebar, settings, file-explorer, search, bookmarks, prisme, create, back, forward, previous, next, global-url, n1 to n6, u1 to u6, b1 to b6
```

Also available are `reading`, `editing`, `note`, `url`, `vault`, `clock`, `clear`, `coffee`, `tea`, `sun`, `moon` and `h1` to `h6`. `h1` to `h6` use Obsidian's heading icons, `note` and `n1` to `n6` use the sheet of paper, `url` and `u1` to `u6` use the globe, `b1` to `b6` use the icon of [button](README.md#your-buttons) 1 to 6 of the Prisme element, or a cursor when the button does not exist, `daily-note` uses the calendar and `clock` uses the clock. The names `date` and `time` are not accepted as icons in Welcome. The icons are decorative: they do not perform the actions of Native search. Coffee, tea, sun and moon use their own outline drawings; the others use the icons of the app. All of them follow the accent color of the theme. The name `prisme` uses Obsidian's native `pyramid` icon, with the same size, outline and accent color as the other icons.

```text
icon: prisme
```

## Formatted phrase

`text: none`, an empty field or a missing field show no text and reserve no line for the phrase. A phrase that does not fit the available width is cut with an ellipsis; set `short-text` to show a shorter text instead. With an icon and a phrase, the phrase appears below. Without a phrase, icon or images, the element is hidden and takes up no height.

The phrase accepts **bold**, *italics*, ~~strikethrough~~, internal and external links and links to attachments:

```text
text: **Welcome** to *my vault*
text: Back to [[Summary|the start]]
text: Open [Obsidian](https://obsidian.md)
text: See [[Attachments/manual.pdf|the manual]]
```

Each line is an alternative. When the field shows text instead of a search, the text sits closer to the icon and the element is shorter. A line of the block that starts with `#` is ignored, like a comment. The links are clickable and follow Obsidian's native behavior. The phrase does not expand notes or attachments: `![[...]]` and `![...](...)` are converted into links without the `!`. Any other formatting is shown as text: color, HTML, highlight, code, math, headings, lists, quotes, tables, tags, comments and footnotes. There are no hints when you hover over the element or the links.

## Short text

`short-text` is a shorter version of `text`. On mobile, it is always used when it is set. On desktop, it is used when the main text does not fit. If it is empty, missing or `none`, the main text is kept. The short text must be shorter than the text.

```text
text: **Welcome** to my vault
short-text: **Welcome**
```

## Mini search

The `text` field also accepts an embedded search, which must be alone in the field:

```text
text: !((Summary))
text: !((.here|Search in this note))
text: !((Summary##internal-link))
```

`.here` refers to the note itself. After `##`, enter a filter or shortcut from Native search to show the corresponding button next to the field. When the inset is high or space is short, the mini search becomes a link to the note. See [Embed the search of another note](README-native-search.md#embed-the-search-of-another-note).

## Arrows

With a phrase set, the arrows **Previous note** and **Next note** appear, opening the previous and the next note. The `arrows` field sets the order:

- `hierarchy`: alphabetical order of the folder. At the end or the start of the folder, they continue to the next or previous folder at the same level, skipping those without notes. The folders in the vault root are not connected to each other.
- `created`, `modified` or the name of any other date or date and time property: order of that date, only with the notes of the same folder. The left arrow leads to the older one and the right arrow to the newer one. At the end of the folder, they stop. Notes without the property, or with a value that is not a date, are left out.
- `none`: the arrows do not appear, and their space is free for the phrase or the search.

The date order is set when you open the note and kept while you follow the arrows, even if you edit the notes along the way. If the open note does not have the property or a date in it, the element shows **Property not found. Select hierarchy, none or a date or date and time property.** The old values `true` and `false` are no longer accepted and show the same message: replace them with `hierarchy` and `none`. With a profile, the field comes from the model, but the property read is the one of the note where the element is. The Previous note and Next note commands and buttons always follow the hierarchy.

When you click the arrows, the next note opens at the same scroll height where you were. A shorter note goes as far as it can. The arrows use the accent color and, when clicked, appear inside a circle. An arrow without a destination points to a bar and is disabled. The arrows disappear when they do not fit next to the content.

## Calendar

The `calendar` field sets the date that appears above the icon:

- `today`: the current day, which changes by itself at midnight. The note does not need any property.
- `created`, `modified` or the name of any other date property: the day in that property of the note where the element is.
- `none`: nothing appears.

The date appears like this:

```text
Dec 23 · Wednesday
```

The text appears in bold. The dot that separates the date from the weekday stays in the center, aligned with the icon. The size follows `scale`, including the second value of the pair. The distance between the date and the icon is the same as between the icon and the mini search. The property can be of the date or date and time type, and only the day appears. Without the property, or with a value that is not a date, nothing appears. With a profile, the `calendar` field comes from the model, but the property read is always that of the note where the element is.

To have new notes come with `created` or `modified`, see [Properties in new notes](README.md#properties-in-new-notes).

## Images

The images keep their colors and proportions, including square, wide or tall PNGs, without cropping. With `scale: 100%`, the icon and square images are 32 pixels; the other scales enlarge both in the same proportion. Wide images have their height reduced to balance their visual area with that of a square image, preserving the proportion. When there is no room for the images, they are hidden and the icon remains.

The two side areas keep the same width and the same positions. The adjustment happens only inside these areas: each image is centered, preserving the symmetry between a 5:1 image and a 1:1 image, without moving the icon, the phrase or the sides.

The inset moves the equal side areas, preserving this symmetry.

`inset: 0` keeps the original position of the images, next to the sides. `1`, `2` and `3` move the images progressively closer to the center, without moving the icon or the phrase. The largest inset keeps a distance from the icon. If the field is missing, `0` is used. The inset is also inherited from the profile.

`inset` and `scale` accept a pair of values. The first applies to the main text. The second is used on mobile and when the short text is shown, for example:

```text
inset: 0-3
scale: 175%-150%
```

The second inset must be equal to or greater than the first, and the second scale must be equal to or less than the first.

You can use the name without the extension, the path of the file or an internal link:

```text
left-png: image1
left-png: Attachments/logo.png
left-png: [[Attachments/logo.png]]
right-png: ![[Attachments/another image.png]]
```

Each line above is an alternative. Use a single field per side. Names without an extension must identify one PNG in the vault; if there are files with the same name, enter the complete path. External links do not load images. Missing or invalid files are hidden, without a warning text or a broken image.

## Profiles

`profile: [[Note]]` is invalid and shows a notice. To inherit another block, enter the complete reference: `profile: [[Note]].profile.main` or `profile: [[Note]].line.13`. Local model names, `profile: none` and an empty field remain valid.

A name identifies the block itself as a model:

````markdown
```welcome
profile: main
text: Welcome to my vault
left-png: [[Attachments/logo.png]]
icon: coffee
right-png: [[Attachments/symbol.png]]
```
````

To use this model in another note:

```text
profile: [[Summary]].profile.main
```

You can also indicate the opening line of the block, counting from 1 and including properties and empty lines:

```text
profile: [[Summary]].line.13
```

A valid reference inherits the whole configuration of the model, including the images, which are resolved from the note of the model. Inconsistent, missing or cyclic references silently use the local values. Names are case-sensitive and use `_` instead of spaces. `profile: none`, empty or missing keeps the local values. The plugin follows changes in the models and attachments.

## Example

Download [Example Welcome.md](Example%20Welcome.md) from the repository and place the note in your vault. It does not come with the plugin installation. Replace the image names with your own PNGs.
