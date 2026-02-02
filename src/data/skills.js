export const skills = {
    frontend: {
        name: "Frontend Constellation",
        color: "#6c63ff",
        items: ["React", "Three.js", "HTML5", "CSS3", "JavaScript", "Bootstrap"],
    },
    backend: {
        name: "Backend Galaxy",
        color: "#00f5d4",
        items: ["Node.js", "Express.js", "NoSQL", "MongoDB"],
    },
    creative: {
        name: "Creative Nebula",
        color: "#ff006e",
        items: ["Unity Engine", "Blender 3D", "Game Development", "ChatGPT Integration"],
    },
    mobile: {
        name: "Mobile Universe",
        color: "#ffd93d",
        items: ["Flutter", "Dart", "Gemini"],
    },
    tools: {
        name: "Tools Orbit",
        color: "#a8e6cf",
        items: ["Git", "GitHub", "VS Code", "Firebase", "Vibe Coding", "Deepspeek"],
    },
    testing: {
        name: "Quality Assurance",
        color: "#ff6b6b",
        items: ["Black Box Testing"],
    }
};

export const skillsList = Object.values(skills).flatMap(category =>
    category.items.map(skill => ({
        name: skill,
        category: category.name,
        color: category.color,
    }))
);
