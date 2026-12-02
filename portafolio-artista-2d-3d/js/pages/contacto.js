import { apiService } from '../services/apiService.js';
import { web3formsService } from '../services/web3formsService.js';
import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';

document.addEventListener('DOMContentLoaded', async () => {
  await Promise.all([
    renderNavbar('contacto'),
    renderFooter()
  ]);

  const [artist, contact] = await Promise.all([
    apiService.getArtistProfile(),
    apiService.getContactInfo()
  ]);

  document.title = `${artist.fullName} | Contacto`;

  const eyebrowEl = document.getElementById('contact-eyebrow');
  const titleEl = document.getElementById('contact-title');
  const subtitleEl = document.getElementById('contact-subtitle');
  const availEl = document.getElementById('contact-availability');
  const timeEl = document.getElementById('contact-response-time');
  const directEmailLink = document.getElementById('contact-direct-email');

  if (eyebrowEl && contact.eyebrow) eyebrowEl.textContent = contact.eyebrow;
  if (titleEl && contact.title) titleEl.textContent = contact.title;
  if (subtitleEl && contact.subtitle) subtitleEl.textContent = contact.subtitle;
  if (availEl && contact.availability) availEl.textContent = contact.availability;
  if (timeEl && contact.responseTime) timeEl.textContent = contact.responseTime;
  if (directEmailLink && contact.recipientEmail) {
    directEmailLink.textContent = contact.recipientEmail;
    directEmailLink.href = `mailto:${contact.recipientEmail}`;
  }

  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('btn-contact-submit');

  function showFeedback(htmlMessage, isError = false) {
    feedback.innerHTML = htmlMessage;
    feedback.classList.remove('visible', 'form-feedback--error');
    if (isError) feedback.classList.add('form-feedback--error');
    feedback.classList.add('visible');
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nombre = document.getElementById('contact-name').value;
      const correo = document.getElementById('contact-email').value;
      const asunto = document.getElementById('contact-subject').value;
      const mensaje = document.getElementById('contact-message').value;
      const botcheck = document.getElementById('contact-botcheck')?.checked || false;

      // Token generado por el widget hCaptcha de Web3Forms
      const captchaTextarea = form.querySelector('textarea[name="h-captcha-response"]');
      const captchaToken = captchaTextarea ? captchaTextarea.value : '';

      const accessKey = contact?.web3forms?.accessKey;
      if (!accessKey) {
        showFeedback('<strong>Error de configuración:</strong> Falta la Access Key de Web3Forms.', true);
        return;
      }

      const originalBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      try {
        await web3formsService.sendContactForm({
          accessKey,
          name: nombre,
          email: correo,
          subject: asunto,
          message: mensaje,
          captchaToken,
          botcheck
        });

        showFeedback(`
          <strong>¡Mensaje enviado con éxito, ${nombre.trim()}!</strong><br>
          Tu consulta sobre <em>"${asunto.trim()}"</em> fue enviada correctamente. Te responderé pronto a <strong>${correo.trim()}</strong>.
        `);
        form.reset();

        if (window.hcaptcha) {
          window.hcaptcha.reset();
        }
      } catch (error) {
        showFeedback(`<strong>No se pudo enviar:</strong> ${error.message}`, true);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });
  }
});
