function esc(s) { return String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m])) }
function fmt(sec) { sec = Math.max(0, Math.floor(sec)); let h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? String(h).padStart(2, "0") + ":" : "") + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0") }
function ensureLog() { if (!state.logs[state.i]) state.logs[state.i] = { stage: stages[state.i].title, plannedSeconds: stages[state.i].mins * 60, actualSeconds: 0, overtimeSeconds: 0, checks: Array(stages[state.i].checks.length).fill(false), note: "", reports: [], startedAt: null, endedAt: null, timerCompleted: false }; return state.logs[state.i] }
function actualSeconds(l, endMs = Date.now()) { if (!l?.startedAt) return 0; const a = new Date(l.startedAt).getTime(), b = l.endedAt ? new Date(l.endedAt).getTime() : endMs; return Math.max(0, Math.floor((b - a) / 1000)); }
function updateTimes(l, endMs = Date.now()) {
    l.actualSeconds = actualSeconds(l, endMs);
    l.overtimeSeconds = Math.max(0, l.actualSeconds - l.plannedSeconds);
    l.timerCompleted = l.actualSeconds >= l.plannedSeconds;
}
function wasteSeconds(l) {
    return Math.max(0, Math.round((l?.reports || []).reduce((sum, r) => sum + (Number(r?.time_min) || 0), 0) * 60));
}
function realWorkSeconds(l) {
    return Math.max(0, (Number(l?.actualSeconds) || 0) - wasteSeconds(l));
}
function roundMin(sec) {
    return Math.max(0, Math.round((Number(sec) || 0) / 60));
}