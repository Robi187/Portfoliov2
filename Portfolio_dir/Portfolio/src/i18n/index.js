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
            contact: "Kontakt",
            cv: "Lebenslauf herunterladen",
            caption: "Webentwickler",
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
