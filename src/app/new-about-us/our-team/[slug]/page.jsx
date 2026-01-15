import AboutUsTeamLayout from "../(components)/AboutUsTeamLayout"; 
import { teamData } from "../(teamdata)/teamData";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Object.keys(teamData).map((slug) => ({
    slug,
  }));
}

export default async function TeamMemberPage({ params }) {
  const { slug } = await params;
  const member = teamData[slug.toLowerCase()];

  if (!member) {
    notFound();
  }
  
  return <AboutUsTeamLayout {...member} />;
}