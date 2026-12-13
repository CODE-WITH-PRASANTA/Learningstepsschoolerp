
import { useEffect, useRef } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

import {
  FiGrid,
  FiUsers,
  FiCreditCard,
  FiFileText,
  FiTruck,
  FiShield,
  FiX,
  FiUserPlus,
  FiList,
  FiBookOpen,
  FiCheckSquare,
  FiCalendar,
  FiAward,
  FiPieChart,
  FiLayers,
  FiFolder,
  FiRepeat,
  FiGift,
  FiTrendingUp,
  FiMessageSquare,
  FiUserX,
  FiLogOut,
  FiTrash2,
  FiDollarSign,
  FiClock,
  FiGlobe,
  FiAlertCircle,
  FiCheckCircle,
  FiPercent,
  FiBook,
  FiHash,
  FiEdit3,
  FiBarChart2,
  FiMapPin,
  FiUserCheck,
  FiNavigation,
  FiSliders,
  FiDroplet,
  FiKey,
  FiSend,
  FiHome,
  FiSettings,
  FiClipboard,
  FiArchive,
  FiSearch,
  FiShoppingCart,
  FiBookmark,
  FiBriefcase,
  FiUser,
  FiPrinter,
  FiPackage,
  FiDatabase,
  FiDollarSign as FiRupee,
  FiCalendar as FiDate,
  FiFile,
  FiActivity,
  
  FiMonitor,
  FiPercent as FiDiscount,
  FiList as FiMenuList,
  FiCheckCircle as FiAttendance,
} from "react-icons/fi";

import "./Sidebar.css";

/* =====================================================
   ALL SIDEBAR MODULES
===================================================== */

const MENU_DATA = [

  // DASHBOARD
  {
    key: "dashboard",
    label: "Dashboard",
    path: "/Dashboard",
    icon: FiGrid,
    items: [],
  },

  // STUDENTS
  {
    key: "students",
    label: "Students",
    path: "/students",
    icon: FiUsers,
    items: [
      { label: "Student Dashboard", icon: FiGrid, path: "/students" },
      { label: "All Students", icon: FiUsers, path: "/students/list" },
      { label: "Student Admission", icon: FiUserPlus, path: "/students/admission" },
      { label: "Subject Wise Report", icon: FiBookOpen, path: "/students/subject-report" },
      { label: "Attendance Entry", icon: FiCheckSquare, path: "/students/attendance-entry" },
      { label: "Attendance Report", icon: FiCalendar, path: "/students/attendance-report" },
      { label: "Identity Cards", icon: FiCreditCard, path: "/students/id-cards" },
      { label: "Custom Report", icon: FiFileText, path: "/students/custom-report" },
      { label: "Category Analytics", icon: FiPieChart, path: "/students/category-analytics" },
      { label: "Class Wise Report", icon: FiLayers, path: "/students/class-report" },
      { label: "Certificate", icon: FiAward, path: "/students/certificate" },
      { label: "Manage SR", icon: FiFolder, path: "/students/manage-sr" },
      { label: "SR List", icon: FiList, path: "/students/sr-list" },
      { label: "Academic Promotion", icon: FiRepeat, path: "/students/promotion" },
      { label: "Sibling Records", icon: FiUsers, path: "/students/siblings" },
      { label: "Birthday List", icon: FiGift, path: "/students/birthdays" },
      { label: "Age Analysis", icon: FiTrendingUp, path: "/students/age-analysis" },
      { label: "PTM Report", icon: FiMessageSquare, path: "/students/ptm-report" },
      { label: "Students Under Rustication", icon: FiUserX, path: "/students/rustication" },
      { label: "TC Management", icon: FiLogOut, path: "/students/tc-management" },
      { label: "RTE Management", icon: FiFolder, path: "/students/rte-management" },
      { label: "Deactivate Student", icon: FiUserX, path: "/students/deactivate" },
      { label: "Removed Student Records", icon: FiTrash2, path: "/students/removed" },
    ],
  },

  // FEES
  {
    key: "fees",
    label: "Fees",
    path: "/fees",
    icon: FiCreditCard,
    items: [
      { label: "Fees Dashboard", icon: FiGrid, path: "/fees" },
      { label: "Fee Collection", icon: FiDollarSign, path: "/fees/collection" },
      { label: "Collection List", icon: FiList, path: "/fees/collection-list" },
      { label: "Collection Report", icon: FiCheckCircle, path: "/fees/collection-report" },
      { label: "Collection Date Wise", icon: FiCalendar, path: "/fees/date-wise" },
      { label: "Online Payments", icon: FiGlobe, path: "/fees/online-payments" },
      { label: "Due Fees Report", icon: FiAlertCircle, path: "/fees/due-report" },
      { label: "Cheque Tracking", icon: FiCreditCard, path: "/fees/cheque-tracking" },
      { label: "Sibling Summary", icon: FiUsers, path: "/fees/sibling-summary" },
      { label: "Discount Control", icon: FiPercent, path: "/fees/discount-control" },
      { label: "Clearance Certificate", icon: FiAward, path: "/fees/clearance" },
      { label: "Previous Dues", icon: FiClock, path: "/fees/previous-dues" },
      { label: "Delete Fees", icon: FiTrash2, path: "/fees/delete" },
    ],
  },

  // EXAM
  {
    key: "exam",
    label: "Exam",
    path: "/exam",
    icon: FiFileText,
    items: [
      { label: "Exam Dashboard", icon: FiGrid, path: "/exam" },
      { label: "Create Exam", icon: FiFileText, path: "/exam/create" },
      { label: "Assign Marks", icon: FiCheckSquare, path: "/exam/assign-marks" },
      { label: "Result Structure", icon: FiLayers, path: "/exam/result-structure" },
      { label: "Roll Number", icon: FiHash, path: "/exam/roll-number" },
      { label: "Roll Number List", icon: FiList, path: "/exam/roll-number-list" },
      { label: "Admit Card", icon: FiCreditCard, path: "/exam/admit-card" },
      { label: "Marks Entry", icon: FiEdit3, path: "/exam/marks-entry" },
      { label: "Rank Report", icon: FiAward, path: "/exam/rank-report" },
      { label: "Publish Marksheet", icon: FiCheckCircle, path: "/exam/publish" },
      { label: "Marks Sheet", icon: FiFileText, path: "/exam/marksheet" },
      { label: "Report Section", icon: FiBarChart2, path: "/exam/report-section" },
      { label: "Bulk Message", icon: FiMessageSquare, path: "/exam/bulk-message" },
      { label: "Year Attendance", icon: FiCalendar, path: "/exam/year-attendance" },
      { label: "Class Wise Working Day", icon: FiClock, path: "/exam/working-days" },
      { label: "Co-Scholastic Areas", icon: FiBookOpen, path: "/exam/co-scholastic" },
    ],
  },

  // TRANSPORT
  {
    key: "transport",
    label: "Transport",
    path: "/transport",
    icon: FiTruck,
    items: [
      { label: "Transport Dashboard", icon: FiGrid, path: "/transport" },
      { label: "Pickup Points", icon: FiMapPin, path: "/transport/pickup-points" },
      { label: "Driver Management", icon: FiUserCheck, path: "/transport/drivers" },
      { label: "Vehicle Records", icon: FiTruck, path: "/transport/vehicles" },
      { label: "Route Management", icon: FiNavigation, path: "/transport/routes" },
      { label: "Transport Fee Head", icon: FiList, path: "/transport/fee-head" },
      { label: "Fee Structure", icon: FiSliders, path: "/transport/fee-structure" },
      { label: "Student Registration", icon: FiUserPlus, path: "/transport/registration" },
      { label: "Bulk Enrollment", icon: FiUsers, path: "/transport/bulk-enrollment" },
      { label: "Route Analytics", icon: FiBarChart2, path: "/transport/analytics" },
      { label: "Fuel Management", icon: FiDroplet, path: "/transport/fuel" },
    ],
  },

  // HOSTEL
 

  // ACCOUNTS
  {
    key: "accounts",
    label: "Accounts",
    path: "/accounts",
    icon: FiBriefcase,
    items: [
      { label: "Accounts Dashboard", icon: FiGrid, path: "/accounts" },
      { label: "Income Type", icon: FiTrendingUp, path: "/accounts/income-type" },
      { label: "Ledger Creation", icon: FiUsers, path: "/accounts/ledger-creation" },
      { label: "Expense Type", icon: FiTrendingUp, path: "/accounts/expense-type" },
      { label: "Payment Voucher", icon: FiCreditCard, path: "/accounts/payment-voucher" },
      { label: "Statement", icon: FiFileText, path: "/accounts/statement" },
      { label: "Expense Report", icon: FiFileText, path: "/accounts/expense-report" },
      { label: "Bank Transaction", icon: FiDatabase, path: "/accounts/bank-transaction" },
      { label: "Day Book", icon: FiDate, path: "/accounts/day-book" },
      { label: "Cash Book", icon: FiDollarSign, path: "/accounts/cash-book" },
      { label: "General Voucher", icon: FiFile, path: "/accounts/general-voucher" },
      { label: "Receipt Voucher", icon: FiClipboard, path: "/accounts/receipt-voucher" },
    ],
  },

  // LIBRARY
  {
    key: "library",
    label: "Library",
    path: "/library",
    icon: FiBookOpen,
    items: [
      { label: "Library Dashboard", icon: FiGrid, path: "/library" },
      { label: "Book/Journal Type", icon: FiBookOpen, path: "/library/book-journal-type" },
      { label: "Catalog", icon: FiBook, path: "/library/catalog" },
      { label: "Book Vendor", icon: FiBriefcase, path: "/library/book-vendor" },
      { label: "Stock Entry", icon: FiShoppingCart, path: "/library/stock-entry" },
      { label: "Accession", icon: FiHash, path: "/library/accession" },
      { label: "Book Issue", icon: FiBookmark, path: "/library/book-issue" },
      { label: "Book Return", icon: FiRepeat, path: "/library/book-return" },
      { label: "Current Stock", icon: FiArchive, path: "/library/current-stock" },
      { label: "Search Book", icon: FiSearch, path: "/library/search-book" },
      { label: "Library Card", icon: FiCreditCard, path: "/library/library-card" },
    ],
  },

  // EMPLOYEE
  {
    key: "employee",
    label: "Employee",
    path: "/employee/add",
    icon: FiUsers,
    items: [
      
      { label: "Add Employee", icon: FiUsers, path: "/employee/add" },
      { label: "Attendance Entry", icon: FiCheckSquare, path: "/employee/attendance-entry" },
      { label: "Attendance Report", icon: FiActivity, path: "/employee/attendance-report" },
      { label: "Attendance Sheet", icon: FiClipboard, path: "/employee/attendance-sheet" },
      { label: "Advance Payment", icon: FiCreditCard, path: "/employee/advance-payment" },
      { label: "Generate Salary", icon: FiDollarSign, path: "/employee/generate-salary" },
      { label: "Pay Salary", icon: FiRupee, path: "/employee/pay-salary" },
      { label: "Salary Statements", icon: FiFileText, path: "/employee/salary-statements" },
      { label: "Leave Management", icon: FiUser, path: "/employee/leave-management" },
      { label: "Designation", icon: FiBriefcase, path: "/employee/designation" },
      { label: "Settings", icon: FiSettings, path: "/employee/settings" },
    ],
  },

  // ADMIN
  {
    key: "admin",
    label: "Admin",
    path: "/admin/dashboard",
    icon: FiShield,
    items: [
{
  label: "Admin Dashboard",
  icon: FiGrid,
  path: "/admin/dashboard",
},      { label: "Users List", icon: FiUsers, path: "/admin/users" },
      { label: "Roles", icon: FiKey, path: "/admin/roles" },
      { label: "Holiday List", icon: FiCalendar, path: "/admin/holidays" },
      { label: "Message Service", icon: FiMessageSquare, path: "/admin/message-service" },
      { label: "Bulk Message", icon: FiSend, path: "/admin/bulk-message" },
    ],
  },
];

/* =====================================================
   PATH MATCHING
===================================================== */

const matchesPath = (itemPath, pathname) => {
  if (itemPath === "/") return pathname === "/";
  return pathname === itemPath || pathname.startsWith(itemPath + "/");
};

/* =====================================================
   SIDEBAR COMPONENT
===================================================== */

const Sidebar = ({
  activeMenu,
  onMenuSelect,
  onCloseDrawer,
  isMobileOpen,
  onCloseMobile,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const didAutoOpen = useRef(false);

  const routeCategory = MENU_DATA.find((menu) =>
    matchesPath(menu.path, location.pathname)
  );

  const selectedCategory =
    MENU_DATA.find((menu) => menu.key === activeMenu) || null;

  const highlightKey = selectedCategory?.key || routeCategory?.key || null;

  // Automatically open the current module when the page loads.
  useEffect(() => {
    if (didAutoOpen.current) return;

    didAutoOpen.current = true;

    if (!activeMenu && routeCategory && window.innerWidth > 768) {
      onMenuSelect?.(routeCategory.key);
    }
  }, [activeMenu, routeCategory, onMenuSelect]);

  // Clicking a main module opens its submenu and navigates to dashboard.
  const handleMainMenuClick = (menu) => {
    onMenuSelect?.(menu.key);
    navigate(menu.path);
  };

  // Close submenu.
  const handleCloseDrawer = () => {
    onMenuSelect?.(null);
    onCloseDrawer?.();
  };

  // Close mobile sidebar after selecting a submenu.
  const handleSubItemClick = () => {
    if (window.innerWidth <= 768) {
      onCloseMobile?.();
    }
  };

  return (
    <aside
      className={`Sidebar ${
        isMobileOpen ? "Sidebar--mobileOpen" : ""
      }`}
    >
      {/* MAIN MODULE RAIL */}
      <nav className="Sidebar-rail" aria-label="Main Modules">
        <ul className="Sidebar-railList">
          {MENU_DATA.map((menu) => {
            const IconComponent = menu.icon;
            const isActive = highlightKey === menu.key;

            return (
              <li key={menu.key} className="Sidebar-railItem">
                <button
                  type="button"
                  className={`Sidebar-railBtn ${
                    isActive ? "Sidebar-railBtn--active" : ""
                  }`}
                  onClick={() => handleMainMenuClick(menu)}
                  aria-pressed={isActive}
                  title={menu.label}
                >
                  <IconComponent className="Sidebar-railIcon" />
                  <span className="Sidebar-railLabel">
                    {menu.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* SUBMENU DRAWER */}
      <div
        className={`Sidebar-drawer ${
          selectedCategory ? "Sidebar-drawer--open" : ""
        }`}
        aria-hidden={!selectedCategory}
      >
        {selectedCategory && (
          <div className="Sidebar-drawerInner">
            <div className="Sidebar-drawerHeader">
              <h3 className="Sidebar-drawerTitle">
                {selectedCategory.label}
              </h3>

              <button
                type="button"
                className="Sidebar-closeBtn"
                onClick={handleCloseDrawer}
                aria-label="Close Menu"
                title="Close"
              >
                <FiX size={19} />
              </button>
            </div>

            <ul className="Sidebar-subList">
              {selectedCategory.items.map((sub) => {
                const SubIcon = sub.icon;

                return (
                  <li key={sub.path} className="Sidebar-subItem">
                    <NavLink
                      to={sub.path}
                      end
                      className={({ isActive }) =>
                        `Sidebar-subBtn ${
                          isActive || matchesPath(sub.path, location.pathname)
                            ? "Sidebar-subBtn--active"
                            : ""
                        }`
                      }
                      onClick={handleSubItemClick}
                    >
                      <SubIcon className="Sidebar-subIcon" />
                      <span className="Sidebar-subLabel">
                        {sub.label}
                      </span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
