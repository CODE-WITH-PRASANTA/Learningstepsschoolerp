
import React, { useMemo, useState } from 'react';
import './Rankreport.css';

const SUBJECTS = {
  1: ['English', 'Mathematics', 'Odia', 'EVS', 'Hindi'],
  2: ['English', 'Mathematics', 'Odia', 'EVS', 'Hindi'],
  3: ['English', 'Mathematics', 'Odia', 'EVS', 'Hindi', 'Computer'],
  4: ['English', 'Mathematics', 'Odia', 'EVS', 'Hindi', 'Computer'],
  5: ['English', 'Mathematics', 'Odia', 'EVS', 'Hindi', 'Computer'],
  6: ['English', 'Mathematics', 'Odia', 'Science', 'Social Science', 'Hindi', 'Computer'],
  7: ['English', 'Mathematics', 'Odia', 'Science', 'Social Science', 'Hindi', 'Computer'],
  8: ['English', 'Mathematics', 'Odia', 'Science', 'Social Science', 'Hindi', 'Computer'],
  9: ['English', 'Mathematics', 'Science', 'Social Science', 'Hindi', 'Odia', 'Computer Applications', 'Sanskrit'],
  10: ['English', 'Mathematics', 'Science', 'Social Science', 'Hindi', 'Odia', 'Computer Applications', 'Sanskrit'],

  11: {
    Science: ['English', 'Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science'],
    Commerce: ['English', 'Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'Informatics Practices'],
    Arts: ['English', 'History', 'Political Science', 'Geography', 'Economics', 'Sociology'],
  },

  12: {
    Science: ['English', 'Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science'],
    Commerce: ['English', 'Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'Informatics Practices'],
    Arts: ['English', 'History', 'Political Science', 'Geography', 'Economics', 'Sociology'],
  },
};

const STREAMS = ['General', 'Science', 'Commerce', 'Arts'];

const SECTIONS = ['A', 'B', 'C', 'D', 'E'];

const EXAMS = [
  'Unit Test 1',
  'Half Yearly Examination',
  'Unit Test 2',
  'Annual Examination',
  'Final Examination',
];

// Temporary demonstration data.
// Replace this array with backend API data later.

const MOCK_STUDENTS = [
  { id: 1, rollNo: '001', name: 'Ananya Das', fatherName: 'Prasanta Das', obtainedMarks: 95, totalMarks: 100 },
  { id: 2, rollNo: '002', name: 'Rahul Kumar', fatherName: 'Ramesh Kumar', obtainedMarks: 89, totalMarks: 100 },
  { id: 3, rollNo: '003', name: 'Priya Mishra', fatherName: 'Suresh Mishra', obtainedMarks: 97, totalMarks: 100 },
  { id: 4, rollNo: '004', name: 'Amit Sahoo', fatherName: 'Manoj Sahoo', obtainedMarks: 78, totalMarks: 100 },
  { id: 5, rollNo: '005', name: 'Sneha Patra', fatherName: 'Ashok Patra', obtainedMarks: 92, totalMarks: 100 },
  { id: 6, rollNo: '006', name: 'Rohan Behera', fatherName: 'Bikash Behera', obtainedMarks: 84, totalMarks: 100 },
];

const Rankreport = () => {
  const [selectedClass, setSelectedClass] = useState('5');
  const [selectedStream, setSelectedStream] = useState('General');
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [searchName, setSearchName] = useState('');
  const [showReport, setShowReport] = useState(false);
  const [error, setError] = useState('');

  const isHigherClass = ['11', '12'].includes(selectedClass);

  // Class-wise subjects.
  const availableSubjects = useMemo(() => {
    const subjects = SUBJECTS[selectedClass];

    if (!subjects) return [];

    if (Array.isArray(subjects)) return subjects;

    if (!selectedStream || selectedStream === 'General') return [];

    return subjects[selectedStream] || [];
  }, [selectedClass, selectedStream]);

  const resetReport = () => {
    setShowReport(false);
    setError('');
  };

  // Class change.
  const handleClassChange = (e) => {
    const value = e.target.value;

    setSelectedClass(value);
    setSelectedStream(['11', '12'].includes(value) ? '' : 'General');
    setSelectedSubject('');
    resetReport();
  };

  // Stream change.
  const handleStreamChange = (e) => {
    setSelectedStream(e.target.value);
    setSelectedSubject('');
    resetReport();
  };

  // Rank calculation.
  const rankedStudents = useMemo(() => {
    return [...MOCK_STUDENTS]
      .sort((a, b) => b.obtainedMarks - a.obtainedMarks)
      .map((student, index) => ({
        ...student,
        percentage: ((student.obtainedMarks / student.totalMarks) * 100).toFixed(2),
        rank: index + 1,
      }));
  }, []);

  const filteredStudents = rankedStudents.filter((student) =>
    student.name.toLowerCase().includes(searchName.trim().toLowerCase())
  );

  // Get report.
  const handleGetReport = () => {
    if (!selectedClass || !selectedStream) {
      setError('Please select Class and Stream.');
      setShowReport(false);
      return;
    }

    if (!selectedSection || !selectedExam || !selectedSubject) {
      setError('Please select Section, Exam and Subject.');
      setShowReport(false);
      return;
    }

    setError('');
    setSearchName('');
    setShowReport(true);
  };

  return (
    <div className="rankReport">

      {/* FILTER BAR */}
      <div className="rankReport__filters">

        {/* CLASS */}
        <div className="rankReport__field rankReport__class">
          <select value={selectedClass} onChange={handleClassChange}>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((item) => (
              <option key={item} value={String(item)}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* STREAM */}
        <div className="rankReport__field rankReport__stream">
          <select
            value={selectedStream}
            onChange={handleStreamChange}
            aria-label="Select Stream"
          >
            <option value="">Select Stream</option>
            {(isHigherClass
              ? ['Science', 'Commerce', 'Arts']
              : ['General']
            ).map((stream) => (
              <option key={stream} value={stream}>
                {stream}
              </option>
            ))}
          </select>
          <span className="rankReport__required">*</span>
        </div>

        {/* SECTION */}
        <div className="rankReport__field rankReport__section">
          <select
            value={selectedSection}
            onChange={(e) => {
              setSelectedSection(e.target.value);
              resetReport();
            }}
          >
            <option value="">Select Section</option>
            {SECTIONS.map((section) => (
              <option key={section} value={section}>
                {section}
              </option>
            ))}
          </select>
        </div>

        {/* EXAM */}
        <div className="rankReport__field rankReport__exam">
          <select
            value={selectedExam}
            onChange={(e) => {
              setSelectedExam(e.target.value);
              resetReport();
            }}
          >
            <option value="">Select Exam</option>
            {EXAMS.map((exam) => (
              <option key={exam} value={exam}>
                {exam}
              </option>
            ))}
          </select>
        </div>

        {/* SUBJECT */}
        <div className="rankReport__field rankReport__subject">
          <select
            value={selectedSubject}
            onChange={(e) => {
              setSelectedSubject(e.target.value);
              resetReport();
            }}
            disabled={!availableSubjects.length}
          >
            <option value="">Select Subject</option>
            {availableSubjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        {/* NAME SEARCH */}
        <div className="rankReport__field rankReport__name">
          <input
            type="text"
            placeholder="Name"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            aria-label="Search student"
          />

          {searchName && (
            <button
              type="button"
              className="rankReport__clear"
              onClick={() => setSearchName('')}
            >
              ×
            </button>
          )}
        </div>

        {/* GET */}
        <button
          type="button"
          className="rankReport__getBtn"
          onClick={handleGetReport}
        >
          Get
        </button>

      </div>

      {/* VALIDATION */}
      {error && (
        <div className="rankReport__error">{error}</div>
      )}

      {/* TABLE */}
      <div className="rankReport__tableWrapper">
        <table className="rankReport__table">
          <thead>
            <tr>
              <th>SR NO.</th>
              <th>ROLL NO.</th>
              <th>NAME</th>
              <th>FATHER NAME</th>
              <th>TOTAL MARKS</th>
              <th>OBTAINED MARKS</th>
              <th>PERCENTAGE</th>
              <th>RANK</th>
            </tr>
          </thead>

          <tbody>
            {!showReport ? (
              <tr className="rankReport__initialRow">
                <td colSpan="8"></td>
              </tr>
            ) : filteredStudents.length > 0 ? (
              filteredStudents.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>{student.rollNo}</td>
                  <td className="rankReport__studentName">{student.name}</td>
                  <td>{student.fatherName}</td>
                  <td>{student.totalMarks}</td>
                  <td>{student.obtainedMarks}</td>
                  <td>
                    <span className="rankReport__percentage">
                      {student.percentage}%
                    </span>
                  </td>
                  <td>
                    <span className={`rankReport__rank ${
                      student.rank === 1
                        ? 'rankReport__rank--first'
                        : student.rank === 2
                        ? 'rankReport__rank--second'
                        : student.rank === 3
                        ? 'rankReport__rank--third'
                        : ''
                    }`}>
                      #{student.rank}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="rankReport__empty">
                  <strong>No students found</strong>
                  <span>Try another student name.</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* FOOTER */}
      {showReport && filteredStudents.length > 0 && (
        <div className="rankReport__footer">
          <span>
            Showing <strong>{filteredStudents.length}</strong> of{' '}
            <strong>{rankedStudents.length}</strong> students
          </span>

          <span>
            Class {selectedClass} / {selectedStream} / Section {selectedSection}
            {' / '}{selectedSubject}
          </span>
        </div>
      )}

    </div>
  );
};

export default Rankreport;
