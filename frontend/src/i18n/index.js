import { createI18n } from "vue-i18n";

const messages = {
    en: {
        nav: {
            hero: "Start",
            about: "About me",
            skills: "Skills",
            projects: "Projects",
            education: "Education",
            experience: "Experience",
            contact: "Contact",
        },
        hero: {
            role: "Software / Web Developer",
            contact: "Contact me",
            cv: "Download CV",
            caption: "Web Developer",
        },
        about: {
            title: "About me",
            text: "I'm a web developer and student at HTL Rennweg. I love building clean, modern web interfaces and applications. " +
                "My current focus is on Vue and Node.js, and I enjoy helping students improve how they learn with projects"
        },
        skills: {
            title: "Skills",
            text: "Technologies I use regularly",
        },
        education: {
            title: "Education",
            since: "since",
            from: "from",
            textHTL: "Learning software engineering fundamentals with a strong emphasis on modern web technologies and project-based work.",
            textSacre: "I gained a broad generxal education and strong language skills at Sacré Coeur Gymnasium in Vienna."
        },
        experience: {
            title: "Experience",
            text: "Samariterbund Vienna",
        },
        contact: {
            title: "Contact me!",
            text: "feel free to reach out",
            message: "Message",
            nameError: "Please provide your name",
            emailError: "Please provide your email address",
            messageError: "Write a Message",
            send: "send message",
            alert:"Message succesfully send",
        },
        projects: { description: "A selection of projects showcasing my current skills and focus on clean UI design." },
    },
    de: {
        nav: {
            hero: "Start",
            about: "Über mich",
            skills: "Skills",
            projects: "Projekte",
            education: "Ausbildung",
            experience: "Erfahrung",
            contact: "Kontakt",
        },
        hero: {
            role: "Software- / Webentwickler",
            contact: "Kontaktier mich",
            cv: "Lebenslauf herunterladen",
            caption: "Webentwickler",
        },
        about: {
            title: "Über Mich",
            text: "Ich bin Webentwickler und Schüler an der HTL Rennweg. Ich liebe es, saubere und moderne Weboberflächen sowie Anwendungen zu entwickeln.\n" +
                "Aktuell liegt mein Fokus auf Vue und Node.js, und ich helfe gerne anderen Schülern dabei, ihr Lernen durch Projekte zu verbessern."
        },
        skills: {
            title: "Fähigkeiten",
            text: "Technologie welche ich regelmäßig verwende",
        },
        education: {
            title: "Ausbildung",
            since: "seit",
            from: "von",
            textHTL: "Software-Engineering-Grundlagen lernen – mit starkem Fokus auf moderne Webtechnologien und praxisorientierte Projektarbeit.",
            textSacre: "Ich habe am Gymnasium Sacré Coeur Wien eine breite Allgemeinbildung und starke Sprachkenntnisse erworben."
        },
        experience: {
            title: "Erfahrung",
            text: "Samariterbund Wien",
        },
        contact: {
            title: "Kontaktier mich!",
            text: "Meld dich gerne bei mir",
            message: "Nachricht",
            nameError: "bitte gebe deinen Namen an",
            emailError: "bitte gebe deine Email an",
            messageError: "schreibe eine Nachricht",
            send: "Nachricht senden",
            alert:"Nachricht wurde erfolgreich gesendet",
        },
        projects: { description: "Eine Auswahl an Projekten, die meinen aktuellen Skill-Stand zeigen." },
    },
};

export default createI18n({
    legacy: false,
    globalInjection: true,
    locale: "en",
    fallbackLocale: "en",
    messages,
});
