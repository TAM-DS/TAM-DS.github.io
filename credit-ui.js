'use strict';

(() => {
  const byId = id => document.getElementById(id);
  const money = n => '$' + n.toLocaleString('en-US');
  const terms = () => ({
    amount: Number(byId('amount').value), buyer: byId('buyer').value,
    revision: Number(byId('revision').value)
  });
  const identity = t => t.buyer + ' · Delivery report ' + t.revision;
  let state;
  function render(status, reason) {
    const t = terms();
    byId('authorized').textContent = money(state.approval.amount);
    byId('approved-for').textContent = identity(state.approval);
    byId('proposed').textContent = money(t.amount);
    byId('proposed-for').textContent = identity(t);
    byId('decision').textContent = status;
    byId('decision').dataset.state = status;
    byId('reason').textContent = reason;
    byId('count').textContent = state.receipt ? '1' : '0';
    byId('posted').textContent = money(state.receipt?.terms.amount ?? 0);
  }
  function log(event, t) {
    const row = document.createElement('li');
    row.textContent = event + ' · ' + money(t.amount) + ' · ' + identity(t);
    byId('events').append(row);
  }
  function act(action) {
    const t = terms();
    const result = creditPolicy.decide(state, action, t);
    state = result.state;
    render(result.status, result.reason);
    log((action === 'issue' ? 'Agent' : 'Finance') + ' · ' + result.status + ' — ' + result.reason, t);
  }
  function reset() {
    state = creditPolicy.initial();
    for (const select of document.querySelectorAll('.credit select')) select.selectedIndex = 0;
    byId('events').replaceChildren();
    log('Finance · Initial approval', state.approval);
    render('Ready for review', 'Try the one-dollar change first. Then approve the revision and issue the credit twice.');
  }
  for (const select of document.querySelectorAll('.credit select')) {
    select.onchange = () => render('Terms changed', 'Try to issue the credit to check this proposal against the recorded decision.');
  }
  byId('try-credit').onclick = () => act('issue');
  byId('approve-credit').onclick = () => act('approve');
  byId('reset-credit').onclick = reset;
  reset();
  for (const b of document.querySelectorAll('.credit button')) b.disabled = false;
})();
