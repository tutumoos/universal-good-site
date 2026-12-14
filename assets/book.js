/* Book page: choose a day and a time. Prototype only: nothing is sent.
   The live page will hand the choice to Cal.com. */
(() => {
const TIMES = ['09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const today = new Date(); today.setHours(0,0,0,0);
let view = new Date(today.getFullYear(), today.getMonth(), 1);
let day = null, time = null;

const monthEl = document.querySelector('.cal .month'), grid = document.querySelector('.cal .days');
const prev = document.querySelector('.cal .prev'), next = document.querySelector('.cal .next');
const dateEl = document.querySelector('.times .date'), slots = document.querySelector('.times .slots');
const go = document.querySelector('.times .go button'), note = document.querySelector('.times .note');

function firstFree(){ const d = new Date(today); d.setDate(d.getDate() + 1); return d; }   // earliest: tomorrow
const same = (a, b) => a && b && a.getTime() === b.getTime();

function renderCal(){
  monthEl.textContent = `${MONTHS[view.getMonth()]} ${view.getFullYear()}`;
  prev.disabled = view.getFullYear() === today.getFullYear() && view.getMonth() === today.getMonth();
  const lead = (view.getDay() + 6) % 7;                          // weeks start on Monday
  const n = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  let h = ['M','T','W','T','F','S','S'].map((d, i) => `<span class="dow" role="columnheader" aria-label="${['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][i]}">${d}</span>`).join('');
  for (let i = 0; i < lead; i++) h += '<span></span>';
  for (let i = 1; i <= n; i++) {
    const d = new Date(view.getFullYear(), view.getMonth(), i);
    const off = d < firstFree();
    h += `<button type="button" class="day" data-d="${i}" ${off ? 'disabled' : ''} aria-pressed="${same(d, day)}" aria-label="${DAYS[d.getDay()]}, ${i} ${MONTHS[d.getMonth()]}">${i}</button>`;
  }
  grid.innerHTML = h;
}
function renderTimes(){
  dateEl.textContent = day ? `${DAYS[day.getDay()]}, ${day.getDate()} ${MONTHS[day.getMonth()]}` : 'Choose a day';
  slots.innerHTML = day ? TIMES.map(t => `<button type="button" class="slot" aria-pressed="${t === time}">${t}</button>`).join('') : '';
  go.disabled = !(day && time);
  note.textContent = day && time ? `${dateEl.textContent}, ${time}. About 45 minutes.` : day ? 'Choose a time.' : 'Choose a day and a time.';
}
grid.addEventListener('click', e => {
  const b = e.target.closest('.day'); if (!b || b.disabled) return;
  day = new Date(view.getFullYear(), view.getMonth(), +b.dataset.d); time = null;
  renderCal(); renderTimes();
  grid.querySelector(`[data-d="${b.dataset.d}"]`).focus();
});
slots.addEventListener('click', e => {
  const b = e.target.closest('.slot'); if (!b) return;
  time = b.textContent; renderTimes();
  [...slots.children].find(s => s.textContent === time).focus();
});
prev.addEventListener('click', () => { view.setMonth(view.getMonth() - 1); renderCal(); });
next.addEventListener('click', () => { view.setMonth(view.getMonth() + 1); renderCal(); });
go.addEventListener('click', () => {
  if (go.disabled) return;
  UG.openOverlay('reply', 'Your booking is sent. I’ll confirm the day and time by email.');
});

day = firstFree(); if (day.getMonth() !== view.getMonth()) view = new Date(day.getFullYear(), day.getMonth(), 1);
renderCal(); renderTimes();
})();
