const nodemailer = require('nodemailer');
const EmailService = require('./EmailService');

// async..await is not allowed in global scope, must use a wrapper
module.exports = async (
    clientHostname,
    fromEmail,
    toEmail,
    subject,
    body,
    html,
    attachments
) => {
    const emailService = new EmailService();

    try {
        // create reusable transporter object using the default SMTP transport
        const results = await emailService.sendMailStatus();
        if (results === true) {
            // Email service returned true, credentials are valid
        } else if (!results || !results.status) {
            const errorMessage = results?.message || 'Email service not available';
            throw Error(errorMessage);
        }

        let transporter = nodemailer.createTransport({
            name: clientHostname, // the hostname of the client. in our case is the website
            host: process.env.MAIL_HOST,
            port: process.env.MAIL_PORT,
            secure: process.env.MAIL_PORT === 587, // set this value to true if you are connecting to port 465. For port 587 or 25 keep it false
            auth: {
                user: process.env.MAIL_USERNAME, // generated ethereal user
                pass: process.env.MAIL_PASSWORD // generated ethereal password
            },
            tls: {
                rejectUnauthorized: false
            },
            from: null,
            debug: true,
            logger: true
        });
        
        // send mail with defined transport object
        let messageObject = {
            from: fromEmail, //|| process.env.MAIL_NO_REPLY_ALIAS, // sender address
            to: toEmail, // list of receivers
            subject: subject, // Subject line
            text: body // plain text body
        };
        if (html) {
            messageObject = {
                ...messageObject,
                html
            };
        }
        if (attachments) {
            messageObject = {
                ...messageObject,
                attachments
            };
        }

        console.debug(messageObject);

        const info = await transporter.sendMail(messageObject);
        console.debug('Message sent: %s', info.messageId);
        
        // Preview only available when sending through an Ethereal account
        console.debug(
            'Preview URL: %s',
            nodemailer.getTestMessageUrl(info)
        );
        
        return { info, url: nodemailer.getTestMessageUrl(info) };
    } catch (error) {
        console.debug(error);
        throw error;
    }
};