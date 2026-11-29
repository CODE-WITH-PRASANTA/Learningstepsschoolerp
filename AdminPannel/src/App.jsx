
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
import AttendanceReport from "./Components/AttendanceReport/AttendanceReport";
import IdCard from "./Components/IdCard/IdCard";
import CustomReport from "./Components/CustomReport/CustomReport";
import CetegoryAnalytics from "./Components/CetegoryAnalytics/CetegoryAnalytics";
import ClassWiseReport from "./Components/ClassWiseReport/ClassWiseReport";
import Certificate from "./Components/Certificate/Certificate";
import ManageSR from "./Components/ManageSR/ManageSR";
import SRList from "./Components/SRList/SRList";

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
          <Route path="/students/attendance-report" element={<AttendanceReport />} />
          <Route path="/students/id-cards" element={<IdCard />} />
          <Route path="/students/custom-report" element={<CustomReport />} />
          <Route path="/students/category-analytics" element={<CetegoryAnalytics />} />
          <Route path="/students/class-report" element={<ClassWiseReport />} />
          <Route path="/students/certificate" element={<Certificate />} />
          <Route path="/students/manage-sr" element={<ManageSR />} />
          <Route path="/students/sr-list" element={<SRList />} />

        </Route>
        
      </Routes>
    </BrowserRouter>
  );
};

export default App;
