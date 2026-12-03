import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {getOrders,createOrder,updateOrder,deleteOrder} from "../services/orderService";
import { getCouriers} from "../services/courierService"
import OrderRow from "../components/OrderRow";
import OrderFormDialog from "../components/OrderFormDialog";
import ConfirmDialog from "../components/ConfirmDialog";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import InputAdornment from "@mui/material/InputAdornment";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";

export default function OrdersPage() {
  const {t} = useTranslation()

  const [orders, setOrders] = useState([])

  const [couriers, setCouriers] = useState([])

  const [loading, setLoading] = useState(true)

  const [pageError, setPageError] = useState(null)

  const [searchQuery, setSearchQuery] = useState("")

  const [statusFilter, setStatusFilter] = useState("all")

  
  const [formOpen, setFormOpen] = useState(false)

  const [editingOrder, setEditingOrder] = useState(null)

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

  const fetchAllData = async () => {
    try {
      setLoading(true)
      const [ordersRes, couriersRes] = await Promise.all([
        getOrders(),
        getCouriers()
      ])

      const ordersList = Array.isArray(ordersRes.data)
        ? ordersRes.data
        : ordersRes.data.orders || ordersRes.data.data || []

      const couriersList = Array.isArray(couriersRes.data)
        ? couriersRes.data
        : couriersRes.data.couriers || couriersRes.data.data || []

      setOrders(ordersList)
      setCouriers(couriersList)
      setPageError(null)
    } catch (err) {
      setPageError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAllData()
  }, [])

  
  const filteredOrders = orders.filter((order) => {
    const matchesSearch = (order.customerName || "")
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })


  const handleOpenCreate = () => {
    setEditingOrder(null)
    setFormError(null)
    setFormOpen(true)
  }

  const handleOpenEdit = (order) => {
    setEditingOrder(order)
    setFormError(null) 
    setFormOpen(true)
  }


  const handleFormSubmit = async (formData) => {
    try {
      setFormLoading(true)
      setFormError(null)

      if (editingOrder) {
        await updateOrder(editingOrder._id, formData)
      } else {
        await createOrder(formData)
      }

      await fetchAllData()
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
      await deleteOrder(deleteTarget._id)
      setOrders((prev) => prev.filter((item) => item._id !== deleteTarget._id))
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-950">
            {t("orders.title")}
          </h1>
          <p className="text-zinc-500 text-sm sm:text-base mt-1">
            {t("orders.subtitle")}
          </p>
        </div>

        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon/>}
          onClick={handleOpenCreate}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            px: 3,
            py: 1.2,
            alignSelf: { xs: "stretch", sm: "auto" },
          }}
        >
          {t("orders.addBtn")}
        </Button>
      </div>

      

      <div className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm mb-6 flex flex-col sm:flex-row gap-3">
        <TextField
          size="small"
          placeholder={t("orders.searchPlaceholder")}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{color: "#71717a", fontSize: 20}} />
                </InputAdornment>
              ),
            },
          }}
          sx={{ flex: 1 }}
        />

        <TextField
          select
          size="small"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          sx={{ minWidth: { xs: "100%", sm: 200 } }}
        >
          <MenuItem value="all">{t("orders.filterAll")}</MenuItem>
          <MenuItem value="pending">{t("orders.statuses.pending")}</MenuItem>
          <MenuItem value="on_the_way">{t("orders.statuses.on_the_way")}</MenuItem>
          <MenuItem value="delivered">{t("orders.statuses.delivered")}</MenuItem>
          <MenuItem value="cancelled">{t("orders.statuses.cancelled")}</MenuItem>
        </TextField>
      </div>

      
      {loading && (
        <div className="flex justify-center py-16">
          <CircularProgress color="primary" />
        </div>
      )}

      

      {!loading && pageError && (
        <Alert severity="error" sx={{ mb: 4 }}>
          {pageError}
        </Alert>
      )}

      

      {!loading && !pageError && filteredOrders.length === 0 && (
        <div className="bg-white border border-zinc-200 rounded-2xl p-12 text-center text-zinc-500">
          {t("orders.empty")}
        </div>
      )}

      
      {!loading && filteredOrders.length > 0 && (
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{border: "1px solid #e4e4e7",borderRadius: "16px",overflowX: "auto"}}
        >
          <Table sx={{minWidth: 750}}>
            <TableHead sx={{backgroundColor: "#09090b"}}>
              <TableRow>
                <TableCell sx={{color: "#fafafa", fontWeight: 700}}>
                  {t("orders.customerName")}
                </TableCell>
                <TableCell sx={{color: "#fafafa", fontWeight: 700}}>
                  {t("orders.address")}
                </TableCell>
                <TableCell sx={{color: "#fafafa", fontWeight: 700}}>
                  {t("orders.price")}
                </TableCell>
                <TableCell sx={{color: "#fafafa", fontWeight: 700}}>
                  {t("orders.status")}
                </TableCell>
                <TableCell sx={{color: "#fafafa", fontWeight: 700}}>
                  {t("orders.payment")}
                </TableCell>
                <TableCell sx={{color: "#fafafa", fontWeight: 700}}>
                  {t("orders.courier")}
                </TableCell>
                <TableCell align="right" sx={{color: "#fafafa", fontWeight: 700}}>
                  {t("common.actions")}
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredOrders.map((order) => (
                <OrderRow
                  key={order._id}
                  order={order}
                  onEdit={handleOpenEdit}
                  onDelete={(item) => setDeleteTarget(item)}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      
      <OrderFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingOrder}
        couriers={couriers}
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
