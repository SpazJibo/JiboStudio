import { useState, useEffect } from "react";

const Header = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [isDark, setIsDark] = useState(false);
	useEffect(() => {
		if (isDark) {
			document.documentElement.classList.add("dark");
		} else {
			document.documentElement.classList.remove("dark");
		}
	}, [isDark]);

	return (
		<header className="fixed w-full shadow-md z-50 overflow-x-hidden overflow-y-hidden">
			<nav className="bg-gradient-to-r from-primary to-secondary">
				<div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center h-16 md:h-20 overflow-x-hidden overflow-y-hidden">
						{/* Logo */}
						<div className="flex-shrink-0">
							<a href="/">
								<img src="/images/JiboStudioText.png" alt="JiboStudio Logo" className="h-16 w-auto" />
							</a>
						</div>

						{/* Desktop Navigation */}
						<div className="hidden md:block">
							<div className="ml-10 flex items-baseline space-x-8">
								<a
									href="/"
									className="text-white hover:text-tertiary hover:underline px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
								>
									Home
								</a>
								<a
									href="/dade"
									className="text-white hover:text-tertiary hover:underline px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
								>
									Dade
								</a>
								<a
									href="/blog"
									className="text-white hover:text-tertiary hover:underline px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
								>
									Blog
								</a>
								<a
									href="/contact"
									className="text-white hover:text-tertiary hover:underline px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
								>
									Contact
								</a>
								<a
									href="/dade"
									className="text-white hover:text-tertiary hover:underline px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
								>
									Dade
								</a>
							</div>
						</div>

						{/* Mobile Menu Button */}
						<div className="md:hidden">
							<button
								onClick={() => setIsOpen(!isOpen)}
								type="button"
								className="bg-primary inline-flex items-center justify-center p-2 rounded-md text-white hover:text-tertiary hover:bg-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-tertiary"
								aria-controls="mobile-menu"
								aria-expanded={isOpen}
							>
								<span className="sr-only">Open main menu</span>
								{isOpen ? (
									// Icon for closing menu (an "X")
									<svg
										className="block h-6 w-6"
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
										aria-hidden="true"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M6 18L18 6M6 6l12 12"
										/>
									</svg>
								) : (
									// Icon for opening menu (hamburger)
									<svg
										className="block h-6 w-6"
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
										aria-hidden="true"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M4 6h16M4 12h16M4 18h16"
										/>
									</svg>
								)}
							</button>
						</div>
					</div>
				</div>

				{/* Mobile Navigation */}
				{isOpen && (
					<div className="md:hidden" id="mobile-menu">
						<div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
							<a
								href="/"
								className="block text-white hover:text-tertiary hover:underline px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
							>
								Home
							</a>
							<a
								href="/dade"
								className="block text-white hover:text-tertiary hover:underline px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
							>
								Dade
							</a>
							<a
								href="/blog"
								className="block text-white hover:text-tertiary hover:underline px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
							>
								Blog
							</a>
							<a
								href="/contact"
								className="block text-white hover:text-tertiary hover:underline px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
							>
								Contact
							</a>
							<a
								href="/dade"
								className="block text-white hover:text-tertiary hover:underline px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
							>
								Dade
							</a>
						</div>
					</div>
				)}
			</nav>
		</header>
	);
};

export default Header;
