import TeamMemberCard from "../components/TeamMemberCard";

const teamMembers = [
  {
    name: "Juliana",
    role: "Create about page",
    imageUrl:
      "https://images.unsplash.com/vector-1740286698380-67774257b976?fm=jpg&q=60&w=400&auto=format&fit=crop",
    imageAlt: "A cartoon fox with orange fur sitting upright",
  },
  {
    name: "Milad",
    role: "App shell and editing",
    imageUrl:
      "https://images.unsplash.com/vector-1740286698448-13e9b06e53d8?fm=jpg&q=60&w=400&auto=format&fit=crop",
    imageAlt: "A cartoon giraffe standing with its tongue out",
  },
  {
    name: "Diego",
    role: "Home and data",
    imageUrl:
      "https://images.unsplash.com/vector-1740286698514-1698dacd7c08?fm=jpg&q=60&w=400&auto=format&fit=crop",
    imageAlt: "A cartoon orange tiger",
  },
];

function AboutPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">About</h1>

      <div className="flex gap-4">
        {teamMembers.map((member) => (
          <TeamMemberCard key={member.name} member={member} />
        ))}
      </div>

      <p className="text-sm mt-4">
        Illustrations by{" "}
        <a href="https://unsplash.com/@thecreativeidea" className="underline">
          The Creative Idea
        </a>{" "}
        on{" "}
        <a href="https://unsplash.com/illustrations" className="underline">
          Unsplash
        </a>
      </p>
    </div>
  );
}

export default AboutPage;
