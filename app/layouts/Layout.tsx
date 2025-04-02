import { Outlet } from "react-router";

export default function Layout() {
	return (
		<div className="relative min-h-screen">
			{/* Neon Background with Light Bars */}
			<div className="absolute inset-0 pointer-events-none z-0">
			</div>
			<div
				className="hidden md:block absolute bg-pink-600 blur-xl opacity-20 w-2 md:w-4 lg:w-5 h-[120%] top-10 left-1/4 element1"
			></div>
			<div
				className="hidden md:block absolute bg-blue-600 blur-xl opacity-20 w-2 md:w-4 lg:w-5 h-[120%] bottom-5 right-1/4 element2"
			></div>
			<div
				className="hidden md:block absolute bg-green-600 blur-xl opacity-20 w-2 md:w-4 lg:w-5 h-[120%] top-1/4 right-5 element3"
			></div>

			<div className="relative z-10 mt-16 mb-16 md:mt-20 md:mb-20">
				<Outlet />
			</div>
			{/* Neon Orbs */}
			<div
				className="hidden md:block absolute bg-yellow-500 blur-2xl opacity-30 rounded-full w-16 h-16 top-1/3 left-0 orb1"
			></div>
			<div
				className="hidden md:block absolute bg-purple-500 blur-2xl opacity-30 rounded-full w-20 h-20 bottom-1/4 right-0 orb2"
			></div>
			<div
				className="hidden md:block absolute bg-red-500 blur-2xl opacity-30 rounded-full w-12 h-12 top-0 right-1/4 orb3"
			></div>
		</div>
	);
}
