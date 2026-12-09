const form = document.querySelector('#formulaire-contact');
const button = form.querySelector('button');
const status = document.querySelector('#statut-contact');
const accessibilityLink = document.querySelector('[data-contact-topic]');

form.hidden = false;
accessibilityLink.addEventListener('click', () => {
  form.elements.topic.value = accessibilityLink.dataset.contactTopic;
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (button.disabled) return;

  button.disabled = true;
  status.dataset.tone = '';
  status.textContent = 'Envoi en cours…';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const result = await response.json();
    if (!response.ok) {
      status.dataset.tone = 'error';
      status.textContent = result.error || 'Envoi impossible. Réessayez dans un instant.';
      return;
    }

    form.reset();
    status.textContent = `Message enregistré. Référence ${result.reference}.`;
  } catch {
    status.dataset.tone = 'error';
    status.textContent = 'Le service est momentanément indisponible. Votre message est encore dans le formulaire.';
  } finally {
    button.disabled = false;
  }
});
