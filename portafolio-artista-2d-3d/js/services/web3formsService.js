const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

class Web3FormsService {
  async sendContactForm({
    accessKey,
    name,
    email,
    subject,
    message = '',
    captchaToken = '',
    botcheck = false
  }) {
    if (botcheck) {
      throw new Error('Solicitud bloqueada por verificación de seguridad.');
    }

    if (!captchaToken) {
      throw new Error('Por favor, completa la verificación captcha antes de enviar.');
    }

    const formData = new FormData();
    formData.append('access_key', accessKey);
    formData.append('name', name.trim());
    formData.append('email', email.trim());
    formData.append('subject', `[Portafolio Web] ${subject.trim()}`);
    formData.append('message', message.trim() || '(Sin mensaje adicional)');
    formData.append('from_name', 'Portafolio Artista 2D & 3D');
    formData.append('replyto', email.trim());
    formData.append('h-captcha-response', captchaToken);

    let response;
    try {
      response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData
      });
    } catch (networkErr) {
      throw new Error('Demasiados intentos seguidos o conexión bloqueada. Espera unos minutos e inténtalo de nuevo.');
    }

    if (response.status === 429) {
      throw new Error('Límite de envíos alcanzado (429). Espera 10 minutos antes de volver a enviar.');
    }

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'No se pudo enviar el mensaje a través de Web3Forms.');
    }

    return result;
  }
}

export const web3formsService = new Web3FormsService();