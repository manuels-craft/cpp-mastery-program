# C++ Software Engineering Mastery Program

A mastery-based, self-paced learning repository. Curriculum v1.2: 12 core milestones, 36 checkpoints, seven optional specializations. Three months is a core target, not a fixed schedule.

## Structure
- `docs/` — public GitHub Pages portal, including the approved curriculum and progress dashboard.
- `milestones/` — student-authored lesson notes, exercises, projects and tests. Each milestone has its own project, with source/include/test directories ready for use when needed. Begin with manual compilation; add CMake when learned.
- `specializations/` — optional industry projects after core mastery.
- `assessments/` — independent mastery gate evidence and scoring.
- `learning-journal/` — optional session notes.
- `docs/data/progress.json` — authoritative published progress record.

## Preview locally
From the repository root:
```sh
python3 -m http.server 8000 --directory docs
```
Open http://localhost:8000. The dashboard uses fetch, so opening the HTML with file:// is not supported.

## Publish to GitHub Pages
Create a new repository named cpp-mastery-program, copy the contents of this folder into its root, initialize Git if needed, commit and push to main. In the repository open Settings > Pages, choose Deploy from a branch, main, /docs, Save. The Pages settings show your published URL. Relative links support project-site paths. Do not assume private data stays private simply because it is outside docs/ in a public repository.

## Practice and progress workflow
1. Open the next checkpoint README under milestones. Write your own code and tests in the mapped milestone.
2. Record what you did and your next checkpoint. Commit student-authored work.
3. Review with the instructor. Only mark a lesson mastered after independent evidence; a milestone passes only after all its lessons are mastered and the assessment scores at least 85% with its essential gate met.
4. Update docs/data/progress.json. Commit and push; Pages republishes the static dashboard.

### Progress data rules
- lesson status: not_started, in_progress, needs_practice, mastered.
- completed_on: YYYY-MM-DD only after mastery; otherwise null.
- evidence: short public commit reference / explanation (null until available). Mastered requires completion date and evidence.
- gate status: not_assessed, passed, retry. score: integer 0–100 or null. Passed requires evidence and all associated lessons mastered.
- Add one session to sessions: date (YYYY-MM-DD), lesson_id (existing CPP-XX-XXX), minutes (positive integer), summary (original text), next_checkpoint (text).
- Set updated_at to the actual edit date. The dashboard derives totals from this file. Do not manually maintain separate totals.
- Run `python3 tools/validate_progress.py` before committing progress changes.

### Example session record (illustration only; not a completed session)
```json
{"date":"2026-12-18","lesson_id":"CPP-01-001","minutes":30,"summary":"Describe actual work here.","next_checkpoint":"Describe next task here."}
```

## Publication
The book PDF is for private reference and is deliberately excluded. Do not publish reproduced book content, private account data, credentials, or employer information. Publish original curriculum, exercises and notes only. Decide on a license and future commercialization terms before distributing your original course. No C++ solutions are included in the scaffold.
