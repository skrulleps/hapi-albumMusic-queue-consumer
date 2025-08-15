const nodemailer = require('nodemailer');

class MailSender {
    constructor() {
        this._transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_HOST_PORT,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD
            }
        });
    }

    async sendEmail(targetEmail, content) {
        const message = {
            from: 'Open Music',
            to: targetEmail,
            subject: 'Ekspor Playlist',
            text: 'Terlampir hasil export playlist anda',
            attachments: [
                {
                    filename: 'openmusic.json',
                    content,
                }
            ]
        };

        return await this._transporter.sendMail(message);
    }
}

module.exports = MailSender;