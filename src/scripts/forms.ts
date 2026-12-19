// Sends the sampler + contact forms to the Google Apps Script web app (see website/apps-script/).
// Plain HTML forms: data-forms-url holds the URL. Body is form-urlencoded (a "simple" CORS request, no preflight).
const PLACEHOLDER = '#APPS-SCRIPT-URL';

type Kind = 'ok' | 'err' | 'warn';

function setStatus(form: HTMLFormElement, kind: Kind, text: string) {
  const box = form.querySelector<HTMLElement>('.form-status');
  if (!box) return;
  box.hidden = false;
  box.className = `form-status ${kind}`;
  box.textContent = text;
}

function showThanks(form: HTMLFormElement) {
  const id = form.dataset.thanks;
  const thanks = id ? document.getElementById(id) : null;
  if (!thanks) return false;
  form.hidden = true;
  form.parentElement?.querySelectorAll<HTMLElement>('.signup-intro').forEach((el) => (el.hidden = true));
  thanks.hidden = false;
  thanks.querySelector<HTMLElement>('h2, h3')?.focus();
  return true;
}

async function onSubmit(ev: SubmitEvent) {
  const form = ev.currentTarget as HTMLFormElement;
  ev.preventDefault();
  if (!form.reportValidity()) return;

  const url = form.dataset.formsUrl || PLACEHOLDER;
  if (!url || url.startsWith('#') || !/^https:\/\//.test(url)) {
    setStatus(form, 'warn', 'Form not connected yet. Please try again soon.');
    return;
  }

  const data = new FormData(form);
  // honeypot: people never see this field, bots fill it in. Pretend it worked.
  if (String(data.get('website') || '').trim() !== '') {
    if (!showThanks(form)) setStatus(form, 'ok', 'Thank you!');
    form.reset();
    return;
  }

  const body = new URLSearchParams();
  data.forEach((v, k) => body.append(k, String(v)));
  body.set('page', location.pathname);

  const button = form.querySelector<HTMLButtonElement>('button[type=submit]');
  const label = button?.textContent || '';
  if (button) {
    button.disabled = true;
    button.textContent = 'Sending…';
  }

  try {
    const res = await fetch(url, { method: 'POST', body });
    const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || !json.ok) throw new Error(json.error || `HTTP ${res.status}`);
    form.reset();
    form.dispatchEvent(new CustomEvent('bibo:form-ok', { bubbles: true }));
    if (!showThanks(form)) setStatus(form, 'ok', form.dataset.okText || 'Thank you! Your message was sent.');
  } catch (err) {
    console.warn('Form error:', err);
    // Show the server's own reason ("Too many tries…", "Please enter a valid email…") when it gave one.
    const msg = err instanceof Error && err.message && !err.message.startsWith('HTTP') && !err.message.includes('fetch') ? err.message : '';
    setStatus(form, 'err', msg || 'Sorry, that did not go through. Please check your internet and try again in a minute.');
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = label;
    }
  }
}

document.querySelectorAll<HTMLFormElement>('form[data-forms-url]').forEach((f) => {
  f.addEventListener('submit', onSubmit);
  // preview the thank-you state with #thanks in the address (handy for checking the design)
  if (location.hash === '#thanks' && f.dataset.thanks) showThanks(f);
});
