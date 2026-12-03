import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";

const ORDER_STATUSES = ["pending", "on_the_way", "delivered", "cancelled"]



export default function OrderFormDialog({
  open,
  onClose,
  onSubmit,
  initialData,
  couriers,
  loading,
  serverError,
}) {
  const {t} = useTranslation();

  const [customerName, setCustomerName] = useState("")

  const [address, setAddress] = useState("")

  const [price, setPrice] = useState("")

  const [status, setStatus] = useState("pending")

  const [isPaid, setIsPaid] = useState(false)

  const [courierId, setCourierId] = useState("")

  const [errors, setErrors] = useState({})


  useEffect(() => {
    if (initialData){
      setCustomerName(initialData.customerName || "")
      setAddress(initialData.address || "")
      setPrice(initialData.price ?? "")
      setStatus(initialData.status || "pending")
      setIsPaid(Boolean(initialData.isPaid))
      

      const existingCourierId =
        initialData.courier && typeof initialData.courier === "object"
          ? initialData.courier._id
          : initialData.courier || ""

      setCourierId(existingCourierId)
    } else {
      setCustomerName("")
      setAddress("")
      setPrice("")
      setStatus("pending")
      setIsPaid(false)
      setCourierId("")
    }
    setErrors({})
  },[initialData, open])

  
  const validate = () => {
    const newErrors = {}
    if (!customerName.trim()) {
      newErrors.customerName = t("validation.required")
    }
    if (!address.trim()) {
      newErrors.address = t("validation.required")
    }
    if (price === "" || Number(price) <= 0) {
      newErrors.price = t("validation.pricePositive")
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }


  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return


    onSubmit({
      customerName: customerName.trim(),
      address: address.trim(),
      price: Number(price),
      status,
      isPaid,
      courier: courierId || null,
    })
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleFormSubmit} noValidate>
        <DialogTitle sx={{fontWeight: 700, color: "#09090b"}}>
          {initialData ? t("orders.editTitle") : t("orders.addTitle")}
        </DialogTitle>

        <DialogContent
          sx={{display: "flex",flexDirection: "column",gap: 2.5,pt: "12px !important"}}
        >
          {serverError && <Alert severity="error">{serverError}</Alert>}

          <TextField
            label={t("orders.customerName")}
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            error={Boolean(errors.customerName)}
            helperText={errors.customerName}
            fullWidth
            required
          />


          <TextField
            label={t("orders.address")}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            error={Boolean(errors.address)}
            helperText={errors.address}
            fullWidth
            required
          />

          <TextField
            label={t("orders.price")}
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            error={Boolean(errors.price)}
            helperText={errors.price}
            slotProps={{ htmlInput: { min: 1 } }}
            fullWidth
            required
          />

          
          <TextField
            select
            label={t("orders.status")}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            fullWidth
          >
            {ORDER_STATUSES.map((st) => (
              <MenuItem key={st} value={st}>
                {t(`orders.statuses.${st}`)}
              </MenuItem>
            ))}
          </TextField>

          
          <TextField
            select
            label={t("orders.courier")}
            value={courierId}
            onChange={(e) => setCourierId(e.target.value)}
            fullWidth
          >
            <MenuItem value="">
              <em>{t("orders.noCourier")}</em>
            </MenuItem>
            {couriers.map((c) => (
              <MenuItem key={c._id} value={c._id}>
                {c.fullname} ({c.phone})
              </MenuItem>
            ))}
          </TextField>

          

          <FormControlLabel
            control={
              <Switch
                checked={isPaid}
                onChange={(e) => setIsPaid(e.target.checked)}
                color="primary"
              />
            }
            label={isPaid ? t("orders.paid") : t("orders.unpaid")}
          />
        </DialogContent>

        <DialogActions sx={{px: 3, pb: 2.5}}>
          <Button
            onClick={onClose}
            disabled={loading}
            sx={{textTransform: "none", color: "#52525b", fontWeight: 600}}
          >
            {t("common.cancel")}
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading}
            sx={{textTransform: "none", fontWeight: 600, px: 3}}
          >
            {loading ? t("common.saving") : t("common.save")}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
