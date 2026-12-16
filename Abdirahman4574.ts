interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Abdirahman Mohamednoor Ibrahim",
  location: "Dagahaley, Dadaab, Kenya",
  goals: [
    "Build strong full-stack software engineering skills",
    "Learn TypeScript and modern web development",
    "Create useful technology solutions for my community",
  ],
  githubUrl: "https://github.com/Abdirahman4574",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}. My goals are to ${member.goals.join(", ")}.${member.githubUrl ? ` You can find me on GitHub at ${member.githubUrl}.` : ""}`;
}

console.log(introduce(member));
