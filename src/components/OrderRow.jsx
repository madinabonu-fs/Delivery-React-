import { useTranslation } from "react-i18next";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";


const STATUS_COLORS = {
    pending: "warning",
    on_the_way: "info",
    delivered: "success",
    cancelled: "error"
}

export default function OrderRow({order,onEdit,onDelete}){
    const {t} = useTranslation()

    const formattedPrice = Number(order.price || 0).toLocaleString("en-US")

    const statusKey = order.status || "pending"
    const statusColor = STATUS_COLORS[statusKey] || "default"

    return(
        <TableRow hover sx={{"&:last-child td, &:last-child th": { border: 0 }}}>
            <TableCell sx={{fontWeight: 600, color: "#09090b"}}>
                {order.customerName}
            </TableCell>

            <TableCell sx={{color: "#52525b", maxWidth:220}}>
                {order.address}
            </TableCell>

            <TableCell sx={{fontWeight: 700, color: "#09090b", whiteSpace: "nowrap"}}>
                {formattedPrice}
            </TableCell>

            <TableCell>
                <Chip
                label={t(`orders.statuses.${statusKey}`)}
                color={statusColor}
                size="small"
                sx={{fontWeight: 600}}
                />
            </TableCell>

            <TableCell>
                <Chip
                label={order.isPaid ? t("orders.paid") : t("orders.unpaid")}
                size="small"
                variant={order.isPaid ? "filled" : "outlined"}
                sx={{
                    fontWeight: 600,
                    backgroundColor: order.isPaid ? "#dcfce7" : "transparent",
                    color: order.isPaid ? "#15803d" : "#71717a",
                    borderColor: order.isPaid ? "transparent" : "#d4d4d8",
                }}
                />
            </TableCell>


            <TableCell>
                {order.courier && typeof order.courier === "object" ? (
                <div>
                    <div className="font-semibold text-zinc-900 text-sm">
                    {order.courier.fullname}
                    </div>
                    <div className="text-xs text-zinc-500">{order.courier.phone}</div>
                </div>
                ) : (
                <span className="text-zinc-400 font-medium"> — </span>
                )}
            </TableCell>


            <TableCell align="right" sx={{whiteSpace: "nowrap"}}>
                <Tooltip title={t("common.edit")}>
                <IconButton
                    size="small"
                    onClick={() => onEdit(order)}
                    sx={{color: "#09090b", mr: 0.5}}
                >
                    <EditIcon fontSize="small" />
                </IconButton>
                </Tooltip>

                <Tooltip title={t("common.delete")}>
                <IconButton
                    size="small"
                    color="error"
                    onClick={() => onDelete(order)}
                >
                    <DeleteIcon fontSize="small" />
                </IconButton>
                </Tooltip>

            </TableCell>


        </TableRow>
    )
}