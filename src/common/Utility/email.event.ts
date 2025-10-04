/* eslint-disable @typescript-eslint/no-misused-promises */
import {EventEmitter} from "events";
import { sendEmail } from "./sendEmail";


export const emailEvent = new EventEmitter()

emailEvent.on("sendEmail", async(data)=>
{
    const {email, code} = data
    await sendEmail({ to: email, subject: 'Confirm Email', html: `<h1>Welcome to education platform, please confirm your code : ${code}</h1>` })
})

emailEvent.on("resetPassword", async(data)=>
{
    const {email, code} = data
    await sendEmail({ to: email, subject: 'Reset Password', html: `<h1>please confirm your code : ${code}</h1>` })
})