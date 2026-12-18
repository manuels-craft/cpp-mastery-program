"""Check progress records against checkpoint IDs in the curriculum. Not a C++ solution."""
from pathlib import Path
from datetime import date
import json, re
root = Path(__file__).resolve().parents[1]
d = json.loads((root / "docs/data/progress.json").read_text())
ids = re.findall(r'id="(CPP-\d{2}-\d{3})"', (root / "docs/curriculum.html").read_text())
assert d["curriculum_version"] == "1.2"
assert len(d["milestones"]) == 12
seen = []
def valid_date(value):
    return isinstance(value, str) and date.fromisoformat(value).isoformat() == value
for m in d["milestones"]:
    assert len(m["lessons"]) == 3
    for l in m["lessons"]:
        seen.append(l["id"])
        assert l["id"].startswith("CPP-" + m["id"] + "-")
        assert l["status"] in {"not_started", "in_progress", "needs_practice", "mastered"}
        if l["status"] == "mastered":
            assert valid_date(l["completed_on"]) and l["evidence"]
        else:
            assert l["completed_on"] is None
    g = m["gate"]
    assert g["status"] in {"not_assessed", "passed", "retry"}
    assert g["score"] is None or type(g["score"]) is int and 0 <= g["score"] <= 100
    if g["status"] == "passed":
        assert g["score"] is not None and g["score"] >= 85 and g["evidence"]
        assert all(l["status"] == "mastered" for l in m["lessons"])
assert len(seen) == len(set(seen)) == 36 and set(seen) == set(ids)
for s in d["sessions"]:
    assert valid_date(s["date"]) and s["lesson_id"] in seen
    assert type(s["minutes"]) is int and s["minutes"] > 0
    assert s["summary"].strip() and s["next_checkpoint"].strip()
assert d["updated_at"] is None or valid_date(d["updated_at"])
print("Progress valid: 12 milestones, 36 aligned lessons.")
