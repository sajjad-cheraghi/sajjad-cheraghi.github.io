    function tableHtml(){
  let p=0,real=0,o=0,c=0,d=0,rt=0;
  let rows=state.logs.map((l,i)=>{
    if(!l)return"";
    updateTimes(l);
    const waste=wasteSeconds(l);
    const work=realWorkSeconds(l);
    p+=l.plannedSeconds;
    real+=work;
    o+=l.overtimeSeconds;
    rt+=waste;
    c+=l.checks.length;
    d+=l.checks.filter(Boolean).length;

    const wasteMin=roundMin(waste);
    const workMin=roundMin(work);
    const overtimeMin=roundMin(l.overtimeSeconds);

    return`<tr>
      <td class="num">${i+1}</td>
      <td>${esc(l.stage)}</td>
      <td class="num">${roundMin(l.plannedSeconds)} دقیقه</td>
      <td class="num real-work">${workMin} دقیقه</td>
      <td class="num overtime-cell">${overtimeMin} دقیقه</td>
      <td class="num waste-cell">${wasteMin} دقیقه</td>
      <td class="num">${l.checks.filter(Boolean).length}/${l.checks.length}</td>
      <td>${esc(l.note)}${l.reports?.length?`<div class="report-mini">${l.reports.map(r=>`<div>• ${esc(r.title)} — ${Math.max(0,Math.round(Number(r.time_min)||0))} دقیقه</div>`).join("")}</div>`:""}</td>
    </tr>`;
  }).join("");

  return`<table class="report-table">
    <thead><tr>
      <th>#</th><th>مرحله</th><th>زمان هدف</th><th class="real-work">زمان کار واقعی</th>
      <th class="overtime-cell">اضافه کاری</th><th class="waste-cell">مجموع اتلاف وقت</th>
      <th>چک‌لیست</th><th>یادداشت</th>
    </tr></thead>
    <tbody>${rows}
      <tr class="total-row">
        <td colspan="2">مجموع</td>
        <td class="num">${roundMin(p)} دقیقه</td>
        <td class="num real-work">${roundMin(real)} دقیقه</td>
        <td class="num overtime-cell">${roundMin(o)} دقیقه</td>
        <td class="num waste-cell">${roundMin(rt)} دقیقه</td>
        <td class="num">${d}/${c}</td>
        <td><b class="waste-text">مجموع اتلاف وقت: ${roundMin(rt)} دقیقه</b></td>
      </tr>
    </tbody>
  </table>`
}
    function renderReport(){document.getElementById("stepBadge").textContent="گزارش";document.getElementById("bar").style.width="100%";document.getElementById("app").innerHTML=`<section class="card"><h2>📊 گزارش تمرکز آهنین</h2>${state.job?`<div class="guide">کار: <strong>${esc(state.job)}</strong></div>`:""}${tableHtml()}<div class="report-actions no-print"><button type="button" class="back" onclick="backToPath()">→ بازگشت به مسیر</button><button onclick="saveJSON()">💾 ذخیره JSON</button><button type="button" class="secondary" onclick="document.getElementById('loadFile').click()">↥ بارگذاری JSON</button><button type="button" class="secondary" onclick="newFocus()">＋ تمرکز جدید</button></div></section>`}