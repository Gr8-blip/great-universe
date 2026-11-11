export type Experiment = {
    id: string;
    title: string;
    description: string;
    status: "Experimenting" | "Researching" | "Prototyped" | "Learning"
};


export const experiments: Experiment[] = [
    {
        id: "ai_ml",
        title: "Teaching Machines to Think",
        description:
            "Exploring machine learning, intelligent agents, and what it takes to build AI beyond API calls.",
        status: "Experimenting",
    },
    {
        id: "maths",
        title: "Maths Behind the Magic",
        description:
            "Turning probability, statistics, and mathematical concepts into simulations. Turns out, equations can actually do stuff.",
        status: "Experimenting",
    },
    {
        id: "physics",
        title: "Physics Meets Code",
        description:
            "Exploring the laws of motion, forces, and the universe — and how to recreate them with code.",
        status: "Learning",
    },
    {
        id: "hardware",
        title: "Beyond the Screen",
        description:
            "Exploring how code meets circuits, sensors, and real-world machines. Because apparently making bugs in software wasn't enough. Now they can exist in real life.",
        status: "Researching",
    },

    {
        id: "gamedev",
        title: "Building Digital Worlds",
        description:
            "Next up: exploring game development, physics engines, and bringing mathematical worlds to life.",
        status: "Learning",
    },
];
