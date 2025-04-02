import { useState, useEffect } from 'react';

export default function Home() {
	const [transform, setTransform] = useState('');

	useEffect(() => {
		const handleMouseMove = (e: MouseEvent) => {
			const { clientX, clientY, view } = e;
			if (view) {
				const { innerWidth, innerHeight } = view;
				const x = clientX - innerWidth / 2;
				const y = clientY - innerHeight / 2;
				const rotateX = (y / innerHeight) * 30;
				const rotateY = (x / innerWidth) * -30;
				setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
			}
		};

		window.addEventListener('mousemove', handleMouseMove);

		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
		};
	}, []);

	return (
		<div className="container mx-auto px-4 py-8">
			<section className="flex flex-col md:flex-row items-start">
				<div className="md:w-1/3" style={{ transform }}>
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
						Hello, I'm Jibo! Welcome to JiboStudio, the home of my personal consulting business and my creative outlet. I am a digital nomad, software developer/architect, creative thinker, and lifelong learner. I've spent the last 20+ years building software solutions in a variety of technologies. My primary passions are around Web, Mobile, Cloud, and AI.
					</p>
					<p className="text-lg text-gray-600 dark:text-white mt-4">
						As a polyglot developer, I thrive on exploring new languages and frameworks. Recently, I've been delving into the world of Large Language Models (LLMs) and Agentic Workflows, which are reshaping the landscape of AI and automation.
					</p>
					<ul className="list-disc pl-5 mt-4 text-lg text-gray-600 dark:text-white">
						<li>I've worked for both small and large businesses.</li>
						<li>I've helped transition traditionally hosted solutions to cloud-native architectures.</li>
						<li>Technologies I've used include C# .Net, Java, Objective-C, JavaScript/Typescript, React, React Native, Python.</li>
					</ul>
				</div>
			</section>
		</div>
	);
}
