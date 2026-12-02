const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

class Web3FormsService {
  /**
   * Adapta los datos del formulario y los envía a Web3Forms
   * @param {Object} params
   * @param {string} params.accessKey - Access Key de Web3Forms
   * @param {string} params.name - Nombre o Nickname del remitente
   * @param {string} params.email - Correo electrónico del remitente
   * @param {string} params.subject - Asunto del correo
   * @param {string} [params.message] - Mensaje opcional
   * @param {string} [params.captchaToken] - Token generado por hCaptcha
   * @param {boolean} [params.botcheck] - Campo honeypot anti-bots
   */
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

    const payload = {
      access_key: accessKey,
      name: name.trim(),
      email: email.trim(),
      subject: `[Portafolio Web] ${subject.trim()}`,
      message: message.trim() || '(Sin mensaje adicional)',
      from_name: 'Portafolio Artista 2D & 3D',
      replyto: email.trim(),
      botcheck: false,
      'h-captcha-response': captchaToken
    };

    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'No se pudo enviar el mensaje a través de Web3Forms.');
    }

    return result;
  }
}

export const web3formsService = new Web3FormsService();
