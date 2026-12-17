
import { useState } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Users,
  CalendarCheck,
  CreditCard,
  BarChart3,
  BookOpen,
  GraduationCap,
  ClipboardList,
  Wallet,
  Bus,
  Bell,
  FileText,
  Smartphone,
} from "lucide-react";

type Product = "mobile" | "school";


const schoolTabs = [
  {
    id: "admin",
    label: "Admin",
    icon: Users,
    stats: [
      { label: "Total students", value: "1,864" },
      { label: "Total staff", value: "126" },
      { label: "Active classes", value: "48" },
    ],
    columns: ["Administrative Area", "Records", "Status", "Updated"],
    rows: [
      ["Student Management", "1,864", "Active", "Today"],
      ["Staff Management", "126", "Active", "Today"],
      ["User & Role Management", "18 roles", "Configured", "Today"],
    ],
  },
  {
    id: "academic",
    label: "Academic",
    icon: GraduationCap,
    stats: [
      { label: "Academic classes", value: "48" },
      { label: "Subjects", value: "32" },
      { label: "Present today", value: "1,712" },
    ],
    columns: ["Academic Activity", "Class / Section", "Records", "Status"],
    rows: [
      ["Student Attendance", "All Classes", "1,712 present", "Recorded"],
      ["Examinations", "Grade 6–10", "6 upcoming", "Scheduled"],
      ["Results & Marksheets", "Grade 8", "24 published", "Available"],
    ],
  },
  {
    id: "fees",
    label: "Fees",
    icon: Wallet,
    stats: [
      { label: "Collected", value: "NPR 42L" },
      { label: "Outstanding", value: "NPR 3.1L" },
      { label: "Collection this month", value: "NPR 12L" },
    ],
    columns: ["Fee Transaction", "Student", "Amount", "Status"],
    rows: [
      ["FEE-8801", "Aarav Shrestha", "NPR 8,500", "Paid"],
      ["FEE-8802", "Nisha Basnet", "NPR 9,200", "Pending"],
      ["FEE-8803", "Kabir Lama", "NPR 7,800", "Paid"],
    ],
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: ClipboardList,
    stats: [
      { label: "Inventory items", value: "1,248" },
      { label: "Purchase requests", value: "08" },
      { label: "Low-stock items", value: "12" },
    ],
    columns: ["Item", "Category", "Available Stock", "Status"],
    rows: [
      ["Exercise Books", "Stationery", "450 units", "In Stock"],
      ["Whiteboard Markers", "Stationery", "18 units", "Low Stock"],
      ["Computer Systems", "Electronics", "32 units", "In Stock"],
    ],
  },
  {
    id: "finance",
    label: "Finance",
    icon: CreditCard,
    stats: [
      { label: "Total income", value: "NPR 48L" },
      { label: "Total expenses", value: "NPR 19L" },
      { label: "Net balance", value: "NPR 29L" },
    ],
    columns: ["Financial Activity", "Reference", "Amount", "Status"],
    rows: [
      ["Fee Collection Posting", "VCH-1001", "NPR 8,500", "Posted"],
      ["Staff Salary Expense", "VCH-1002", "NPR 12L", "Posted"],
      ["Office Supplies", "VCH-1003", "NPR 25,000", "Pending"],
    ],
  },
  {
    id: "operations",
    label: "Operation",
    icon: Bus,
    stats: [
      { label: "Active transport routes", value: "12" },
      { label: "Transport schedules", value: "24" },
      { label: "Pending requests", value: "08" },
    ],
    columns: ["Operational Activity", "Assigned To", "Status", "Updated"],
    rows: [
      ["Transport Route A", "Bus 01", "Active", "Today"],
      ["Transport Route B", "Bus 02", "Active", "Today"],
      ["Maintenance Request", "Facilities", "Pending", "Yesterday"],
    ],
  },
] as const;


const mobileTabs = [
  {
    id: "overview",
    label: "Overview",
    icon: Smartphone,
    stats: [
      { label: "Today's attendance", value: "1,712" },
      { label: "Pending notices", value: "04" },
      { label: "New updates", value: "12" },
    ],
    columns: ["Update", "Category", "Audience", "Status"],
    rows: [
      ["School notice", "Announcement", "All parents", "Published"],
      ["Exam schedule", "Academic", "Grade 8", "Published"],
      ["Fee reminder", "Finance", "Selected", "Sent"],
    ],
  },
  {
    id: "attendance",
    label: "Mark",
    icon: CalendarCheck,
    stats: [
      { label: "Present today", value: "1,712" },
      { label: "Absent today", value: "94" },
      { label: "Attendance rate", value: "91.8%" },
    ],
    columns: ["Student", "Class", "Attendance", "Date"],
    rows: [
      ["Aarav Shrestha", "Grade 8 - A", "Present", "Today"],
      ["Nisha Basnet", "Grade 10 - B", "Present", "Today"],
      ["Kabir Lama", "Grade 6 - C", "Absent", "Today"],
    ],
  },
  {
    id: "academics",
    label: "Academic",
    icon: BookOpen,
    stats: [
      { label: "Upcoming exams", value: "06" },
      { label: "Published results", value: "24" },
      { label: "New assignments", value: "08" },
    ],
    columns: ["Academic update", "Class", "Date", "Status"],
    rows: [
      ["Mathematics exam", "Grade 8", "22 Aug", "Scheduled"],
      ["Science assignment", "Grade 6", "20 Aug", "New"],
      ["English results", "Grade 10", "18 Aug", "Published"],
    ],
  },
  {
    id: "fees",
    label: "Fees",
    icon: CreditCard,
    stats: [
      { label: "Fees collected", value: "NPR 42L" },
      { label: "Outstanding", value: "NPR 3.1L" },
      { label: "Payments today", value: "38" },
    ],
    columns: ["Student", "Fee category", "Amount", "Status"],
    rows: [
      ["Aarav Shrestha", "Tuition Fee", "NPR 8,500", "Paid"],
      ["Nisha Basnet", "Tuition Fee", "NPR 9,200", "Pending"],
      ["Kabir Lama", "Transport Fee", "NPR 2,000", "Paid"],
    ],
  },
  {
    id: "communication",
    label: "Info",
    icon: Bell,
    stats: [
      { label: "Announcements", value: "12" },
      { label: "Notifications", value: "36" },
      { label: "Pending updates", value: "04" },
    ],
    columns: ["Announcement", "Audience", "Date", "Status"],
    rows: [
      ["School closure notice", "All parents", "Today", "Published"],
      ["Parent meeting", "Grade 8", "Tomorrow", "Scheduled"],
      ["Fee payment reminder", "Selected", "Today", "Sent"],
    ],
  },
  {
    id: "documents",
    label: "Docs",
    icon: FileText,
    stats: [
      { label: "Published documents", value: "24" },
      { label: "New documents", value: "06" },
      { label: "Pending updates", value: "02" },
    ],
    columns: ["Document", "Category", "Date", "Status"],
    rows: [
      ["Academic Calendar", "Academic", "01 Aug", "Available"],
      ["Exam Routine", "Examination", "10 Aug", "Available"],
      ["Fee Statement", "Finance", "12 Aug", "Available"],
    ],
  },
] as const;

export function DashboardMockup({
  product,
}: {
  product: Product;
}) {
  const tabs = product === "mobile" ? mobileTabs : schoolTabs;
  const [active, setActive] = useState<string>("overview");

  const activeTab = tabs.some((tab) => tab.id === active)
    ? active
    : "overview";

  return (
    <div className="relative rounded-2xl border bg-card p-4 shadow-2xl shadow-primary/10 ring-1 ring-primary/5">
      <div className="flex items-center justify-between border-b pb-3">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />

          <span className="ml-3 text-xs font-medium text-muted-foreground">
            {product === "mobile" ? "SHAURYA Mobile" : "SHAURYA School"}
            {" · "}
            Dashboard Preview
          </span>
        </div>

        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <BarChart3 className="h-3.5 w-3.5" />
          <span>Preview</span>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActive}
        className="mt-4"
      >
        <TabsList className="grid w-full grid-cols-3 gap-1 bg-secondary/60 sm:grid-cols-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="gap-1.5 text-xs"
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">{tab.label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent
            key={tab.id}
            value={tab.id}
            className="mt-4 space-y-4"
          >
            <div className="grid grid-cols-3 gap-2">
              {tab.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border bg-background/50 p-3"
                >
                  <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                    {stat.label}
                  </div>

                  <div className="mt-1 text-base font-semibold">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full min-w-[420px] text-left text-xs">
                <thead className="bg-secondary/60 text-muted-foreground">
                  <tr>
                    {tab.columns.map((column) => (
                      <th
                        key={column}
                        className="whitespace-nowrap px-3 py-2 font-medium"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {tab.rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="border-t">
                      {row.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className="whitespace-nowrap px-3 py-2"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-brand/10 blur-2xl" />
    </div>
  );
}
