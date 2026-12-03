import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getCouriers, createCourier, updateCourier, deleteCourier } from "../services/courierService";
import CourierCard from "../components/CourierCard";
import CourierFormDialog from "../components/CourierFormDialog";
import ConfirmDialog from "../components/ConfirmDialog";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import AddIcon from "@mui/icons-material/Add";

export default function CouriersPage() {
  const {t} = useTranslation()

  const [couriers, setCouriers] = useState([])

  const [loading, setLoading] = useState(true)

  const [pageError, setPageError] = useState(null)


  const [formOpen, setFormOpen] = useState(false)

  const [editingCourier, setEditingCourier] = useState(null)

  const [formLoading, setFormLoading] = useState(false)

  const [formError, setFormError] = useState(null)


  const [deleteTarget, setDeleteTarget] = useState(null)

  const [deleteLoading, setDeleteLoading] = useState(false)


  const getErrorMessage = (err) => {
    const status = err.response?.status
    if (status === 400) return err.response?.data?.message || t("errors.badRequest")
    if (status === 404) return t("errors.notFound")
    return t("errors.serverError")
  }


  const fetchCouriers = async () => {
    try {
      setLoading(true)
      const res = await getCouriers()
      const list = Array.isArray(res.data) ? res.data : res.data.couriers || res.data.data || [];

      setCouriers(list)
      setPageError(null)
    } catch (err) {
      setPageError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    fetchCouriers()
  }, [])

  const handleOpenCreate = () => {
    setEditingCourier(null)
    setFormError(null)
    setFormOpen(true)
  }

  const handleOpenEdit = (courier) => {
    setEditingCourier(courier)
    setFormError(null)
    setFormOpen(true)
  }

  const handleFormSubmit = async (formData) => {
    try {
      setFormLoading(true)
      setFormError(null)

      if (editingCourier) {
        await updateCourier(editingCourier._id,formData)
      } else {
        await createCourier(formData)
      }

      await fetchCouriers()
      setFormOpen(false)
    } catch (err) {
      setFormError(getErrorMessage(err))
    } finally {
      setFormLoading(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return

    try {
      setDeleteLoading(true)
      await deleteCourier(deleteTarget._id)
      setCouriers((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      setDeleteTarget(null)
    } catch (err) {
      setPageError(getErrorMessage(err))
      setDeleteTarget(null)
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-950">
            {t("couriers.title")}
          </h1>
          <p className="text-zinc-500 text-sm sm:text-base mt-1">
            {t("couriers.subtitle")}
          </p>
        </div>

        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={handleOpenCreate}
          sx={{textTransform: "none",fontWeight: 600,px: 3,py: 1.2,alignSelf: {xs: "stretch", sm: "auto"}}}
        >
          {t("couriers.addBtn")}
        </Button>
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <CircularProgress color="primary" />
        </div>
      )}

      {!loading && pageError && (
        <Alert severity="error" sx={{mb: 4}}>
          {pageError}
        </Alert>
      )}

      {!loading && !pageError && couriers.length === 0 && (
        <div className="bg-white border border-zinc-200 rounded-2xl p-12 text-center text-zinc-500">
          {t("couriers.empty")}
        </div>
      )}

      {!loading && couriers.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {couriers.map((courier) => (
            <CourierCard
              key={courier._id}
              courier={courier}
              onEdit={handleOpenEdit}
              onDelete={(item) => setDeleteTarget(item)}
            />
          ))}
        </div>
      )}



      <CourierFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingCourier}
        loading={formLoading}
        serverError={formError}
      />
      

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        loading={deleteLoading}
      />
    </div>
  )
}
