import Link from "next/link";
import { teamData } from "./new-about-us/our-team/(teamdata)/teamData";

export default function Home() {
  return (
    <main className="p-10 text-center">
      <h1 className="text-4xl font-bold">Welcome to IDfy</h1>
      <p className="mt-4">Meet our team:</p>
      <div className="flex gap-4 justify-center mt-6">
        {Object.keys(teamData).map((slug) => (
          <Link key={slug} href={`/new-about-us/our-team/${slug}`} className="text-blue-600 underline capitalize">
            {slug.replace('-', ' ')}
          </Link>
        ))}
      </div>
    </main>
  );
}