import fs from "fs";
import matter from "gray-matter";
import { Link } from "react-router";

export async function loader() {
	const blogFiles = import.meta.glob("./blog/*.mdx", { as: "raw" });
	const blogs = await Promise.all(
		Object.values(blogFiles).map(async (getContent) => {
			const content = await getContent();
			return matter(content);
		})
	);
	return blogs;
}

export default function Blog({ loaderData }: any) {
	return (
		<div>
			<h1 className="text-tertiary text-4xl p-2 m-4">Blog</h1>
			<div>
				<ul>
					{loaderData.map((blog: any) => {
						return (
							<li className="block text-xl p-4 bg-gray-100 text-dark m-4 rounded-md">
								<Link
									to={{
										pathname:
											"/blog/" +
											blog?.data?.title?.toLowerCase().replaceAll(" ", "-"),
									}}
									className="text-secondary hover:text-tertiary hover:underline"
								>
									{blog?.data?.title}
								</Link>
								<span className="block text-sm py-1">
									{new Date(blog?.data?.date).toLocaleDateString('en-US', {
										year: 'numeric',
										month: 'long',
										day: 'numeric',
									})}
								</span>
								<span className="block text-sm py-1">
									{blog?.data?.excerpt}
								</span>
							</li>
						);
					})}
				</ul>
			</div>
		</div>
	);
}
