interface cohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl: string; 
}
    

const myProfile: CohortMember = {
    name: "Phillip",
    location: "Kenya",
    goals: [
        "Master TypeScript",
        "Become a Full Stack Software Engineer",
        "Build real-world applications",
        "Develop useful web applications"
    ],
    githubUrl: "https://github.com/sebitphillip7-cyber"
};


function introduce(member: CohortMember): string {
    return `Hello! My name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}


console.log(introduce(myProfile));
