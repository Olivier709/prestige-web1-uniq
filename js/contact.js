'use strict';

// 3. Vérification du formulaire et préparation du brouillon.
const form = document.querySelector('#contactForm');
const fields = [...form.querySelectorAll('[required]')];
const message = document.querySelector('#message');
const preview = document.querySelector('#preview');
const draft = document.querySelector('#draft');
const openMail = document.querySelector('#openMail');
form.noValidate = true;

function validateField(field) {
  const value = field.value.trim();
  let error = '';
  if (!value) {
    error = 'Ce champ est obligatoire.';
  } else if (field.type === 'email' && (field.validity.typeMismatch || !/@[^.]+\..+/.test(value))) {
    error = 'Entrez une adresse valide, par exemple nom@exemple.com.';
  } else if (field === message && value.length < 10) {
    error = 'Écrivez au moins 10 caractères.';
  }
  document.getElementById(field.id + 'Error').textContent = error;
  field.setAttribute('aria-invalid', Boolean(error));
  return !error;
}

function updateCount() {
  document.querySelector('#messageCount').textContent = message.value.length + ' / ' + message.maxLength;
}
updateCount();
message.addEventListener('input', updateCount);
fields.forEach(field => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => validateField(field));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const errors = fields.filter(field => !validateField(field));
  if (errors.length) {
    errors[0].focus();
    return;
  }

  const data = new FormData(form);
  const name = data.get('prenom').trim() + ' ' + data.get('nom').trim();
  const subject = data.get('sujet');
  const body = message.value.trim() + '\n\n' + name + '\n' + data.get('email').trim();
  draft.textContent = 'Objet : ' + subject + '\n\n' + body;
  openMail.href = 'mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  form.hidden = true;
  preview.hidden = false;
  preview.querySelector('h3').focus();
});

document.querySelector('#editDraft').addEventListener('click', () => {
  preview.hidden = true;
  form.hidden = false;
  message.focus();
});
