const { Resend } = require('resend');

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const MAIL_FROM = process.env.EMAIL_FROM || 'Lonestar Autos <no_reply_lonestarautos@ripplexvault.link>';
const REPLY_TO = process.env.EMAIL_REPLY_TO || process.env.EMAIL_USER || 'lonestarautos1@outlook.com';

const isEmailConfigured = Boolean(
  process.env.RESEND_API_KEY &&
  process.env.RESEND_API_KEY !== 're_xxxx' &&
  process.env.RESEND_API_KEY.startsWith('re_')
);

if (isEmailConfigured) {
  console.log(`✅ Resend email service configured (from: ${MAIL_FROM})`);
} else {
  console.log('⚠️  RESEND_API_KEY not configured — running email service in simulation mode.');
}

/**
 * Sends a transactional HTML email via Resend, or logs a simulation preview when unconfigured.
 */
async function sendEmail(to, subject, htmlContent) {
  if (!isEmailConfigured || !resend) {
    console.log(`[Email Simulation] To: ${to} | Subject: ${subject}`);
    return true;
  }

  try {
    const { data, error } = await resend.emails.send({
      from: MAIL_FROM,
      to: [to],
      subject,
      html: htmlContent,
      reply_to: REPLY_TO
    });

    if (error) {
      console.error('❌ Resend delivery error:', error);
      return false;
    }

    console.log(`✅ Email delivered to ${to} (id: ${data?.id})`);
    return true;
  } catch (error) {
    console.error('❌ Email send failed:', error.message);
    return false;
  }
}

module.exports = {
  sendEmail,
  isEmailConfigured,
  MAIL_FROM
};
