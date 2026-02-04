import { createI18n } from "vue-i18n";

const messages = {
    en: {
        nav: {
            hero: "Hero",
            about: "About me",
            skills: "Skills",
            education: "Education",
            experience: "Experience",
            contact: "Contact",
        },
        hero: {
            role: "Software / Web Developer",
            text:
                "I build modern web applications with Vue, Node.js, and a strong focus on usability.",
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
            textSacre: "I gained a broad general education and strong language skills at Sacré Coeur Gymnasium in Vienna."
        },
        experience: {
            title: "Experience",
            textTickTack: "TickTack is a project where I help students study more effectively by improving how they manage and use their study time.",
        },
        contact: {
            title: "Contact me!",
            text: "fell free to reach out",
            message: "Message",
            nameError: "Please provide your name",
            emailError: "Please provide your email address",
            messageError: "Write a Message",
            send: "send message",
        },
    },
    de: {
        nav: {
            hero: "Start",
            about: "Über mich",
            skills: "Skills",
            education: "Ausbildung",
            experience: "Erfahrung",
            contact: "Kontakt",
        },
        hero: {
            role: "Software- / Webentwickler",
            text:
                "Ich entwickle moderne Webanwendungen mit Vue, Node.js und einem starken Fokus auf Benutzerfreundlichkeit.",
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
            textTickTack: "TickTack ist ein Projekt, bei dem ich Schülerinnen und Schüler dabei unterstütze, effektiver zu lernen, indem ich verbessere, wie sie ihre Lernzeit planen, verwalten und nutzen.",
        },
        contact: {
            title: "Kontaktier mich!",
            text: "Meld dich gerne bei mir",
            message: "Nachricht",
            nameError: "bitte gebe deinen Namen an",
            emailError: "bitte gebe deine Email an",
            messageError: "schreibe eine Nachricht",
            send: "Nachricht senden",
        },
    },
};

export default createI18n({
    legacy: false,
    globalInjection: true,
    locale: "en",
    fallbackLocale: "en",
    messages,
});
