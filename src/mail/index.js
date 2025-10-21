import mailTransport from "./setting.js";
import { welcomeHtml } from "./templates.js";


const send = (to, subject, html) => {
    const option = {
        to,
        subject,
        html,
        from: process.env.GMAIL_USER
    };
    return mailTransport.sendMail(option)
}

export const registrationWelcome = async (to, name) => {
    const html = welcomeHtml(name);
    return send(to, "welcome to our online magazine", html )
}