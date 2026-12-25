# Transparent Clock

**Repository:** [pedromagnobr/prisme](https://github.com/pedromagnobr/prisme)

The clock shows no hover hints, including inside the results of Native search. The hint **Insert transparent clock** remains on the insert button in the ribbon.

A clock with seconds and the date in English, a transparent background and a look that follows the colors and font of Obsidian. It appears inside the notes.

## Installation

This component is part of the **Prisme** plugin. Install and enable only Prisme to use all the blocks. See the [Prisme README](README.md).

## Insert in a note

Use the command palette to find **Prisme: Insert transparent clock**, or click the clock icon in the ribbon while editing a note. The block is:

````markdown
```transparent-clock
profile: none
adjustment: 0ms
format: 24h
timezone: UTC-03:00
lines: true
```
````

In Live Preview, move the cursor out of the block to render it. It also works in reading view.

## Fields

| Field | Values | If missing |
| --- | --- | --- |
| `adjustment` | Integer in milliseconds or text such as `+1000ms`, `-1000ms`, `0ms` | No adjustment. |
| `format` | `24h` or `12h` | `24h`. |
| `timezone` | Fixed offset such as `UTC-03:00` or `UTC+04:00` | Local time zone of the device. |
| `lines` | `true` or `false`: shows or hides the lines above and below the clock | `true`. |
| `profile` | Name, reference to another block or `none` | Local configuration, without syncing. |

To use the local time zone, remove the `timezone:` line; an empty line is not a valid time zone. The accepted range goes from UTC-14:00 to UTC+14:00. The offset is fixed and does not follow the seasonal changes of a place automatically.

`adjustment` shifts only the time shown by the clock; it does not change the time of the device. Use integers. In the 12h format, AM or PM appears. Only the five fields above are accepted.

## Profiles

`profile: [[Note]]` is invalid and shows a notice. To inherit another block, enter the complete reference: `profile: [[Note]].profile.main` or `profile: [[Note]].line.13`. Local model names, `profile: none` and an empty field remain valid.

A name identifies this block as a model:

````markdown
```transparent-clock
profile: main
adjustment: 0ms
format: 24h
timezone: UTC-03:00
```
````

In another block, refer to the model by name:

````markdown
```transparent-clock
profile: [[My note]].profile.main
```
````

Or by the opening line of the block:

```text
profile: [[My note]].line.13
```

This number is the actual line of the file, starting at 1 and including YAML and empty lines. The line must be the opening of the clock block, and the target block must have a profile set. Referring to it by name avoids depending on the line number.

Profile names do not accept spaces: use `mobile_profile`. Name references are case-sensitive. `profile: none`, empty or missing turns off the reference to another model. A name on its own identifies the block itself; it does not automatically look for another model in the vault.

The reference applies the complete configuration of the model; it does not merge field by field with the local values. References can be chained. When a reference is not found, is inconsistent or forms a cycle, the clock keeps its local configuration. Invalid local values still need to be corrected.

## Appearance

The outer frame of the block and the native edit block button are hidden in all elements, including when you hover over or focus the block. The dividers of the clock and the outlines of the search fields and filters are preserved.

The time adapts to the available width. The dividers use the accent color; the text follows the colors and font of Obsidian. With `lines: false`, the dividers are invisible and the clock takes up slightly less height.

## Example

Download [Example Transparent Clock.md](Example%20Transparent%20Clock.md) from the repository and place the note in your vault. It does not come with the plugin installation. The note presents a model and another clock that refers to that model.
