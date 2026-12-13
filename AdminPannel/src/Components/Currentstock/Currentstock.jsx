
import React, { useMemo, useState } from "react";
import {
  FiArrowLeft,
  FiPrinter,
  FiSearch,
  FiBookOpen,
  FiPackage,
} from "react-icons/fi";
import "./Currentstock.css";

const Currentstock = () => {
  const [selectedBook, setSelectedBook] = useState("");
  const [showResults, setShowResults] = useState(false);

  // Demo book list
  const books = [
    "English",
    "Mathematics",
    "Science",
    "Social Studies",
    "Computer",
    "Hindi",
    "Physics",
    "Chemistry",
  ];

  // Connect your backend/API data here
  const stockData = [];

  const filteredStock = useMemo(() => {
    if (!selectedBook) return [];

    return stockData.filter(
      (item) => item.bookName === selectedBook
    );
  }, [selectedBook]);

  const handleGet = () => {
    if (!selectedBook) {
      setShowResults(false);
      return;
    }

    setShowResults(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="currentstock-page">

      {/* HEADER */}
      <div className="currentstock-header">
        <div className="currentstock-header-left">
          <button
            className="currentstock-back"
            onClick={handleBack}
            aria-label="Go back"
          >
            <FiArrowLeft />
          </button>

          <div className="currentstock-heading">
            <h2>Current Stock</h2>

            <div className="currentstock-breadcrumb">
              <span>Home</span>
              <span className="currentstock-separator">›</span>
              <span>Library</span>
              <span className="currentstock-separator">›</span>
              <span className="currentstock-active">
                Current Stock
              </span>
            </div>
          </div>
        </div>

        <button
          className="currentstock-print"
          onClick={handlePrint}
        >
          <FiPrinter />
          <span>Print</span>
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="currentstock-content">

        {/* FILTER SECTION */}
        <div className="currentstock-filter">

          <div className="currentstock-select-wrapper">
            <FiBookOpen className="currentstock-select-icon" />

            <select
              value={selectedBook}
              onChange={(e) => {
                setSelectedBook(e.target.value);
                setShowResults(false);
              }}
              aria-label="Select Book"
            >
              <option value="">Select Book</option>

              {books.map((book, index) => (
                <option key={index} value={book}>
                  {book}
                </option>
              ))}
            </select>
          </div>

          <button
            className="currentstock-get"
            onClick={handleGet}
            disabled={!selectedBook}
          >
            <FiSearch />
            <span>Get</span>
          </button>
        </div>

        {/* RESULT SECTION */}
        <div className="currentstock-result">

          {showResults && filteredStock.length > 0 ? (
            <div className="currentstock-table-wrapper">

              <div className="currentstock-table-heading">
                <div>
                  <h3>Stock Details</h3>
                  <p>Current available book stock</p>
                </div>

                <span className="currentstock-count">
                  {filteredStock.length} Records
                </span>
              </div>

              <div className="currentstock-table-scroll">
                <table className="currentstock-table">
                  <thead>
                    <tr>
                      <th>Sl. No.</th>
                      <th>Book Name</th>
                      <th>Book Number</th>
                      <th>Category</th>
                      <th>Total Quantity</th>
                      <th>Available Stock</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredStock.map((item, index) => (
                      <tr key={item.id || index}>
                        <td>{index + 1}</td>
                        <td>{item.bookName}</td>
                        <td>{item.bookNumber}</td>
                        <td>{item.category}</td>
                        <td>{item.totalQuantity}</td>
                        <td>
                          <span className="currentstock-quantity">
                            {item.availableStock}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="currentstock-empty">

              <div className="currentstock-empty-icon">
                <FiPackage />
              </div>

              <h3>No Result Found</h3>

              <p>
                {showResults
                  ? "No stock records available for the selected book."
                  : "Select a book and click Get to view current stock."}
              </p>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Currentstock;
