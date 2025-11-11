import EcommerceMetrics from "../../../components/Admin/ecommerce/EcommerceMetrics";
import MonthlySalesChart from "../../../components/Admin/ecommerce/MonthlySalesChart";
import StatisticsChart from "../../../components/Admin/ecommerce/StatisticsChart";
import MonthlyTarget from "../../../components/Admin/ecommerce/MonthlyTarget";
import RecentOrders from "../../../components/Admin/ecommerce/RecentOrders";
// 1. Import your new component
import TopProductsCard from "../../../components/Admin/ecommerce/TopProductsCard";
import PageMeta from "../../../components/Common/PageMeta";

export default function Home() {
  return (
    <>
      <PageMeta
        title="React.js Ecommerce Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Ecommerce Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <EcommerceMetrics />
          <MonthlySalesChart />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <MonthlyTarget />
        </div>

        <div className="col-span-12">
          <StatisticsChart />
        </div>

        <div className="col-span-12 xl:col-span-5">
          {/* 2. Replace DemographicCard with TopProductsCard */}
          <TopProductsCard />
        </div>

        <div className="col-span-12 xl:col-span-7">
          <RecentOrders />
        </div>
      </div>
    </>
  );
}