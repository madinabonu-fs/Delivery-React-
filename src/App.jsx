import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "./components/Navbar";
import CouriersPage from "./pages/CouriersPage";
import OrdersPage from "./pages/OrdersPage";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import Inventory2Icon from "@mui/icons-material/Inventory2";


function App(){
  const {t} = useTranslation()
  const [activeTab, setActiveTab] = useState("couriers")

  return(
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-950 font-sans">
      <Navbar/>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl border border-zinc-200 px-4 mb-8 shadow-sm">
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            textColor="primary"
            indicatorColor="primary">

            <Tab
              value="couriers"
              icon={<PeopleAltIcon fontSize="small" />}
              iconPosition="start"
              label={t("tabs.couriers")}
              sx={{textTransform:"none", fontWeight:700, fontSize: "15px"}}
            />

            <Tab
              value="orders"
              icon={<Inventory2Icon fontSize="small"/>}
              iconPosition="start"
              label={t("tabs.orders")}
              sx={{textTransform: "none", fontWeight: 700, fontSize: "15px"}}
            />



          </Tabs>

        </div>

        {activeTab === "couriers" ? <CouriersPage/> : <OrdersPage/>}

      </main>

    </div>
  )
}

export default App