/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const settings = app.settings();

  settings.smtp.enabled  = true;
  settings.smtp.host     = "smtp.hostinger.com";
  settings.smtp.port     = 465;
  settings.smtp.username = "support@rssfms.com";
  settings.smtp.password = $os.getenv("PB_SMTP_PASSWORD");
  settings.smtp.tls      = true;
  settings.smtp.authMethod = "LOGIN";

  settings.meta.senderName    = "RSSFMS";
  settings.meta.senderAddress = "support@rssfms.com";

  app.save(settings);
}, (app) => {
  const settings = app.settings();
  settings.smtp.enabled = false;
  app.save(settings);
});
