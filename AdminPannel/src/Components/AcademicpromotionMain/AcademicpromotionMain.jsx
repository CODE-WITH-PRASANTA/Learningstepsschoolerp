
import React, { useState } from "react";
import {
  GraduationCap,
  UsersRound,
  ArrowLeft,
  CheckCircle2,
  Hourglass,
} from "lucide-react";

import "./AcademicpromotionMain.css";

const AcademicpromotionMain = () => {
  const [screen, setScreen] = useState("home");
  const [promotionType, setPromotionType] = useState("student");

  const [selectedClass, setSelectedClass] = useState("5");
  const [selectedStream, setSelectedStream] = useState("");
  const [selectedSection, setSelectedSection] = useState("");

  const [studentsLoaded, setStudentsLoaded] = useState(false);
  const [message, setMessage] = useState(
    "Please select criteria and get class students first"
  );

  const handlePromotion = (type) => {
    setPromotionType(type);
    setScreen("promotion");
    setStudentsLoaded(false);
    setMessage("Please select criteria and get class students first");
  };

  const handleBack = () => {
    setScreen("home");
  };

  const handleGetStudents = () => {
    if (!selectedClass || !selectedStream || !selectedSection) {
      setMessage("Please select Class, Stream and Section first.");
      setStudentsLoaded(false);
      return;
    }

    setStudentsLoaded(false);
    setMessage(
      "Selection successful. Connect your student API to load the class students."
    );
  };

  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);
    setStudentsLoaded(false);
    setMessage("Please select criteria and get class students first");
  };

  const handleStreamChange = (e) => {
    setSelectedStream(e.target.value);
    setStudentsLoaded(false);
    setMessage("Please select criteria and get class students first");
  };

  const handleSectionChange = (e) => {
    setSelectedSection(e.target.value);
    setStudentsLoaded(false);
    setMessage("Please select criteria and get class students first");
  };

  return (
    <div className="AcademicpromotionMain">

      {/* ================= HOME SCREEN ================= */}

      {screen === "home" && (
        <div className="AcademicpromotionMain__home">

          <div className="AcademicpromotionMain__heading">
            <h1>Promotion Management</h1>
            <p>Select any promotion process to continue</p>
          </div>

          <div className="AcademicpromotionMain__cards">

            {/* STUDENT PROMOTE CARD */}

            <button
              type="button"
              className="AcademicpromotionMain__card AcademicpromotionMain__card--student"
              onClick={() => handlePromotion("student")}
            >
              <div className="AcademicpromotionMain__cardIcon">
                <GraduationCap size={38} strokeWidth={2.2} />
              </div>

              <h2>Student Promote</h2>

              <p>
                Promote class-wise students to the
                <br className="desktop-break" />
                next session quickly and safely.
              </p>
            </button>

            {/* SIBLING PROMOTE CARD */}

            <button
              type="button"
              className="AcademicpromotionMain__card"
              onClick={() => handlePromotion("sibling")}
            >
              <div className="AcademicpromotionMain__cardIcon">
                <UsersRound size={38} strokeWidth={2.2} />
              </div>

              <h2>Sibling Promote</h2>

              <p>
                Transfer your promoted students'
                <br className="desktop-break" />
                siblings automatically to the next
                <br className="desktop-break" />
                session.
              </p>
            </button>

          </div>
        </div>
      )}

      {/* ================= PROMOTION SCREEN ================= */}

      {screen === "promotion" && (
        <div className="AcademicpromotionMain__wrapper">

          {/* TOP HEADER */}

          <div className="AcademicpromotionMain__topbar">

            <button
              type="button"
              className="AcademicpromotionMain__backBtn"
              onClick={handleBack}
            >
              <ArrowLeft size={23} strokeWidth={2.8} />
              <span>Back</span>
            </button>

            <h2>
              {promotionType === "student"
                ? "Student Promotion"
                : "Sibling Promotion"}
            </h2>

          </div>

          {/* ================= STEPPER ================= */}

          <div className="AcademicpromotionMain__stepper">

            <div className="AcademicpromotionMain__step AcademicpromotionMain__step--active">
              <div className="AcademicpromotionMain__stepNumber">1</div>

              <div className="AcademicpromotionMain__stepText">
                <h3>First</h3>
                <p>Select Students</p>
              </div>
            </div>

            <div className="AcademicpromotionMain__stepLine"></div>

            <div className="AcademicpromotionMain__step">
              <div className="AcademicpromotionMain__stepNumber">2</div>

              <div className="AcademicpromotionMain__stepText">
                <h3>Second</h3>
                <p>Fee Options</p>
              </div>
            </div>

            <div className="AcademicpromotionMain__stepLine"></div>

            <div className="AcademicpromotionMain__step">
              <div className="AcademicpromotionMain__stepNumber">3</div>

              <div className="AcademicpromotionMain__stepText">
                <h3>Third</h3>
                <p>Promotion Details</p>
              </div>
            </div>

          </div>

          {/* ================= STUDENT SELECTION ================= */}

          <div className="AcademicpromotionMain__selection">

            <div className="AcademicpromotionMain__selectionHeader">

              <h2>Student Selection</h2>

              {/* STATISTICS */}

              <div className="AcademicpromotionMain__stats">

                <div className="AcademicpromotionMain__stat">
                  <UsersRound size={25} fill="currentColor" />

                  <div>
                    <span>Total</span>
                    <strong>0</strong>
                  </div>
                </div>

                <div className="AcademicpromotionMain__stat">
                  <CheckCircle2 size={25} fill="currentColor" />

                  <div>
                    <span>Promoted</span>
                    <strong>0</strong>
                  </div>
                </div>

                <div className="AcademicpromotionMain__stat">
                  <Hourglass size={25} fill="currentColor" />

                  <div>
                    <span>Remaining</span>
                    <strong>0</strong>
                  </div>
                </div>

              </div>

            </div>

            {/* DROPDOWNS */}

            <div className="AcademicpromotionMain__filters">

              {/* CLASS */}

              <div className="AcademicpromotionMain__field">
                <label htmlFor="promotionClass">
                  Select Class <span>*</span>
                </label>

                <select
                  id="promotionClass"
                  value={selectedClass}
                  onChange={handleClassChange}
                >
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={String(i + 1)}>
                      {i + 1}
                    </option>
                  ))}
                </select>
              </div>

              {/* STREAM */}

              <div className="AcademicpromotionMain__field">
                <label htmlFor="promotionStream">
                  Select Stream <span>*</span>
                </label>

                <select
                  id="promotionStream"
                  value={selectedStream}
                  onChange={handleStreamChange}
                >
                  <option value="">Select</option>
                  <option value="Secondary">Secondary</option>
                  <option value="Primary">Primary</option>
                </select>
              </div>

              {/* SECTION */}

              <div className="AcademicpromotionMain__field">
                <label htmlFor="promotionSection">
                  Select Section <span>*</span>
                </label>

                <select
                  id="promotionSection"
                  value={selectedSection}
                  onChange={handleSectionChange}
                >
                  <option value="">Select</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                </select>
              </div>

              {/* GET STUDENTS BUTTON */}

              <button
                type="button"
                className="AcademicpromotionMain__getBtn"
                onClick={handleGetStudents}
              >
                Get Students
              </button>

            </div>

            {/* STUDENT MESSAGE / RESULTS AREA */}

            <div className="AcademicpromotionMain__message">
              {message}
            </div>

            {/* BOTTOM BUTTONS */}

            <div className="AcademicpromotionMain__actions">

              <button
                type="button"
                className="AcademicpromotionMain__previousBtn"
                disabled
              >
                Previous
              </button>

              <button
                type="button"
                className="AcademicpromotionMain__nextBtn"
                disabled={!studentsLoaded}
              >
                Next
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default AcademicpromotionMain;
