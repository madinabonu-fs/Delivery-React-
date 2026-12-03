import { useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import LanguageIcon from "@mui/icons-material/Language";


const LANGUAGES = [
    {code: "uz", label: "🇺🇿 O'zbek"},
    {code: "ru", label: "🇷🇺 Русский"},
    {code: "en", label: "🇺🇸 English"},
    {code: "ko", label: "🇰🇷 한국어"},
    {code: "hin", label: "🇮🇳 हिन्दी"}
]


export default function Navbar() {
    const {t, i18n} = useTranslation()
    const [anchorEl, setAnchorEl] = useState(null)

    const currentLang = (i18n.language || "en").toUpperCase()

    const handleLanguageChange = (code) => {
        i18n.changeLanguage(code)
        localStorage.setItem("lang", code)
        setAnchorEl(null)
    }

    return(
        <header className="bg-zinc-950 text-white border-b border-zinc-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/30">
                        <LocalShippingIcon sx={{color:"#ffffff", fontSize: 22}} />


                    </div>
                    <span className="text-xl font-bold tracking-tight">
                        Pink <span className="text-pink-500">Express</span>
                    </span>

                </div>

                <div>
                    <Button 
                        variant="outlined"
                        size="small"
                        startIcon={<LanguageIcon sx={{color: "#ec4899"}} />}
                        onClick={(e) => setAnchorEl(e.currentTarget)}
                        sx={{
                            color: "#fafafa",
                            borderColor: "#27272a",
                            backgroundColor: "#18181b",
                            textTransform: "none",
                            fontWeight: 600,
                            px: 1.8,
                            "&:hover":{
                                borderColor: "#ec4899",
                                backgroundColor:"#27272a"
                            },
                        }}
                        >
                            {currentLang}

                        </Button>


                        <Menu 
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={() => setAnchorEl(null)}>
                                {LANGUAGES.map((lang) => (
                                    <MenuItem
                                        key={lang.code}
                                        selected={i18n.language === lang.code}
                                        onClick={() => handleLanguageChange(lang.code)}
                                    >
                                        {lang.label}
                                    </MenuItem>
                                ))}
                            </Menu>
                </div>

            </div>

        </header>
    )
}