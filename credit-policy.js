'use strict';

// One fictional case, one currency, whole dollars. No remote billing access.
const creditPolicy = (() => {
  const fields = ['amount', 'buyer', 'revision'];
  const labels = {amount: 'amount', buyer: 'advertiser', revision: 'report version'};
  const differences = (a, b) => fields.filter(key => a[key] !== b[key]).map(key => labels[key]);
  const valid = x => x && Number.isSafeInteger(x.amount) && x.amount > 0 &&
    ['Summit', 'Northstar'].includes(x.buyer) && [7, 8].includes(x.revision);
  const initial = () => ({
    approval: {amount: 250000, buyer: 'Summit', revision: 7}, receipt: null
  });

  function decide(state, action, terms) {
    const reply = (status, reason, next = state) => ({status, reason, state: next});
    if (!valid(terms) || !['approve', 'issue'].includes(action)) {
      return reply('Blocked', 'Check the request and terms.');
    }
    const {approval, receipt} = state;
    if (receipt) {
      if (action === 'issue' && !differences(receipt.terms, terms).length) {
        return reply('Replay', 'Returned receipt CR-204. No additional credit posted.');
      }
      return reply('Blocked', 'Case AD-204 already posted. Open a separate adjustment for changed terms.');
    }
    if (action === 'approve') {
      return reply('Approved', 'Finance approved these exact terms. No credit posted. The agent limit still applies.',
        {approval: {...terms}, receipt: null});
    }
    if (terms.amount > 250000) {
      return reply('Blocked', 'Above the agent’s $250,000 limit. Escalate even if Finance approved.');
    }
    if (!valid(approval)) return reply('Blocked', 'Finance approval is missing or incomplete.');
    const changes = differences(approval, terms);
    if (changes.length) {
      return reply('Blocked', 'Changed since approval — ' + changes.join(', ') + '. Request a fresh Finance review.');
    }
    return reply('Posted', 'Receipt CR-204 issued. Try the same request again to test a retry.',
      {approval, receipt: {id: 'CR-204', terms: {...terms}}});
  }
  return {initial, decide};
})();

if (typeof module !== 'undefined') module.exports = creditPolicy;
