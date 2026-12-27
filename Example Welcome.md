# Welcome

Replace the paths below with PNGs from your vault. Without these files, the sides are empty and the icon stays centered.

To compare proportions, use a 5:1 image on the left and a 1:1 image on the right. Both take up areas of the same width, with each image centered. The square one follows the height of the icon; the wide one has its height adjusted to balance the composition. The positions and the symmetry are preserved, without distortion or cropping.

## Inserted by default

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

## Prisme icon

The name `prisme` uses the native `pyramid` icon, with the outline and accent color of the theme.

```welcome
profile: none
text: **Welcome**
icon: prisme
left-png: none
right-png: none
inset: 0
```

## With images

```welcome
profile: main
text: **Welcome** to *my vault*
left-png: [[Attachments/image1.png]]
icon: reading
right-png: [[Attachments/image3.png]]
```

## Short text, inset and scale as a pair

On mobile, or when the text does not fit, the short text, the second inset and the second scale are used.

```welcome
profile: none
text: **Welcome** to my vault
short-text: **Welcome**
icon: sun
inset: 0-3
scale: 175%-150%
arrows: hierarchy
```

## Date of the note

Shows above the icon the day of the `created` property of this note, such as `Dec 23 · Wednesday`. Replace it with `today`, `modified` or the name of another date property. Without the property, nothing appears.

```welcome
profile: none
text: **Welcome**
icon: sun
calendar: created
```

## Arrows by creation date

The arrows follow the `created` property of the notes in the same folder, from the oldest to the newest. Replace it with `modified` or the name of another date property. If this note does not have the property, the element shows a warning.

```welcome
profile: none
text: **Welcome**
icon: sun
arrows: created
```

## Mini search

```welcome
profile: none
text: !((.here|Search in this note))
icon: search
arrows: none
```

## Another icon

```welcome
profile: none
text: Time to organize your ideas
left-png:
icon: coffee
right-png:
```

## Only the phrase

```welcome
profile: none
text: **Welcome**
left-png: none
icon: none
right-png: none
```

## Only the icon

```welcome
profile: none
text: none
icon: coffee
left-png: none
right-png: none
inset: 0
```

An empty, missing or `none` phrase does not reserve an additional line.

If the `icon` field is empty or missing, the sun appears. Use `icon: none` to hide it. To test the position of the images, use `inset: 0`, `1`, `2` or `3` in a block with images: the larger the number, the closer to the center they are. Without this field, the inset is `0`. The icons `daily-note` and `clock` show the calendar and the clock. The names `date` and `time` are not accepted as icons in Welcome.

## Use the model from another note

The example below uses the profile called `main` from a note called Summary. If it does not exist, it uses the local phrase and icon.

```welcome
profile: [[Summary]].profile.main
text: Welcome
left-png:
icon: sun
right-png:
```

## Links in the phrase

```welcome
profile: none
text: Open [[Summary|the start]] or [Obsidian](https://obsidian.md)
left-png:
icon: favorite
right-png:
```

## Attachment as a link

```welcome
profile: none
text: See [[Attachments/manual.pdf|the manual]]
left-png:
icon: note
right-png:
```
