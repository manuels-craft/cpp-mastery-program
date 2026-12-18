"use strict";
const $ = id => document.getElementById(id);
const node = (tag, text, cls) => { const el = document.createElement(tag); el.textContent = text; if (cls) el.className = cls; return el; };
const labels = {not_started:"Not started",in_progress:"In progress",needs_practice:"Needs practice",mastered:"Mastered",not_assessed:"Not assessed",passed:"Passed",retry:"Retry"};
function render(data) {
  const lessons = data.milestones.flatMap(m => m.lessons);
  const mastered = lessons.filter(l => l.status === "mastered").length;
  const passed = data.milestones.filter(m => m.gate.status === "passed").length;
  const hours = data.sessions.reduce((sum,s) => sum + s.minutes, 0) / 60;
  $("summary").replaceChildren();
  for (const [value,label] of [[mastered+"/"+lessons.length,"Mastered lessons"],[passed+"/"+data.milestones.length,"Passed milestones"],[hours.toFixed(1),"Practice hours"]]) {
    const stat = node("div","","stat"); stat.append(node("strong",value),node("span",label)); $("summary").append(stat);
  }
  $("bar").max = lessons.length; $("bar").value = mastered;
  const next = lessons.find(l => l.status !== "mastered");
  $("next").textContent = (next ? "Next unmastered checkpoint: "+next.id+" — "+next.title : "All lesson checkpoints mastered. Review any remaining milestone gates.") + (data.updated_at ? " · Updated "+data.updated_at : " · No progress recorded yet");
  function renderLessons() {
    $("milestones").replaceChildren();
    for (const m of data.milestones) {
      const selected=m.lessons.filter(l => $("filter").value === "all" || l.status === $("filter").value);
      if (!selected.length) continue;
      const section=node("section","","milestone");
      section.append(node("h3",m.id+" · "+m.title),node("p","Mastery gate: "+labels[m.gate.status]+(m.gate.score===null?"":" · "+m.gate.score+"%"),"muted"));
      for (const l of selected) {
        const row=node("div","","lesson");
        const link=node("a",l.id,"id");link.href="curriculum.html#"+l.id;
        const detail=node("div",l.title); if(l.evidence) detail.append(node("div",l.evidence,"muted"));
        if(l.completed_on) detail.append(node("div","Mastered "+l.completed_on,"muted"));
        row.append(link,detail,node("span",labels[l.status],"status "+l.status));section.append(row);
      }
      $("milestones").append(section);
    }
    if (!$("milestones").children.length) $("milestones").append(node("p","No lessons match this filter.","muted"));
  }
  $("filter").addEventListener("change",renderLessons); renderLessons();
  $("sessions").replaceChildren();
  if (!data.sessions.length) $("sessions").append(node("p","No sessions recorded yet.","muted"));
  for (const s of [...data.sessions].reverse()) {
    const item=node("div","","milestone");item.append(node("h3",s.date+" · "+s.lesson_id+" · "+s.minutes+" min"),node("p",s.summary),node("p","Next: "+s.next_checkpoint,"muted"));$("sessions").append(item);
  }
}
fetch("data/progress.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json()}).then(render).catch(err=>{$("next").textContent="Progress could not load. Use GitHub Pages or a local HTTP server (see README).";$("next").className="error";$("sessions").textContent="Progress data unavailable.";console.error(err);});
