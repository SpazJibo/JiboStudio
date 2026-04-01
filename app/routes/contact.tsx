import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
	const [formState, setFormState] = useState<FormState>("idle");
	const [errorMessage, setErrorMessage] = useState("");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");

	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setFormState("loading");
		setErrorMessage("");

		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ name, email, message }),
			});

			const data = await res.json();

			if (data.success) {
				setFormState("success");
			} else {
				setErrorMessage(data.error ?? "Something went wrong. Please try again.");
				setFormState("error");
			}
		} catch {
			setErrorMessage("Network error. Please check your connection and try again.");
			setFormState("error");
		}
	}

	if (formState === "success") {
		return (
			<div className="w-90vw md:max-w-2xl mx-auto p-4 md:p-6 mt-24 md:mt-32 shadow-lg rounded-lg bg-gray-100 dark:bg-gray-800 space-y-4 border-2 border-secondary text-center">
				<p className="text-lg font-semibold text-secondary">Message sent! ✉️</p>
				<p className="text-sm text-gray-600 dark:text-gray-400">Thanks for reaching out. We'll get back to you soon.</p>
				<button
					onClick={() => {
						setFormState("idle");
						setName("");
						setEmail("");
						setMessage("");
					}}
					className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
				>
					Send another message
				</button>
			</div>
		);
	}

	return (
		<form
			onSubmit={handleSubmit}
			className="w-90vw md:max-w-2xl mx-auto p-4 md:p-6 mt-24 md:mt-32 shadow-lg rounded-lg bg-gray-100 dark:bg-gray-800 space-y-4 border-2 border-secondary"
		>
			<div>
				<label htmlFor="name" className="block text-sm font-medium text-secondary">Name:</label>
				<input
					type="text"
					id="name"
					name="name"
					required
					value={name}
					onChange={(e) => setName(e.target.value)}
					disabled={formState === "loading"}
					className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm disabled:opacity-50"
				/>
			</div>
			<div>
				<label htmlFor="email" className="block text-sm font-medium text-secondary">Email:</label>
				<input
					type="email"
					id="email"
					name="email"
					required
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					disabled={formState === "loading"}
					className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm disabled:opacity-50"
				/>
			</div>
			<div>
				<label htmlFor="message" className="block text-sm font-medium text-secondary">Message:</label>
				<textarea
					id="message"
					name="message"
					required
					value={message}
					onChange={(e) => setMessage(e.target.value)}
					disabled={formState === "loading"}
					className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm disabled:opacity-50"
					rows={8}
				/>
			</div>
			{formState === "error" && (
				<p className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>
			)}
			<button
				type="submit"
				disabled={formState === "loading"}
				className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-60 disabled:cursor-not-allowed"
			>
				{formState === "loading" ? "Sending…" : "Send"}
			</button>
		</form>
	);
}
