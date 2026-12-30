/* Sending for the static copy. The form keeps its own checks and error messages; only the last step is here,
   because WordPress used to do the sending.
   Paste the address of a form service (Formspree, Basin, Web3Forms or your own script) between the quotes.
   While it is empty, visitors are asked to call or email instead. It never says a message was sent unless it was. */
const FORM_ENDPOINT = '';

document.querySelectorAll('form.wpforms-form, form.frm-show-form').forEach((form) => {
  const button = form.querySelector('[type=submit]');
  const label = button.dataset.submitText || button.textContent;
  const note = document.createElement('div');
  note.setAttribute('role', 'status');
  note.style.cssText = 'clear:both;margin-top:14px;padding:12px 16px;background:#fff;color:#222;border-left:4px solid #eb740b;font-size:16px;line-height:1.5;text-align:left';
  const say = (html) => { note.innerHTML = html; if (!note.isConnected) form.append(note); };
  const other = 'Please call <a href="tel:0358812448">03 5881 2448</a> or email <a href="mailto:info@mcleanbeach.com.au">info@mcleanbeach.com.au</a>.';
  const ready = () => { button.disabled = false; button.textContent = label; };
  const trap = form.querySelector('[name="wpforms[hp]"], .frm_verify');

  async function send() {
    if (trap && trap.value) return; // only robots fill in this hidden field
    if (!FORM_ENDPOINT) { say(`Your message was not sent, because this form is not connected yet. ${other}`); ready(); return; }
    const data = { page: location.pathname };
    form.querySelectorAll('input:not([type=hidden]), textarea').forEach((f) => {
      if (f === trap) return;
      const name = form.querySelector(`label[for="${f.id}"]`);
      data[name ? name.textContent.replace('*', '').trim().toLowerCase() : f.name] = f.value.trim();
    });
    try {
      const reply = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!reply.ok) throw new Error(reply.status);
      form.reset();
      say('Thank you. Your message has been sent.');
    } catch (err) {
      say(`Your message was not sent. ${other}`);
    }
    ready();
  }

  if (form.matches('.wpforms-form')) form.submit = send; // called by the form's own script once every field is valid
  else form.addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); if (form.querySelector('[type=email]').value) send(); else say('Email cannot be blank.'); }, true);
});
