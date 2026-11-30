# Advisory tracker row - GUHQ-301 Unit 2 G3

Append after the existing `Unit 2 | G3 en-review` row in `specs/content/guhq-301/tasks.md`.
This run did not edit the tracker.

```markdown
| Unit 2 | G3 en-review | ▢ | agent:qwen | advisory: revise; three blocking content defects - topic-02.mdx calls kitāb feminine in Arabic (Corpus 2:2:2 tags it masculine), topic-04.mdx calls ism a "particle" (it is a noun), topic-01.mdx counts al-ḥamd among "the twenty" high-frequency words (it is not in fig-U2-1); two uncertain - the "top 300 ... 70-80%" coverage attribution has no bound source, and "ilā mashāʾ Allāh" is not a verifiable Urdu phrase; render-review exit 1 is a tool limitation (eight .webp .svg-probe 404s + one fig-U2-6 lazy-load false positive, all assets HTTP 200, scroll diagnostic loads it); rendered input deployed SHA b7f4be206e89dd55e184269e9b670e2c4be15876 equals HEAD for the unit; report specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en.json |
```

Status stays `▢` (not done). No reviewer initials, no certification, no gate transition.
The `agent:qwen` identity is advisory; it cannot certify (registry empty, no signing host).
