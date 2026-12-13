
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./Layout/MainLayout/MainLayout";
import Dashboard from "./Pages/Dashboard/Dashboard";

// AUTHENTICATION
import Login from "./Components/Login/Login";
import ProtectedRoutes from "./Components/ProtectedRoutes/ProtectedRoutes";

// STUDENTS
import StudentAdmission from "./Components/StudentAdmission/StudentAdmission";
import UploadPicture from "./Components/UploadPicture/UploadPicture";
import BulkAdmission from "./Components/BulkAdmission/BulkAdmission";
import StudentList from "./Components/StudentList/StudentList";
import SubjectWiseReport from "./Components/SubjectWiseReport/SubjectWiseReport";
import AcademicpromotionMain from "./Components/AcademicpromotionMain/AcademicpromotionMain";
import SiblingrecordsMain from "./Components/SiblingrecordsMain/SiblingrecordsMain";
import Birthdate from "./Components/Birthdate/Birthdate";
import Ageanalysis from "./Components/Ageanalysis/Ageanalysis";
import PTMreport from "./Components/PTMreport/PTMreport";
import Underrustication from "./Components/Underrustication/Underrustication";
import Tcmanagement from "./Components/Tcmanagement/Tcmanagement";
import Rtemanagement from "./Components/Rtemanagement/Rtemanagement";
import Deactivatestudent from "./Components/Deactivatestudent/Deactivatestudent";
import Removedstudent from "./Components/Removedstudent/Removedstudent";
import AttendanceReport from "./Components/AttendanceReport/AttendanceReport";
import CetegoryAnalytics from "./Components/CetegoryAnalytics/CetegoryAnalytics";
import Certificate from "./Components/Certificate/Certificate";
import ClassWiseReport from "./Components/ClassWiseReport/ClassWiseReport";
import SRList from "./Components/SRList/SRList";
import IdCard from "./Components/IdCard/IdCard";
import ManageSR from "./Components/ManageSR/ManageSR";
import AttendanceEntry from "./Components/AttendanceEntry/AttendanceEntry";
import Customreport from "./Components/Customreport/Customreport";

// FEES
import Feescollection from "./Components/Feescollection/Feescollection";
import Collectionlist from "./Components/Collectionlist/Collectionlist";
import Collectionreport from "./Components/Collectionreport/Collectionreport";
import Collectiondatewise from "./Components/collectiondatewise/collectiondatewise";
import Onlinetransaction from "./Components/Onlinetransaction/Onlinetransaction";
import Duefeesreport from "./Components/Duefeesreport/Duefeesreport";
import Chequetracking from "./Components/Chequetracking/Chequetracking";
import Collectionsummery from "./Components/Collectionsummery/Collectionsummery";
import Siblingsummery from "./Components/Siblingsummery/Siblingsummery";
import Discountrequest from "./Components/Discountrequest/Discountrequest";
import Cirtificateclearance from "./Components/Cirtificateclearance/Cirtificateclearance";
import Previousdues from "./Components/Previousdues/Previousdues";
import Deletefees from "./Components/Deletefees/Deletefees";
import Fees from "./Pages/Fees/Fees";

// EXAM
import Studentdashboard from "./Components/Studentdashboard/Studentdashboard";
import Examdashboard from "./Components/Examdashboard/Examdashboard";
import Createexam from "./Components/Createexam/Createexam";
import Assignmark from "./Components/Assignmark/Assignmark";
import Resultstructure from "./Components/Resultstructure/Resultstructure";
import Rollno from "./Components/Rollno/Rollno";
import Rollnolist from "./Components/Rollnolist/Rollnolist";
import Admitcard from "./Components/Admitcard/Admitcard";
import Marksentry from "./Components/Marksentry/Marksentry";
import Rankreport from "./Components/Rankreport/Rankreport";
import Publishmarkshit from "./Components/Publishmarkshit/Publishmarkshit";
import Marksheet from "./Components/Marksheet/Marksheet";
import Reportsection from "./Components/Reportsection/Reportsection";
import Bulkmessage from "./Components/Bulkmessage/Bulkmessage";
import Yearattendance from "./Components/Yearattendance/Yearattendance";
import Classwiseday from "./Components/Classwiseday/Classwiseday";
import Coscholastic from "./Components/Coscholastic/Coscholastic";

// TRANSPORT
import Transportdashboard from "./Components/Transportdashboard/Transportdashboard";
import Pickuppoint from "./Components/Pickuppoint/Pickuppoint";
import Drivermanagement from "./Components/Drivermanagement/Drivermanagement";
import VehicleRecords from "./Components/VehicleRecords/VehicleRecords";
import Routemanagement from "./Components/Routemanagement/Routemanagement";
import Transportfeehead from "./Components/Transportfeehead/Transportfeehead";
import Feestructure from "./Components/Feestructure/Feestructure";
import StudentRegistration from "./Components/StudentRegistration/StudentRegistration";
import BulkEnrollment from "./Components/Bulkenrollment/Bulkenrollment";
import Fuelmanagement from "./Components/Fuelmanagement/Fuelmanagement";
import Routeanalysis from "./Components/Routeanalysis/Routeanalysis";

// ACCOUNTS
import Income from "./Components/Income/Income";
import Acountdashboard from "./Components/Acountdashboard/Acountdashboard";
import Ledgercreation from "./Components/Ledgercreation/Ledgercreation";
import Expences from "./Components/Expences/Expences";
import Paymentvoucher from "./Components/Paymentvoucher/Paymentvoucher";
import Statement from "./Components/Statement/Statement";
import Expensereport from "./Components/Expensereport/Expensereport";
import Banktransaction from "./Components/Banktransaction/Banktransaction";
import Daybook from "./Components/Daybook/Daybook";
import Cashbook from "./Components/Cashbook/Cashbook";
import Generalvoucher from "./Components/Generalvoucher/Generalvoucher";
import Receiptvoucher from "./Components/Receiptvoucher/Receiptvoucher";

// LIBRARY
import Librarydashboard from "./Components/Librarydashboard/Librarydashboard";
import Journeytype from "./Components/Journeytype/Journeytype";
import Catalog from "./Components/Catalog/Catalog";
import Bookvendor from "./Components/Bookvendor/Bookvendor";
import Stockentry from "./Components/Stockentry/Stockentry";
import Accession from "./Components/Accession/Accession";
import Bookissue from "./Components/Bookissue/Bookissue";
import Bookreturn from "./Components/Bookreturn/Bookreturn";
import Currentstock from "./Components/Currentstock/Currentstock";
import Searchbook from "./Components/Searchbook/Searchbook";
import Librarycard from "./Components/Librarycard/Librarycard";

// EMPLOYEE
import EmployeeList from "./Components/Employeelist/Employeelist";
import Attendancentry from "./Components/Attendancentry/Attendancentry";
import Attendancesheet from "./Components/Attendancesheet/Attendancesheet";
import Advancepayment from "./Components/Advancepayment/Advancepayment";
import Generatesalary from "./Components/Generatesalary/Generatesalary";
import Paysalary from "./Components/Paysalary/Paysalary";
import Salarystatement from "./Components/Salarystatement/Salarystatement";
import LeaveManagement from "./Components/LeaveManagement/LeaveManagement";
import Designation from "./Components/Designation/Designation";
import Settings from "./Components/Settings/Settings";

// ADMIN
import AdminDashboard from "./Components/Admindashboard/Admindashboard";
import UserList from "./Components/UserList/UserList";
import Role from "./Components/Role/Role";
import Holiday from "./Components/Holiday/Holiday";
import Messageservice from "./Components/Messageservice/Messageservice";
import Adminbulkmessage from "./Components/Adminbulkmessage/Adminbulkmessage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC LOGIN ROUTE */}
        <Route path="/login" element={<Login />} />

        {/* ALL SCHOOL DASHBOARD ROUTES ARE PROTECTED */}
        <Route element={<ProtectedRoutes />}>

          <Route path="/" element={<MainLayout />}>

            {/* DASHBOARD */}
            <Route path="Dashboard" element={<Dashboard />} />

            {/* STUDENTS */}
            <Route path="students/admission" element={<StudentAdmission />} />
            <Route path="students/admission/upload-picture" element={<UploadPicture />} />
            <Route path="students/admission/upload-bulk" element={<BulkAdmission />} />
            <Route path="students/list" element={<StudentList />} />
            <Route path="students/subject-report" element={<SubjectWiseReport />} />
            <Route path="students/attendance-entry" element={<AttendanceEntry />} />
            <Route path="students/custom-report" element={<Customreport />} />
            <Route path="students/promotion" element={<AcademicpromotionMain />} />
            <Route path="students/siblings" element={<SiblingrecordsMain />} />
            <Route path="students/birthdays" element={<Birthdate />} />
            <Route path="students/age-analysis" element={<Ageanalysis />} />
            <Route path="students/ptm-report" element={<PTMreport />} />
            <Route path="students/rustication" element={<Underrustication />} />
            <Route path="students/Tc-management" element={<Tcmanagement />} />
            <Route path="students/rte-management" element={<Rtemanagement />} />
            <Route path="students/deactivate" element={<Deactivatestudent />} />
            <Route path="students/removed" element={<Removedstudent />} />
            <Route path="students/attendance-report" element={<AttendanceReport />} />
            <Route path="students/category-analytics" element={<CetegoryAnalytics />} />
            <Route path="students/certificate" element={<Certificate />} />
            <Route path="students/class-report" element={<ClassWiseReport />} />
            <Route path="students/sr-list" element={<SRList />} />
            <Route path="students/id-cards" element={<IdCard />} />
            <Route path="students/manage-sr" element={<ManageSR />} />

            {/* FEES */}
            <Route path="fees/collection" element={<Feescollection />} />
            <Route path="fees/collection-list" element={<Collectionlist />} />
            <Route path="fees/collection-report" element={<Collectionreport />} />
            <Route path="fees/date-wise" element={<Collectiondatewise />} />
            <Route path="fees/online-payments" element={<Onlinetransaction />} />
            <Route path="fees/due-report" element={<Duefeesreport />} />
            <Route path="fees/cheque-tracking" element={<Chequetracking />} />
            <Route path="fees/collection-summary" element={<Collectionsummery />} />
            <Route path="fees/sibling-summary" element={<Siblingsummery />} />
            <Route path="fees/discount-control" element={<Discountrequest />} />
            <Route path="fees/clearance" element={<Cirtificateclearance />} />
            <Route path="fees/previous-dues" element={<Previousdues />} />
            <Route path="fees/delete" element={<Deletefees />} />
            <Route path="fees" element={<Fees />} />

            {/* EXAM */}
            <Route path="students" element={<Studentdashboard />} />
            <Route path="exam" element={<Examdashboard />} />
            <Route path="exam/create" element={<Createexam />} />
            <Route path="exam/assign-marks" element={<Assignmark />} />
            <Route path="exam/result-structure" element={<Resultstructure />} />
            <Route path="exam/roll-number" element={<Rollno />} />
            <Route path="exam/roll-number-list" element={<Rollnolist />} />
            <Route path="exam/admit-card" element={<Admitcard />} />
            <Route path="exam/marks-entry" element={<Marksentry />} />
            <Route path="exam/rank-report" element={<Rankreport />} />
            <Route path="exam/publish" element={<Publishmarkshit />} />
            <Route path="exam/marksheet" element={<Marksheet />} />
            <Route path="exam/report-section" element={<Reportsection />} />
            <Route path="exam/bulk-message" element={<Bulkmessage />} />
            <Route path="exam/year-attendance" element={<Yearattendance />} />
            <Route path="exam/working-days" element={<Classwiseday />} />
            <Route path="exam/co-scholastic" element={<Coscholastic />} />

            {/* TRANSPORT */}
            <Route path="transport" element={<Transportdashboard />} />
            <Route path="transport/pickup-points" element={<Pickuppoint />} />
            <Route path="transport/drivers" element={<Drivermanagement />} />
            <Route path="transport/vehicles" element={<VehicleRecords />} />
            <Route path="transport/routes" element={<Routemanagement />} />
            <Route path="transport/fee-head" element={<Transportfeehead />} />
            <Route path="transport/fee-structure" element={<Feestructure />} />
            <Route path="transport/registration" element={<StudentRegistration />} />
            <Route path="transport/bulk-enrollment" element={<BulkEnrollment />} />
            <Route path="transport/fuel" element={<Fuelmanagement />} />
            <Route path="transport/analytics" element={<Routeanalysis />} />

            {/* ACCOUNTS */}
            <Route path="accounts" element={<Acountdashboard />} />
            <Route path="accounts/income-type" element={<Income />} />
            <Route path="accounts/ledger-creation" element={<Ledgercreation />} />
            <Route path="accounts/expense-type" element={<Expences />} />
            <Route path="accounts/payment-voucher" element={<Paymentvoucher />} />
            <Route path="accounts/statement" element={<Statement />} />
            <Route path="accounts/expense-report" element={<Expensereport />} />
            <Route path="accounts/bank-transaction" element={<Banktransaction />} />
            <Route path="accounts/day-book" element={<Daybook />} />
            <Route path="accounts/cash-book" element={<Cashbook />} />
            <Route path="accounts/general-voucher" element={<Generalvoucher />} />
            <Route path="accounts/receipt-voucher" element={<Receiptvoucher />} />

            {/* LIBRARY */}
            <Route path="library" element={<Librarydashboard />} />
            <Route path="library/book-journal-type" element={<Journeytype />} />
            <Route path="library/catalog" element={<Catalog />} />
            <Route path="library/book-vendor" element={<Bookvendor />} />
            <Route path="library/stock-entry" element={<Stockentry />} />
            <Route path="library/accession" element={<Accession />} />
            <Route path="library/book-issue" element={<Bookissue />} />
            <Route path="library/book-return" element={<Bookreturn />} />
            <Route path="library/current-stock" element={<Currentstock />} />
            <Route path="library/search-book" element={<Searchbook />} />
            <Route path="library/library-card" element={<Librarycard />} />

            {/* EMPLOYEE */}
            <Route path="employee/add" element={<EmployeeList />} />
            <Route path="employee/attendance-report" element={<AttendanceReport />} />
            <Route path="employee/attendance-entry" element={<Attendancentry />} />
            <Route path="employee/attendance-sheet" element={<Attendancesheet />} />
            <Route path="employee/advance-payment" element={<Advancepayment />} />
            <Route path="employee/generate-salary" element={<Generatesalary />} />
            <Route path="employee/pay-salary" element={<Paysalary />} />
            <Route path="employee/salary-statements" element={<Salarystatement />} />
            <Route path="employee/leave-management" element={<LeaveManagement />} />
            <Route path="employee/designation" element={<Designation />} />
            <Route path="employee/Settings" element={<Settings />} />

            {/* ADMIN */}
            <Route path="admin/dashboard" element={<AdminDashboard />} />
            <Route path="admin/users" element={<UserList />} />
            <Route path="admin/roles" element={<Role />} />
            <Route path="admin/holidays" element={<Holiday />} />
            <Route path="admin/message-service" element={<Messageservice />} />
            <Route path="admin/bulk-message" element={<Adminbulkmessage />} />

          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default App;
