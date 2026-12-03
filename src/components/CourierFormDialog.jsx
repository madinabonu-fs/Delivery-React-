import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";


export default function CourierFormDialog({
    open,
    onClose,
    onSubmit,
    initialData,
    loading,
    serverError
}) {
    const {t} = useTranslation()

    const [fullname,setFullname] = useState("")

    const [email,setEmail] = useState("")

    const [phone,setPhone] = useState("")

    const [vehicle,setVehicle] = useState("")

    const [errors,setErrors] = useState({})

    useEffect(() => {
        if(initialData){
            setFullname(initialData.fullname || "")
            setEmail(initialData.email || "")
            setPhone(initialData.phone || "")
            setVehicle(initialData.vehicle || "")
        }else {
            setFullname("")
            setEmail("")
            setPhone("")
            setVehicle("")
        }
        setErrors({})
    },[initialData, open])


    const validate = () => {
        const newErrors = {}
        if(!fullname.trim()) newErrors.fullname = t("validation.required")
        if(!email.trim()) newErrors.email = t("validation.required")
        if(!phone.trim()) newErrors.phone = t("validation.required")
        if(!vehicle.trim()) newErrors.vehicle = t("validation.required")
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0

    }

    const handleFormSubmit = (e) => {
        e.preventDefault()

        if(!validate()) return

        onSubmit({
            fullname: fullname.trim(),
            email: email.trim(),
            phone: phone.trim(),
            vehicle: vehicle.trim()
        })
    }


    return(
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <form onSubmit={handleFormSubmit} noValidate>
                <DialogTitle sx={{fontWeight: 700, color: "#09090b"}}>
                    {initialData ? t("couriers.editTitle") : t("couriers.addTitle")}
                </DialogTitle>

                <DialogContent sx={{display:"flex", flexDirection:"column", gap: 2.5, pt: "12px !important"}}>
                    {serverError && <Alert severity="error">{serverError}</Alert>}


                    <TextField
                        label={t("couriers.fullname")}
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        error={Boolean(errors.fullname)}
                        helperText={errors.fullname}
                        fullWidth
                        required
                    />


                    <TextField
                        label={t("couriers.email")}
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                        fullWidth
                        required
                    />


                    <TextField
                        label={t("couriers.phone")}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        error={Boolean(errors.phone)}
                        helperText={errors.phone}
                        fullWidth
                        required
                    />

                    <TextField
                        label={t("couriers.vehicle")}
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        error={Boolean(errors.vehicle)}
                        helperText={errors.vehicle}
                        fullWidth
                        required
                    />

                </DialogContent>


                <DialogActions sx={{px:3,pb:2.5}}>
                    <Button
                        onClick={onClose}
                        disabled={loading}
                        sx={{textTransform: "none", color: "#52525b",fontWeight: 600}}>
                            {t("common.cancel")}
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        disabled={loading}
                        sx={{textTransform: "none", fontWeight:600, px: 3}}>
                            {loading ? t("common.saving") : t("common.save")}
                        </Button>


                </DialogActions>
            </form>

        </Dialog>
    )
}