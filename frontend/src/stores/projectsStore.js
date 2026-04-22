import { defineStore } from "pinia";
import tickTackImg from "@/img/TickTack.png";


export const useProjectsStore = defineStore("projects", {
    state: () => ({
        projects: [
            {
                id: 1,
                title: "TickTack",
                role: "Developer",
                description:
                    "Ticktack is a simple learning app built with Vue.js that helps users practice questions in an interactive quiz format. It allows users to answer questions, track their progress, and improve their knowledge over time.",
                tech: ["Vue 3", "Node.js", "vue-i18n", "Vuelidate", "Express"],
                github: "https://github.com/Robi187/TickTack",
                live: null,
                image: tickTackImg,
            },
            {
                id: 2,
                title: "LernApp",
                role: "Lead Developer",
                description:
                    "TrackStar is a web application where users can upload, share, and rate beats, samples, and songs. It provides a platform for discovering music and giving feedback within a simple and user-friendly interface.",
                tech: ["Vue 3", "Node.js", "MySQL", "REST API"],
                github: "https://github.com/Robi187/Trackstar",
                live: null,
                image: null,
            },
            {
                id: 3,
                title: "TickTack",
                role: "Developer",
                description:
                    "Ticktack is a simple learning app built with Vue.js that helps users practice questions in an interactive quiz format. It allows users to answer questions, track their progress, and improve their knowledge over time.",
                tech: ["Vue 3", "Node.js", "vue-i18n", "Vuelidate", "Express"],
                github: "https://github.com/Robi187",
                live: null,
                image: tickTackImg,
            },
        ],
    }),
});