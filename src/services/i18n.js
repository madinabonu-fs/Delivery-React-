import i18n from "i18next"
import { initReactI18next } from "react-i18next";


import en from "../locales/en/translation.json"
import ru from "../locales/ru/translation.json"
import uz from "../locales/uz/translation.json"
import hin from "../locales/hin/translation.json"
import ko from "../locales/ko/translation.json"


i18n.use(initReactI18next).init({
    resources:{
        en:{translation: en},
        ru:{translation: ru},
        uz:{translation: uz},
        hin:{translation: hin},
        ko:{translation: ko}
    },lng: localStorage.getItem("language") || "en",
    fallbackLng: "en"
})

export default i18n 