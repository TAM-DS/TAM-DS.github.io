'use strict';

(() => {
  const el = id => document.getElementById(id);
  const run = el('race-run');
  const buyer = { A: 'Northstar', B: 'Summit' };
  const slot = 'F-30';
  const usd = n => '$' + n.toLocaleString('en-US');
  let report;

  function database(name) {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(name, 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore('unchecked', {keyPath: 'request'});
        req.result.createObjectStore('atomic', {keyPath: 'slot'});
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  // A request success alone does not establish that the transaction committed.
  function transact(db, name, reservation) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(name, reservation ? 'readwrite' : 'readonly');
      const store = tx.objectStore(name);
      const req = reservation ? store.add(reservation) : store.getAll();
      tx.oncomplete = () => resolve(reservation ? 'confirmed' : req.result);
      tx.onabort = () => {
        if (name === 'atomic' && reservation && tx.error?.name === 'ConstraintError') {
          resolve('rejected');
        } else {
          reject(tx.error);
        }
      };
    });
  }

  async function race(db, mode, order, audit, rate) {
    const requests = order.map(agent => ({
      agent, buyer: buyer[agent], slot, request: 'REQ-' + agent, rate
    }));
    const record = (r, action) => audit.push({
      sequence: audit.length + 1, mode, ...r, action
    });
    // Synchronize after the read. Both decisions use the same empty inventory.
    await Promise.all(requests.map(async r => {
      if ((await transact(db, mode)).length) throw Error('Expected empty inventory');
      record(r, 'Read available');
    }));
    const decisions = await Promise.all(requests.map(async r => {
      record(r, 'Attempt insert');
      const result = await transact(db, mode, r);
      record(r, result === 'confirmed' ? 'Committed · confirmation issued' : 'Slot already sold · no confirmation');
      return {...r, result};
    }));
    const rows = await transact(db, mode);
    const confirmed = decisions.filter(d => d.result === 'confirmed');
    if (rows.length !== confirmed.length ||
        confirmed.some(d => !rows.some(row => row.request === d.request && row.slot === slot))) {
      throw Error('Ledger mismatch');
    }
    return {mode, decisions, rows, exposure: Math.max(0, rows.length - 1) * rate};
  }

  function display(result) {
    const board = el(result.mode);
    for (const d of result.decisions) {
      const line = board.querySelector('[data-agent="' + d.agent + '"]');
      line.textContent = d.buyer + (d.result === 'confirmed' ? ' · Confirmed' : ' · Slot taken');
    }
    board.querySelector('.exposure').textContent = usd(result.exposure);
  }

  function clear() {
    report = null;
    el('receipt').hidden = true;
    el('history').replaceChildren();
    for (const node of document.querySelectorAll('.race [data-agent]')) {
      node.textContent = buyer[node.dataset.agent] + ' · Waiting';
    }
    for (const node of document.querySelectorAll('.race .exposure')) node.textContent = '—';
    el('race-status').textContent = 'Ready for a fresh run. Both agents will see the slot available.';
  }

  for (const id of ['rate', 'first']) el(id).addEventListener('change', clear);
  run.disabled = false;
  run.addEventListener('click', async () => {
    clear();
    run.disabled = el('rate').disabled = el('first').disabled = true;
    const rate = Number(el('rate').value);
    const order = el('first').value === 'A' ? ['A', 'B'] : ['B', 'A'];
    let db;
    try {
      const id = crypto.randomUUID();
      const audit = [];
      db = await database('slot-demo-' + id);
      const unsafe = await race(db, 'unchecked', order, audit, rate);
      const safe = await race(db, 'atomic', order, audit, rate);
      report = {id, simulated: true, time: new Date().toISOString(), slot, capacity: 1,
        currency: 'USD', rate, order, unsafe, safe, audit};
      display(unsafe);
      display(safe);
      el('race-status').textContent = 'Confirmed bookings for one slot · ' + unsafe.rows.length +
        ' unchecked vs. ' + safe.rows.length + ' atomic. Excess commitment ' + usd(unsafe.exposure) + ' vs. ' + usd(safe.exposure) + '.';
      el('verdict').textContent = '“When did we acquire a second championship game?” — Finance';
      el('calculation').textContent = usd(unsafe.rows.length * rate) + ' promised against ' +
        usd(rate) + ' of inventory in the first run. The atomic booking went to ' + safe.rows[0].buyer + '.';
      for (const event of audit) {
        const li = document.createElement('li');
        li.textContent = (event.mode === 'atomic' ? 'Atomic' : 'Unchecked') + ' · ' +
          event.request + ' · ' + event.buyer + ' · ' + event.action;
        el('history').append(li);
      }
      el('receipt').hidden = false;
    } catch (err) {
      clear();
      el('race-status').textContent = 'Run incomplete. No result published. Check browser storage permissions and retry.';
      console.error(err);
    } finally {
      if (db) {
        db.close();
        indexedDB.deleteDatabase(db.name);
      }
      run.disabled = el('rate').disabled = el('first').disabled = false;
    }
  });

  el('export-run').addEventListener('click', () => {
    if (!report) return;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], {type:'application/json'}));
    link.download = 'slot-F-30-' + report.id + '.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  });
})();
