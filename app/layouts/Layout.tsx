import { Outlet } from "react-router";

export default function Layout() {
	return (
		<div className="relative min-h-screen">
			{/* Neon Background with Light Bars */}
			<div className="absolute inset-0 pointer-events-none z-0">
			</div>
			<div
				className="hidden md:block absolute bg-pink-500 blur-xl opacity-20 element1 w-1 md:w-2 lg:w-3 h-4/5 top-10 left-1/4 transform rotate-15 animate-neonMove1"
			></div>
			<div
				className="hidden md:block absolute bg-blue-500 blur-xl opacity-20 element2 w-1 md:w-2 lg:w-3 h-9/10 bottom-5 right-1/4 transform -rotate-15 animate-neonMove2"
			></div>
			<div
				className="hidden md:block absolute bg-green-500 blur-xl opacity-20 element3 w-1 md:w-2 lg:w-3 h-7/10 top-1/4 right-5 transform rotate-25 animate-neonMove3"
			></div>

			<div className="relative z-10 mt-16 mb-16 md:mt-20 md:mb-20">
				<Outlet />
			</div>
		</div>
	);
}
