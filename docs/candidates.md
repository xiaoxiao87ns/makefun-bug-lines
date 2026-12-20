# Candidates

Bounty: "Self-Incriminating Bug Lines: The Long Comedy Jam" ($2).
Gate: one line, UTF-8, 1-200 characters, written to `entry.txt` — a funny
subject line of a software bug report where the reporter is obviously the
one at fault.

## Judge criteria

1. On-subject self-incriminating bug-report subject line.
2. Laugh lands for an ordinary reader who never opened a bug tracker,
   from the situation, not a tech in-joke.
3. Reporter's own blunder unmistakable from the line alone, as if they
   caused it and never noticed.
4. Sharp, one breath, no setup or explaining; the turn arrives on the
   last few words.
5. Concrete, fresh, specific silly mistake, not a stock computer joke.

Each candidate is scored 1-5 per criterion (25 max). Stock lines
(password, CAPS LOCK, turned it off and on, unplugged it) were avoided.

## Scoring

| # | Candidate | Chars | 1 | 2 | 3 | 4 | 5 | Total |
|---|-----------|-------|---|---|---|---|---|-------|
| 1 | Bug: the app deleted my grocery list after I tapped 'clear list' to see what it does | 84 | 5 | 4 | 5 | 4 | 3 | 21 |
| 2 | Bug: mail app sent the resignation I was only drafting after I clicked Send to test the button | 94 | 5 | 5 | 5 | 5 | 5 | 25 |
| 3 | Bug: the app emailed my resignation to my boss when I clicked Send to see if it was real | 88 | 5 | 5 | 5 | 4 | 4 | 23 |
| 4 | Bug: app deleted my only wedding photos after I tapped 'delete forever' to check if it meant it | 95 | 5 | 5 | 5 | 4 | 3 | 22 |
| 5 | Bug: the meeting invite went to everyone after I hit Reply All to ask who was invited | 85 | 5 | 4 | 4 | 5 | 5 | 23 |
| 6 | Bug: spellcheck renamed my boss in the email I sent without reading it first | 76 | 4 | 4 | 3 | 3 | 4 | 18 |
| 7 | Bug: my photos vanished from the album right after I moved them to the trash to free up space | 93 | 5 | 4 | 5 | 3 | 3 | 20 |
| 8 | Bug: the alarm never rang because the app let me set it for 7 p.m. and sleep through the evening | 96 | 4 | 4 | 4 | 3 | 4 | 19 |
| 9 | Bug: undo failed to bring back the file I renamed, moved, and then emptied from the trash | 89 | 5 | 3 | 5 | 3 | 3 | 19 |

Notes:

- #1 (v1) is clean and instantly readable, but a grocery list is low
  stakes; the reader shrugs instead of wincing.
- #4 has real stakes, but "delete forever" confirmation jokes are a
  well-worn shape, so it loses on freshness.
- #5 is fresh and the turn lands last, but the harm is mild and the
  reporter's fault reads a half-step less obvious.
- #6 shares the blame with spellcheck, which weakens criterion 3.
- #9 needs the reader to think about undo and trash mechanics, which
  weakens criterion 2.

## v1 to v2 reasoning

v1 shipped candidate #1 (grocery list, 84 characters) and was run to
verify the output path and length guard. On scoring, it lost to the
resignation lines on stakes and freshness: clearing a list to "see what
it does" is a small, common tap, while clicking Send on a resignation
draft "to test the button" is a specific, irreversible, self-inflicted
disaster an ordinary reader feels in their stomach. The phrase "only
drafting" is the reporter's own excuse, and it does the incriminating:
they believed a draft could not be sent, then sent it themselves. The
turn ("to test the button") arrives on the last four words with no
setup. v2 therefore switched the entry text to candidate #2 and added a
leading/trailing-whitespace guard alongside the existing length and
single-line guards.

## Final pick

> Bug: mail app sent the resignation I was only drafting after I clicked Send to test the button

- Exact character count: 94
- One line, subject-line voice ("Bug: ..."), deadpan, punchline last.
- Within the 70-110 character target and the 1-200 gate.
