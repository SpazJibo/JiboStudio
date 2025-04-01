export default function Contact() {
	return (
		<form
			action="mailto:contact@jibostudio.com"
			method="post"
			encType="text/plain"
			className="w-90vw md:max-w-2xl mx-auto p-4 md:p-6 mt-24 md:mt-32 shadow-lg rounded-lg bg-gray-100 dark:bg-gray-800 space-y-4 border-2 border-secondary"
		>
			<div>
				<label htmlFor="name" className="block text-sm font-medium text-secondary">Name:</label>
				<input
					type="text"
					id="name"
					name="name"
					required
					className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm"
				/>
			</div>
			<div>
				<label htmlFor="email" className="block text-sm font-medium text-secondary">Email:</label>
				<input
					type="email"
					id="email"
					name="email"
					required
					className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm"
				/>
			</div>
			<div>
				<label htmlFor="message" className="block text-sm font-medium text-secondary">Message:</label>
				<textarea
					id="message"
					name="message"
					required
					className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm"
					rows={8}
				></textarea>
			</div>
			<button
				type="submit"
				className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
			>
				Send
			</button>
		</form>
	)
}
