import type { ActionFunctionArgs } from "react-router";
import { Resend } from "resend";

const resend = new Resend("re_huzpQpBD_KsFBC4Vbe8pyPpucvqz2yUbQ");

export async function action({ request }: ActionFunctionArgs) {
	if (request.method !== "POST") {
		return Response.json({ error: "Method not allowed" }, { status: 405 });
	}

	let name: string, email: string, message: string;

	try {
		const body = await request.json();
		name = body.name?.trim();
		email = body.email?.trim();
		message = body.message?.trim();
	} catch {
		return Response.json({ error: "Invalid request body" }, { status: 400 });
	}

	if (!name || !email || !message) {
		return Response.json({ error: "Name, email, and message are required" }, { status: 400 });
	}

	try {
		await resend.emails.send({
			from: "JiboStudio Contact <onboarding@resend.dev>",
			to: "contact@jibostudio.com",
			replyTo: email,
			subject: `Contact form: ${name}`,
			text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
			html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, "<br>")}</p>`,
		});

		return Response.json({ success: true });
	} catch (err) {
		console.error("Resend error:", err);
		return Response.json({ error: "Failed to send email. Please try again." }, { status: 500 });
	}
}
