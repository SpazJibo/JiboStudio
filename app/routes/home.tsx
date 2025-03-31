export default function Home() {
	return (
		<div className="container mx-auto px-4 py-8">
			<section className="flex flex-col md:flex-row items-start">
				<div className="md:w-1/3">
					<img
						src="/images/profile.png"
						alt="Profile"
						className="rounded-lg shadow-lg w-full"
					/>
				</div>
				<div className="md:w-2/3 md:pl-8 mt-6 md:mt-0">
					<h1 className="text-4xl font-bold text-gray-800 mb-4">
						Hi I'm Jibo
					</h1>
					<p className="text-lg text-gray-600 dark:text-white">
						Hello, I'm Jibo! Well my full name is Curtis Gibeaut Jr. Welcome to JiboStudio home of my personal consulting business, and my creative outlet as well. I'm a passionate software developer and software architect, creative thinker, and lifelong learner. I've spent the last 20+ years building software solutions in a number of technologies. My primary passions are around Web, Mobile, Cloud and AI.
					</p>
					<ul className="list-disc pl-5 mt-4 text-lg text-gray-600 dark:text-white">
						<li>I've worked for both small and large organizations like GE Healthcare.</li>
						<li>I've helped transition traditionally hosted solutions to cloud native.</li>
						<li>Technologies I've used include C# .Net, JavaScript/Typescript, React, React Native, Python.</li>
					</ul>
				</div>
			</section>
		</div>
	);
}
