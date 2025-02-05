import fs from "fs";
import matter from "gray-matter";
import { Link } from "react-router";

export async function loader() {
  const files = fs.readdirSync("./app/routes/blog/");

  const blogs = files.map((file) =>
    matter(fs.readFileSync("./app/routes/blog/" + file))
  );
  console.log("!!! files: ", files);
  console.log("!!! blogs: ", blogs);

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
