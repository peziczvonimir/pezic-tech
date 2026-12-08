const inquiry = document.querySelector('[data-inquiry]');

function inquiryDraft(form) {
  const fields = ['name', 'email', 'phone', 'description', 'quantity', 'material'];
  const blocks = fields.map(name => {
    const control = form.elements.namedItem(name);
    const label = control.labels[0].childNodes[0].textContent.trim();
    const value = control.tagName === 'SELECT'
      ? control.selectedOptions[0].textContent
      : control.value.trim();
    return value ? label + '\n' + value : '';
  }).filter(Boolean);
  const body = blocks.join('\n\n');
  const address = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent(form.dataset.subject);
  return { body, address, url: address + '&body=' + encodeURIComponent(body) };
}

if (inquiry) {
  const status = inquiry.querySelector('[role="status"]');
  const prepared = inquiry.querySelector('[data-prepared]');
  const draftText = inquiry.querySelector('#inquiry-draft');
  inquiry.querySelector('fieldset').disabled = false;
  inquiry.addEventListener('input', () => {
    prepared.hidden = true;
    status.hidden = true;
  });
  inquiry.addEventListener('submit', event => {
    event.preventDefault();
    for (const name of ['name', 'email', 'phone', 'description']) {
      const field = inquiry.elements.namedItem(name);
      field.value = field.value.trim();
    }
    if (!inquiry.reportValidity()) return;
    const draft = inquiryDraft(inquiry);
    const longDraft = draft.url.length > 1800;
    draftText.value = draft.body;
    prepared.hidden = false;
    inquiry.querySelector('[data-open-draft]').href = longDraft ? draft.address : draft.url;
    status.hidden = false;
    status.textContent = longDraft ? inquiry.dataset.longReady : inquiry.dataset.ready;
    if (!longDraft) window.location.href = draft.url;
  });
  inquiry.querySelector('[data-copy-draft]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draftText.value);
      status.textContent = inquiry.dataset.copied;
    } catch {
      draftText.focus();
      draftText.select();
      status.textContent = inquiry.dataset.selectText;
    }
  });
}
