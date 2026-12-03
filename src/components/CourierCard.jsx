import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";


export default function CourierCard({courier, onEdit, onDelete}){
    const {t} = useTranslation()

    const initial = courier.fullname ? courier.fullname.charAt(0).toUpperCase() : "C"


    return(
        <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm hover:shadow-md hover:border-pink-300 transition-all flex flex-col  justify-between">
            <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-zinc-950 text-pink-500 font-bold text-lg flex items-center justify-center shrink-0">
                            {initial}

                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-zinc-950 leading-snug">
                                {courier.fullname}

                            </h3>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-pink-600 bg-pink-50 px-2.5 py-0.5 rounded-full mt-1">
                                <DirectionsCarIcon sx={{fontSize:14}}/>
                                {courier.vehicle}

                            </span>
                        </div>

                    </div>

                </div>

                <div className="space-y-2 text-sm text-zinc-600 border-t border-zinc-100 pt-4 mb-5">
                    <div className="flex items-center gap-2.5">
                        <EmailIcon sx={{fontSize:18, color:"#71717a"}}/>
                        <span className="truncate">{courier.email}</span>

                    </div>
                    <div className="flex items-center gap-2.5">
                        <PhoneIcon sx={{fontSize:18, color: "#71717a"}}/>
                        <span>{courier.phone}</span>

                    </div>

                </div>
            </div>

            <Stack direction="row" spacing={1.5}>
                <Button
                   fullWidth
                   variant="outlined"
                   color="secondary"
                   size="small"
                   startIcon={<EditIcon/>}
                   onClick={() => onEdit(courier)}
                   sx={{textTransform:"none",fontWeight: 600}} 
                    >
                        {t("common.edit")}


                    </Button>
                    <Button
                        fullWidth
                        variant="outlined"
                        color="error"
                        size="small"
                        startIcon={<DeleteIcon/>}
                        onClick={() => onDelete(courier)}
                        sx={{textTransform:"none",fontWeight: 600}}

                    >
                            {t("common.delete")}

                    </Button>
            </Stack>

        </div>
    )
}