// Message template for the Take Action page.
// Nothing typed here is sent or stored: the message is built in the browser only.
(function () {
  'use strict';

  var SUBJECT = 'Request for transparency on data center development';

  function clean(value) {
    return String(value == null ? '' : value).trim();
  }

  // Drop trailing punctuation so the text fits inside our own sentence.
  function clause(value) {
    return clean(value).replace(/[.!?,;:\s]+$/, '');
  }

  // Accept "Senator Smith" or "Dear Senator Smith," without doubling the greeting.
  function addressee(value) {
    return clean(value).replace(/^dear\s+/i, '').replace(/[,;:\s]+$/, '');
  }

  function describeSender(role, town) {
    var who = role === 'student' ? 'a student'
      : role === 'professional' ? 'a working professional'
      : '';
    if (who && town) return who + ' in ' + town;
    if (who) return who;
    if (town) return 'a resident of ' + town;
    return 'a constituent';
  }

  function buildMessage(fields) {
    var f = fields || {};
    var official = addressee(f.official) || 'official';
    var name = clean(f.name);
    var proposal = clause(f.proposal) || '[your proposal or concern]';
    var why = clause(f.why) || '[why it matters to you]';
    var sender = describeSender(clean(f.role), clean(f.town));

    var body = [
      'Dear ' + official + ',',
      '',
      'I am writing as ' + sender + ' to share my concerns about ' + proposal + '. This matters to me because ' + why + '.',
      '',
      'Data centers that support artificial intelligence and other digital services need electricity, cooling, and computing equipment. Their environmental impact depends on each facility\'s power sources, cooling system, and the local water supply, so residents need specific information to judge whether a proposal fits the resources our community shares.',
      '',
      'Before any development decision is finalized, I ask that you support:',
      '',
      '1. Requiring public disclosure of expected electricity and water demand, including the planned power sources and water source.',
      '2. A thorough review of pollution impacts, including any on-site power generation.',
      '3. Meaningful opportunities for community input before development decisions are finalized.',
      '',
      'Thank you for your time and for considering the people who will live alongside this infrastructure.',
      '',
      'Sincerely,',
    ].concat(name ? [name] : []).join('\n');

    return { subject: SUBJECT, body: body };
  }

  function mailtoHref(message) {
    return 'mailto:?subject=' + encodeURIComponent(message.subject) +
      '&body=' + encodeURIComponent(message.body);
  }

  function wireForm(doc) {
    var preview = doc.getElementById('message-preview');
    if (!preview) return;
    var ids = { name: 'f-name', role: 'f-role', town: 'f-town', official: 'f-official', proposal: 'f-proposal', why: 'f-why' };
    var emailLink = doc.getElementById('email-link');
    var copyBtn = doc.getElementById('copy-btn');
    var status = doc.getElementById('copy-status');

    function readFields() {
      var out = {};
      Object.keys(ids).forEach(function (key) {
        var el = doc.getElementById(ids[key]);
        out[key] = el ? el.value : '';
      });
      return out;
    }

    function update() {
      var message = buildMessage(readFields());
      preview.value = message.body;
      if (emailLink) emailLink.href = mailtoHref(message);
      if (status) status.textContent = '';
    }

    Object.keys(ids).forEach(function (key) {
      var el = doc.getElementById(ids[key]);
      if (el) {
        el.addEventListener('input', update);
        el.addEventListener('change', update);
      }
    });

    function manualCopy() {
      preview.focus();
      preview.select();
      if (status) status.textContent = 'Text selected — press Ctrl+C (or Cmd+C on a Mac) to copy.';
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = preview.value;
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(function () {
            if (status) status.textContent = 'Copied to clipboard.';
          }, manualCopy);
        } else {
          manualCopy();
        }
      });
    }

    update();
  }

  var api = { buildMessage: buildMessage, mailtoHref: mailtoHref };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    window.DataCenterTemplate = api;
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { wireForm(document); });
    } else {
      wireForm(document);
    }
  }
})();
