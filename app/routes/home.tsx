import type { Route } from "./+types/home";
export function meta({ }: Route.MetaArgs) {
  return [
    { title: "JiboStudio" },
    {
      name: "Cloud, Mobile ,and AI development",
      content: "Welcome to React Router!",
    },
  ];
}

export default function Home() {
  return <div className="pt-8">Home page content goest here</div>;
}
