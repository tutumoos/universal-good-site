/* Book page: choose a day and a time, give an email and the address of the visit.
   Book now emails the request through Web3Forms (UG.send in site.js). */
(() => {
const TIMES = ['09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00'];
const DE = UG.DE;
const EN_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const EN_DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = DE ? ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'] : EN_MONTHS;
const DAYS = DE ? ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'] : EN_DAYS;
const T = DE ? {
  choose:'Wähle einen Tag', length:'Etwa 45 Minuten.', sending:'Wird gesendet …',
  sent:'Deine Anfrage ist angekommen. Ich bestätige dir Tag und Uhrzeit per E-Mail.', fail:`Das hat leider nicht geklappt. Bitte schreib an ${UG.MAIL}.`
} : {
  choose:'Choose a day', length:'About 45 minutes.', sending:'Sending…',
  sent:'Your booking request is sent. I’ll confirm the day and time by email.', fail:`Sorry, the booking didn’t go through. Please write to ${UG.MAIL}.`
};
const dayText = d => `${DAYS[d.getDay()]}, ${d.getDate()}${DE ? '.' : ''} ${MONTHS[d.getMonth()]}`;   // read aloud by screen readers
const dmy = d => [String(d.getDate()).padStart(2, '0'), String(d.getMonth() + 1).padStart(2, '0'), d.getFullYear()].join('.');   // DD.MM.YYYY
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
  let h = (DE ? ['M','D','M','D','F','S','S'] : ['M','T','W','T','F','S','S']).map((d, i) => `<span class="dow" role="columnheader" aria-label="${DAYS[(i + 1) % 7]}">${d}</span>`).join('');
  for (let i = 0; i < lead; i++) h += '<span></span>';
  for (let i = 1; i <= n; i++) {
    const d = new Date(view.getFullYear(), view.getMonth(), i);
    const off = d < firstFree();
    h += `<button type="button" class="day" data-d="${i}" ${off ? 'disabled' : ''} aria-pressed="${same(d, day)}" aria-label="${dayText(d)}">${i}</button>`;
  }
  grid.innerHTML = h;
}
function renderTimes(){
  dateEl.textContent = day ? `${DAYS[day.getDay()]}, ${dmy(day)}` : T.choose;
  slots.innerHTML = day ? TIMES.map(t => `<button type="button" class="slot" aria-pressed="${t === time}">${t}</button>`).join('') : '';
  update();
}
// Book now needs a day, a time, an email to confirm to and the address to come to
function update(){
  go.disabled = !(day && time && mail.value.trim() && mail.checkValidity() && addr.value.trim());
  note.textContent = day && time ? `${dateEl.textContent}, ${time}. ${T.length}` : '';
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
  const enDay = `${EN_DAYS[day.getDay()]}, ${dmy(day)}`;   // the email to the studio is always in English
  const when = `${enDay}, ${time}`;
  go.disabled = true; note.textContent = T.sending;
  try {
    // a bot that ticks the hidden box gets the thank-you but nothing is sent
    if (!trap.checked) await UG.send(`Booking request: ${when}`, {
      email: mail.value.trim(), day: enDay, time, address: addr.value.trim(),
      message: `Booking request for ${when} (about 45 minutes) at ${addr.value.trim()}.${DE ? ' Sent from the German page.' : ''}`
    });
    UG.openOverlay('reply', T.sent);
    mail.value = ''; addr.value = ''; time = null; renderTimes();
  } catch {
    note.textContent = T.fail;
    go.disabled = false;
  }
});

day = firstFree(); if (day.getMonth() !== view.getMonth()) view = new Date(day.getFullYear(), day.getMonth(), 1);
renderCal(); renderTimes();
})();
