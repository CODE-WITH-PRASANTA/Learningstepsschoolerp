
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./Layout/MainLayout/MainLayout";
import Dashboard from "./Pages/Dashboard/Dashboard";
import StudentAdmission from "./Components/StudentAdmission/StudentAdmission";
import UploadPicture from "./Components/UploadPicture/UploadPicture";
import BulkAdmission from "./Components/BulkAdmission/BulkAdmission";
import StudentList from "./Components/StudentList/StudentList";
import SubjectWiseReport from "./Components/SubjectWiseReport/SubjectWiseReport";
import AttendanceEntry from "./Components/AttendanceEntry/AttendanceEntry";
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

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />

          <Route
            path="students/admission"
            element={<StudentAdmission />}
          />
          <Route path="/students/admission/upload-picture" element={<UploadPicture />} />
          <Route path="/students/admission/upload-bulk" element={<BulkAdmission />} />
          <Route path="/students/list" element={<StudentList />} />
          <Route path="/students/subject-report" element={<SubjectWiseReport />} />
          <Route path="/students/attendance-entry" element={<AttendanceEntry />} />
          <Route path="/students/promotion" element={<AcademicpromotionMain/>} />
          <Route path="/students/siblings" element={<SiblingrecordsMain/>} />
           <Route path="/students/birthdays" element={<Birthdate/>} />
           <Route path="/students/age-analysis" element={<Ageanalysis/>} />
           <Route path="/students/ptm-report" element={<PTMreport/>} />
           <Route path="/students/rustication" element={<Underrustication/>} />
           <Route path="/students/Tc-management" element={<Tcmanagement/>} />
           <Route path="/students/rte-management" element={<Rtemanagement/>} />
           <Route path="/students/deactivate" element={<Deactivatestudent/>} />
           <Route path="/students/removed" element={<Removedstudent/>} />

        </Route>
        
      </Routes>
    </BrowserRouter>
  );
};

export default App;
