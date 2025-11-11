import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";

// 1. Define the correct interface for an Order
interface Order {
  orderId: string; // e.g., "BMS-12345"
  customerEmail: string;
  total: string; // Price as a string
  status: "Delivered" | "Pending" | "Canceled";
  date: string;
  // 'image' is removed, as an order doesn't have one image
}

// 2. Update the table data with realistic grocery orders
const tableData: Order[] = [
  {
    orderId: "BMS-98765",
    customerEmail: "user1@example.com",
    total: "$45.50",
    status: "Delivered",
    date: "2025-11-10",
  },
  {
    orderId: "BMS-98764",
    customerEmail: "user2@example.com",
    total: "$22.00",
    status: "Pending",
    date: "2025-11-10",
  },
  {
    orderId: "BMS-98763",
    customerEmail: "user3@example.com",
    total: "$89.90",
    status: "Delivered",
    date: "2025-11-09",
  },
  {
    orderId: "BMS-98762",
    customerEmail: "user4@example.com",
    total: "$15.20",
    status: "Canceled",
    date: "2025-11-09",
  },
];

export default function RecentOrders() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Recent Orders
          </h3>
        </div>
        {/* ... (Filter/See All buttons remain the same) ... */}
      </div>
      <div className="max-w-full overflow-x-auto">
        <Table>
          {/* 3. Update Table Header */}
          <TableHeader className="border-gray-100 dark:border-gray-800 border-y">
            <TableRow>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Order ID
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Customer
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Date
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Total
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Status
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* 4. Update Table Body to match new data */}
          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {tableData.map((order) => (
              <TableRow key={order.orderId}>
                <TableCell className="py-3">
                  <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {order.orderId}
                  </p>
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {order.customerEmail}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {order.date}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {order.total}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  <Badge
                    size="sm"
                    color={
                      order.status === "Delivered"
                        ? "success"
                        : order.status === "Pending"
                        ? "warning"
                        : "error"
                    }
                  >
                    {order.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}