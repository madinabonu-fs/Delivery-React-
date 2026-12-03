import { useTranslation } from "react-i18next";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";


export default function ConfirmDialog({open,onClose,onConfirm,loading}){
    const {t} = useTranslation()

    return(
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
            <DialogTitle sx={{fontWeight:700,color:"#09090b"}}>
                {t("common.deleteTitle")}
            </DialogTitle>

            <DialogContent>
                <DialogContentText sx={{color:"#52525b"}}>
                    {t("common.deleteMessage")}

                </DialogContentText>
            </DialogContent>

            <DialogActions sx={{px:3,pb:2.5}}>
                <Button 
                    onClick={onClose}
                    disabled={loading}
                    sx={{textTransform:"none",color:"#52525b",fontWeight:600}}>
                        {t("common.cancel")}

                    </Button>

                    <Button
                        onClick={onConfirm}
                        variant="contained"
                        color="error"
                        disabled={loading}
                        sx={{textTransform:"none",fontWeight:600}}>
                            {loading ? t("common.saving") : t("common.delete")}
                        </Button>

            </DialogActions>
        </Dialog>
    )
}