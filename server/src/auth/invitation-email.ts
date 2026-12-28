type InvitationAccountType = 'client' | 'coworker';

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character]!,
  );

export function invitationEmail(
  accountType: InvitationAccountType,
  name: string,
  invitationUrl: string,
) {
  const portal =
    accountType === 'client' ? 'Kundenportal' : 'Mitarbeiterportal';
  const subject = `Ihre Einladung zum WZ ${portal}`;
  const intro = `Sie wurden eingeladen, Ihr Konto für das WZ ${portal} einzurichten.`;
  const safeName = escapeHtml(name);
  const safeUrl = escapeHtml(invitationUrl);

  return {
    subject,
    text: `Guten Tag ${name},

${intro}

Richten Sie Ihr Konto über diesen Link ein:
${invitationUrl}

Der Einladungslink ist einmalig verwendbar und 24 Stunden gültig.
Falls Sie diese Einladung nicht erwartet haben, können Sie diese E-Mail ignorieren.

Freundliche Grüße
Ihr Team von WZ Schädlingsbekämpfung`,
    html: `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#f2f5f7;font-family:Arial,Helvetica,sans-serif;color:#233c45;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#f2f5f7;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:560px;background-color:#ffffff;border:1px solid #dce5eb;">
          <tr>
            <td style="padding:26px 32px;background-color:#082567;color:#ffffff;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="middle" style="padding-right:16px;">
                    <img src="https://wz-sbk.de/kundenportal/public/logo-trans.png" alt="" width="52" height="51" style="display:block;width:52px;height:51px;border:0;">
                  </td>
                  <td valign="middle">
                    <p style="margin:0;font-size:23px;font-weight:bold;letter-spacing:1px;">WZ</p>
                    <p style="margin:5px 0 0;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Schädlingsbekämpfung</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:36px 32px;">
              <p style="margin:0 0 10px;color:#0876a0;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;">Einladung zum ${portal}</p>
              <h1 style="margin:0 0 24px;color:#082567;font-size:25px;line-height:1.25;">Willkommen bei WZ</h1>
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">Guten Tag ${safeName},</p>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.6;">${intro} Über die folgende Schaltfläche können Sie Ihr Passwort festlegen.</p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td bgcolor="#082567" style="border-radius:4px;">
                    <a href="${safeUrl}" style="display:inline-block;padding:14px 22px;color:#ffffff;font-size:15px;font-weight:bold;text-decoration:none;">Konto einrichten</a>
                  </td>
                </tr>
              </table>
              <p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#53656e;">Der Einladungslink ist einmalig verwendbar und <strong>24 Stunden gültig</strong>.</p>
              <p style="margin:20px 0 6px;font-size:13px;line-height:1.5;color:#53656e;">Falls die Schaltfläche nicht funktioniert, kopieren Sie diesen Link in Ihren Browser:</p>
              <p style="margin:0;font-size:13px;line-height:1.5;overflow-wrap:anywhere;word-break:break-all;"><a href="${safeUrl}" style="color:#075b86;text-decoration:underline;">${safeUrl}</a></p>
              <p style="margin:28px 0 0;font-size:14px;line-height:1.6;">Freundliche Grüße<br>Ihr Team von WZ Schädlingsbekämpfung</p>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;border-top:1px solid #e4ebef;background-color:#f8fafb;color:#53656e;font-size:12px;line-height:1.6;">
              Falls Sie diese Einladung nicht erwartet haben, können Sie diese E-Mail ignorieren.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
  };
}
