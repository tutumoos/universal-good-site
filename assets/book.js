/* Book page: choose a day and a time, give an email and the address of the visit.
   Book now emails the request through Web3Forms (UG.send in site.js). */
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
const mail = document.querySelector('#b-mail'), addr = document.querySelector('#b-addr'), trap = document.querySelector('.times [name=botcheck]');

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
  update();
}
// Book now needs a day, a time, an email to confirm to and the address to come to
function update(){
  go.disabled = !(day && time && mail.value.trim() && mail.checkValidity() && addr.value.trim());
  note.textContent = day && time ? `${dateEl.textContent}, ${time}. About 45 minutes.` : '';
}
mail.addEventListener('input', update);
addr.addEventListener('input', update);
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
go.addEventListener('click', async () => {
  if (go.disabled) return;
  const when = `${dateEl.textContent}, ${time}`;
  go.disabled = true; note.textContent = 'Sending…';
  try {
    // a bot that ticks the hidden box gets the thank-you but nothing is sent
    if (!trap.checked) await UG.send(`Booking request: ${when}`, {
      email: mail.value.trim(), day: dateEl.textContent, time, address: addr.value.trim(),
      message: `Booking request for ${when} (about 45 minutes) at ${addr.value.trim()}.`
    });
    UG.openOverlay('reply', 'Your booking request is sent. I’ll confirm the day and time by email.');
    mail.value = ''; addr.value = ''; time = null; renderTimes();
  } catch {
    note.textContent = `Sorry, the booking didn’t go through. Please write to ${UG.MAIL}.`;
    go.disabled = false;
  }
});

day = firstFree(); if (day.getMonth() !== view.getMonth()) view = new Date(day.getFullYear(), day.getMonth(), 1);
renderCal(); renderTimes();
})();
