```native-search
focus: false
text: Search this note
home: [[Example Native Search#Projects]]
favorite: [[Example Native Search#References]]
elements: prisme, home, favorite, daily-note, previous, next, h2, h3, h4, h5, tags, internal-link, external-link, attachments, settings, sidebar, file-explorer, search, bookmarks, quick-switcher
profile: main
```

# *Projects*

Planning for next week. #planning

Type “planning” or select a filter. Also try “résumé”,
“references” and the heading levels. Replace material.pdf with an attachment from your vault.
To use only the search, change the `elements` line to `elements: none`.
To show only Sidebar and File explorer, use `elements: sidebar, file-explorer`.
To start typing when you open this note, use `focus: true`.
Only the first box with focus turned on is chosen.

## References

See [[Example Native Search#Details|the details]] to review the résumé planning.

Official documentation: [Obsidian](https://obsidian.md).

## Attachments

Planning material: ![[material.pdf]]

This is also an attachment: [[material.pdf]]. But ![[Example Native Search.md]] is still an internal link.

### Tasks

- [ ] Review the planning
- [ ] Organize the references

#### Details

Planning with level four headings.

Normal text, **bold**, *italics* and ==highlight== keep the colors of the theme.
The button in the upper right corner of each result selects the heading
and all its subsections in the original body of this same note.

##### Review

Planning with level five headings.

###### Conclusion

Planning with level six headings.

# Another section

## Search of another note

Replace Summary with the name of an existing note. This embed shows only the search box, even if there are profiles in the note:

!((Summary))

To use a search with a configured profile, type `#` after the note and choose the profile:

```markdown
!((Summary#main))
((Summary#main))
```

The embed uses the given configuration; the link without `!` opens the existing search and focuses the field. A nonexistent profile shows the native block **Prisme: Invalid search profile.**, without choosing another profile.

You can customize only the text shown:

```markdown
!((Summary|Custom text))
!((Summary#main|Custom text))
((Summary#main|Custom text))
```

These forms show exactly **Custom text**. Without `|Custom text`, the link shows **Search in Summary**, the embed with a profile shows the `text` field of the profile and the embed without a profile shows **Search**. `((Summary))` and `((Summary|Custom text))` show a native code block with **Prisme: Invalid search profile.**, in place of a link. No search or heading is created in the note.

Valid links and embeds appear in the **Internal links** filter, including those with a profile and a custom name. The suggestions and the preview also work in the editor of the results.

This excerpt belongs to another first-level section and is not part
of the content of the previous section.

#

Content hidden from the search because it is under an empty heading.

## Named subsection

This content appears in the search again, because it has its own heading.

# Search by fields

## Demonstration equipment

Site: Unit 2
Department: Operations
Sector: Maintenance

Search for `unit 2 maintenance` or `maintenance unit 2`. The words belong to the same record and can be on different lines. A short section appears with its complete direct content. Other headings, table rows and list items do not provide parts of the same match.

# Demonstration daily notes

- [[2099-12-01]]
- [[2099-12-02]]
- [[2099-12-03]]

Search for the second day in the list: the preview should show only the link for that date.

## Future note

[[Demonstration future note]]

Leave the destination note uncreated to check the lighter style.
While the destination does not exist, this excerpt appears in the text search but stays out of the Internal links filter.
If you create the empty note, the link stays light and starts being filtered as an internal link; when you fill it in, it returns to the normal style.

# Editable embed

![[Example Native Search#References]]

The pencil of the embed edits References in the Example note. The pencil of the result
edits the section that contains this explanation and the reference. Apply with ✓
or Ctrl+Enter; use X to discard. When you copy this note, keep the name
Example Native Search.md or adjust the link above to the name you chose.
