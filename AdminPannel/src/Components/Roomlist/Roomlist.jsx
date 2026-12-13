
import React, { useMemo, useState } from "react";
import {
  FiHome,
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiX,
  FiUsers,
  FiLayers,
  FiGrid,
  FiFilter,
  FiChevronDown,
  FiCheckCircle,
  FiAlertCircle,
  FiMapPin,
} from "react-icons/fi";

import "./Roomlist.css";

const INITIAL_ROOMS = [
  {
    id: 1,
    roomNo: "A-101",
    hostel: "Sunrise Boys Hostel",
    floor: "Ground Floor",
    type: "Single",
    capacity: 1,
    occupied: 1,
    status: "Occupied",
  },
  {
    id: 2,
    roomNo: "A-102",
    hostel: "Sunrise Boys Hostel",
    floor: "Ground Floor",
    type: "Double",
    capacity: 2,
    occupied: 1,
    status: "Available",
  },
  {
    id: 3,
    roomNo: "A-103",
    hostel: "Sunrise Boys Hostel",
    floor: "Ground Floor",
    type: "Triple",
    capacity: 3,
    occupied: 3,
    status: "Occupied",
  },
  {
    id: 4,
    roomNo: "A-201",
    hostel: "Sunrise Boys Hostel",
    floor: "First Floor",
    type: "Double",
    capacity: 2,
    occupied: 0,
    status: "Available",
  },
  {
    id: 5,
    roomNo: "G-101",
    hostel: "Green Valley Girls Hostel",
    floor: "Ground Floor",
    type: "Double",
    capacity: 2,
    occupied: 2,
    status: "Occupied",
  },
  {
    id: 6,
    roomNo: "G-102",
    hostel: "Green Valley Girls Hostel",
    floor: "Ground Floor",
    type: "Triple",
    capacity: 3,
    occupied: 2,
    status: "Available",
  },
  {
    id: 7,
    roomNo: "G-201",
    hostel: "Green Valley Girls Hostel",
    floor: "First Floor",
    type: "Single",
    capacity: 1,
    occupied: 0,
    status: "Maintenance",
  },
  {
    id: 8,
    roomNo: "L-101",
    hostel: "Learning Steps Residential",
    floor: "Ground Floor",
    type: "Double",
    capacity: 2,
    occupied: 2,
    status: "Occupied",
  },
  {
    id: 9,
    roomNo: "L-102",
    hostel: "Learning Steps Residential",
    floor: "Ground Floor",
    type: "Four Sharing",
    capacity: 4,
    occupied: 3,
    status: "Available",
  },
  {
    id: 10,
    roomNo: "R-101",
    hostel: "Royal Girls Residence",
    floor: "Ground Floor",
    type: "Triple",
    capacity: 3,
    occupied: 1,
    status: "Available",
  },
  {
    id: 11,
    roomNo: "S-101",
    hostel: "Smart Student Hostel",
    floor: "First Floor",
    type: "Double",
    capacity: 2,
    occupied: 2,
    status: "Occupied",
  },
  {
    id: 12,
    roomNo: "H-101",
    hostel: "Harmony Girls Hostel",
    floor: "Ground Floor",
    type: "Four Sharing",
    capacity: 4,
    occupied: 0,
    status: "Available",
  },
];

const HOSTEL_OPTIONS = [
  "Sunrise Boys Hostel",
  "Green Valley Girls Hostel",
  "Learning Steps Residential",
  "Royal Girls Residence",
  "Smart Student Hostel",
  "Harmony Girls Hostel",
];

const ROOM_TYPES = [
  "Single",
  "Double",
  "Triple",
  "Four Sharing",
];

const FLOORS = [
  "Ground Floor",
  "First Floor",
  "Second Floor",
  "Third Floor",
];

const EMPTY_FORM = {
  roomNo: "",
  hostel: HOSTEL_OPTIONS[0],
  floor: "Ground Floor",
  type: "Double",
  capacity: 2,
  occupied: 0,
  status: "Available",
};

const getRoomStatus = (room) => {
  if (room.status === "Maintenance") return "Maintenance";
  return room.occupied >= room.capacity ? "Occupied" : "Available";
};

const Roomlist = () => {
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [search, setSearch] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [modal, setModal] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);

  const totalBeds = rooms.reduce(
    (total, room) => total + Number(room.capacity),
    0
  );

  const occupiedBeds = rooms.reduce(
    (total, room) => total + Number(room.occupied),
    0
  );

  const availableBeds = totalBeds - occupiedBeds;

  const maintenanceCount = rooms.filter(
    (room) => room.status === "Maintenance"
  ).length;

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        room.roomNo.toLowerCase().includes(query) ||
        room.hostel.toLowerCase().includes(query) ||
        room.floor.toLowerCase().includes(query) ||
        room.type.toLowerCase().includes(query);

      const matchesHostel =
        hostelFilter === "All" || room.hostel === hostelFilter;

      const matchesType =
        typeFilter === "All" || room.type === typeFilter;

      const matchesStatus =
        statusFilter === "All" ||
        getRoomStatus(room) === statusFilter;

      return (
        matchesSearch &&
        matchesHostel &&
        matchesType &&
        matchesStatus
      );
    });
  }, [rooms, search, hostelFilter, typeFilter, statusFilter]);

  const openAddModal = () => {
    setFormData(EMPTY_FORM);
    setEditingId(null);
    setModal("add");
  };

  const openEditModal = (room) => {
    setFormData({ ...room });
    setEditingId(room.id);
    setModal("edit");
  };

  const openViewModal = (room) => {
    setFormData({ ...room });
    setModal("view");
  };

  const closeModal = () => {
    setModal(null);
    setFormData(EMPTY_FORM);
    setEditingId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "capacity" || name === "occupied"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const roomNo = formData.roomNo.trim();

    if (!roomNo || !formData.hostel) {
      alert("Please fill in all required room details.");
      return;
    }

    if (
      !Number.isInteger(formData.capacity) ||
      formData.capacity < 1
    ) {
      alert("Room capacity must be at least 1.");
      return;
    }

    if (
      !Number.isInteger(formData.occupied) ||
      formData.occupied < 0 ||
      formData.occupied > formData.capacity
    ) {
      alert("Occupied beds cannot exceed room capacity.");
      return;
    }

    const duplicate = rooms.some(
      (room) =>
        room.roomNo.toLowerCase() === roomNo.toLowerCase() &&
        room.hostel === formData.hostel &&
        room.id !== editingId
    );

    if (duplicate) {
      alert("This room number already exists in the selected hostel.");
      return;
    }

    const updatedRoom = {
      ...formData,
      roomNo,
      status:
        formData.status === "Maintenance"
          ? "Maintenance"
          : formData.occupied >= formData.capacity
          ? "Occupied"
          : "Available",
    };

    if (editingId !== null) {
      setRooms((prev) =>
        prev.map((room) =>
          room.id === editingId
            ? { ...updatedRoom, id: editingId }
            : room
        )
      );
    } else {
      setRooms((prev) => [
        ...prev,
        {
          ...updatedRoom,
          id: Date.now(),
        },
      ]);
    }

    closeModal();
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this room?"
    );

    if (confirmed) {
      setRooms((prev) => prev.filter((room) => room.id !== id));
    }
  };

  const getStatusClass = (room) => {
    const status = getRoomStatus(room);

    if (status === "Occupied") return "occupied";
    if (status === "Maintenance") return "maintenance";
    return "available";
  };

  return (
    <div className="Roomlist">

      {/* HEADER */}
      <div className="Roomlist-header">
        <div>
          <div className="Roomlist-breadcrumb">
            Dashboard <span>/</span> Hostel <span>/</span> Room List
          </div>

          <h1>Room List</h1>

          <p>
            Manage hostel rooms, bed capacity and room availability.
          </p>
        </div>

        <button
          className="Roomlist-addBtn"
          onClick={openAddModal}
        >
          <FiPlus />
          <span>Add New Room</span>
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="Roomlist-stats">

        <div className="Roomlist-statCard">
          <div className="Roomlist-statIcon blue">
            <FiGrid />
          </div>
          <div>
            <span>Total Rooms</span>
            <h3>{rooms.length}</h3>
          </div>
        </div>

        <div className="Roomlist-statCard">
          <div className="Roomlist-statIcon sky">
            <FiUsers />
          </div>
          <div>
            <span>Total Bed Capacity</span>
            <h3>{totalBeds}</h3>
          </div>
        </div>

        <div className="Roomlist-statCard">
          <div className="Roomlist-statIcon green">
            <FiCheckCircle />
          </div>
          <div>
            <span>Occupied Beds</span>
            <h3>{occupiedBeds}</h3>
          </div>
        </div>

        <div className="Roomlist-statCard">
          <div className="Roomlist-statIcon purple">
            <FiLayers />
          </div>
          <div>
            <span>Available Beds</span>
            <h3>{availableBeds}</h3>
          </div>
        </div>

        <div className="Roomlist-statCard">
          <div className="Roomlist-statIcon orange">
            <FiAlertCircle />
          </div>
          <div>
            <span>Maintenance Rooms</span>
            <h3>{maintenanceCount}</h3>
          </div>
        </div>

      </div>

      {/* MAIN CONTAINER */}
      <div className="Roomlist-container">

        {/* TOOLBAR */}
        <div className="Roomlist-toolbar">

          <div className="Roomlist-toolbarInfo">
            <h2>All Rooms</h2>
            <span>{filteredRooms.length} Records Found</span>
          </div>

          <div className="Roomlist-controls">

            <div className="Roomlist-search">
              <FiSearch />

              <input
                type="text"
                placeholder="Search room, hostel..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button onClick={() => setSearch("")}>
                  <FiX />
                </button>
              )}
            </div>

            <div className="Roomlist-filter">
              <FiHome />

              <select
                value={hostelFilter}
                onChange={(e) => setHostelFilter(e.target.value)}
              >
                <option value="All">All Hostels</option>
                {HOSTEL_OPTIONS.map((hostel) => (
                  <option key={hostel} value={hostel}>
                    {hostel}
                  </option>
                ))}
              </select>

              <FiChevronDown className="Roomlist-filterArrow" />
            </div>

            <div className="Roomlist-filter">
              <FiLayers />

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="All">All Types</option>
                {ROOM_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <FiChevronDown className="Roomlist-filterArrow" />
            </div>

            <div className="Roomlist-filter">
              <FiFilter />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Available">Available</option>
                <option value="Occupied">Occupied</option>
                <option value="Maintenance">Maintenance</option>
              </select>

              <FiChevronDown className="Roomlist-filterArrow" />
            </div>

          </div>
        </div>

        {/* DESKTOP TABLE */}
        <div className="Roomlist-tableWrap">
          <table className="Roomlist-table">

            <thead>
              <tr>
                <th>S.NO.</th>
                <th>ROOM NO.</th>
                <th>HOSTEL NAME</th>
                <th>FLOOR</th>
                <th>ROOM TYPE</th>
                <th>CAPACITY</th>
                <th>OCCUPIED</th>
                <th>AVAILABLE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredRooms.length > 0 ? (
                filteredRooms.map((room, index) => {
                  const available = room.capacity - room.occupied;

                  return (
                    <tr key={room.id}>
                      <td>{index + 1}</td>

                      <td>
                        <div className="Roomlist-roomCell">
                          <div className="Roomlist-miniIcon">
                            <FiHome />
                          </div>
                          <strong>{room.roomNo}</strong>
                        </div>
                      </td>

                      <td>
                        <span className="Roomlist-hostelName">
                          {room.hostel}
                        </span>
                      </td>

                      <td>{room.floor}</td>

                      <td>
                        <span className="Roomlist-roomType">
                          {room.type}
                        </span>
                      </td>

                      <td>{room.capacity} Beds</td>

                      <td>
                        <span className="Roomlist-occupied">
                          {room.occupied}
                        </span>
                      </td>

                      <td>
                        <span className="Roomlist-available">
                          {available}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`Roomlist-status ${getStatusClass(room)}`}
                        >
                          {getRoomStatus(room)}
                        </span>
                      </td>

                      <td>
                        <div className="Roomlist-actions">
                          <button
                            className="view"
                            title="View"
                            onClick={() => openViewModal(room)}
                          >
                            <FiEye />
                          </button>

                          <button
                            className="edit"
                            title="Edit"
                            onClick={() => openEditModal(room)}
                          >
                            <FiEdit2 />
                          </button>

                          <button
                            className="delete"
                            title="Delete"
                            onClick={() => handleDelete(room.id)}
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="10">
                    <div className="Roomlist-empty">
                      <div className="Roomlist-emptyIcon">
                        <FiHome />
                      </div>
                      <h3>No Rooms Found</h3>
                      <p>
                        Try changing your filters or add a new room.
                      </p>
                      <button onClick={openAddModal}>
                        <FiPlus /> Add Room
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* MOBILE ROOM CARDS */}
        <div className="Roomlist-mobileList">

          {filteredRooms.length > 0 ? (
            filteredRooms.map((room, index) => {
              const available = room.capacity - room.occupied;

              return (
                <div className="Roomlist-mobileCard" key={room.id}>

                  <div className="Roomlist-mobileTop">

                    <div className="Roomlist-mobileIdentity">
                      <div className="Roomlist-mobileIcon">
                        <FiHome />
                      </div>

                      <div>
                        <span className="Roomlist-mobileNumber">
                          ROOM #{index + 1}
                        </span>
                        <h3>{room.roomNo}</h3>
                      </div>
                    </div>

                    <span
                      className={`Roomlist-status ${getStatusClass(room)}`}
                    >
                      {getRoomStatus(room)}
                    </span>

                  </div>

                  <div className="Roomlist-mobileHostel">
                    <FiMapPin />
                    <span>{room.hostel}</span>
                  </div>

                  <div className="Roomlist-mobileDetails">

                    <div>
                      <FiLayers />
                      <span>
                        <small>Floor</small>
                        <strong>{room.floor}</strong>
                      </span>
                    </div>

                    <div>
                      <FiGrid />
                      <span>
                        <small>Room Type</small>
                        <strong>{room.type}</strong>
                      </span>
                    </div>

                    <div>
                      <FiUsers />
                      <span>
                        <small>Bed Capacity</small>
                        <strong>{room.capacity} Beds</strong>
                      </span>
                    </div>

                    <div>
                      <FiCheckCircle />
                      <span>
                        <small>Occupied Beds</small>
                        <strong>{room.occupied} Beds</strong>
                      </span>
                    </div>

                  </div>

                  <div className="Roomlist-bedProgress">
                    <div className="Roomlist-progressInfo">
                      <span>Bed Occupancy</span>
                      <strong>
                        {room.capacity > 0
                          ? Math.round((room.occupied / room.capacity) * 100)
                          : 0}%
                      </strong>
                    </div>

                    <div className="Roomlist-progressTrack">
                      <div
                        className="Roomlist-progressFill"
                        style={{
                          width: `${
                            room.capacity > 0
                              ? (room.occupied / room.capacity) * 100
                              : 0
                          }%`,
                        }}
                      />
                    </div>

                    <span className="Roomlist-availableText">
                      {available} beds available
                    </span>
                  </div>

                  <div className="Roomlist-mobileActions">

                    <button
                      className="view"
                      onClick={() => openViewModal(room)}
                    >
                      <FiEye /> View
                    </button>

                    <button
                      className="edit"
                      onClick={() => openEditModal(room)}
                    >
                      <FiEdit2 /> Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() => handleDelete(room.id)}
                    >
                      <FiTrash2 /> Delete
                    </button>

                  </div>

                </div>
              );
            })
          ) : (
            <div className="Roomlist-mobileEmpty">
              <FiHome />
              <h3>No Rooms Found</h3>
              <p>No matching room records available.</p>
              <button onClick={openAddModal}>
                <FiPlus /> Add Room
              </button>
            </div>
          )}

        </div>

        {/* FOOTER */}
        <div className="Roomlist-footer">
          Showing <strong>{filteredRooms.length}</strong> of{" "}
          <strong>{rooms.length}</strong> room records
        </div>

      </div>

      {/* ADD / EDIT / VIEW MODAL */}
      {modal && (
        <div
          className="Roomlist-modalOverlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="Roomlist-modal">

            <div className="Roomlist-modalHeader">
              <div>
                <span>HOSTEL MANAGEMENT</span>
                <h2>
                  {modal === "add"
                    ? "Add New Room"
                    : modal === "edit"
                    ? "Edit Room Details"
                    : "Room Details"}
                </h2>
              </div>

              <button
                className="Roomlist-modalClose"
                onClick={closeModal}
                aria-label="Close modal"
              >
                <FiX />
              </button>
            </div>

            {modal === "view" ? (
              <div className="Roomlist-viewContent">

                <div className="Roomlist-viewHero">
                  <div><FiHome /></div>
                  <h3>{formData.roomNo}</h3>
                  <span
                    className={`Roomlist-status ${getStatusClass(formData)}`}
                  >
                    {getRoomStatus(formData)}
                  </span>
                </div>

                <div className="Roomlist-viewGrid">
                  <div>
                    <small>Hostel Name</small>
                    <strong>{formData.hostel}</strong>
                  </div>

                  <div>
                    <small>Floor</small>
                    <strong>{formData.floor}</strong>
                  </div>

                  <div>
                    <small>Room Type</small>
                    <strong>{formData.type}</strong>
                  </div>

                  <div>
                    <small>Total Capacity</small>
                    <strong>{formData.capacity} Beds</strong>
                  </div>

                  <div>
                    <small>Occupied Beds</small>
                    <strong>{formData.occupied} Beds</strong>
                  </div>

                  <div>
                    <small>Available Beds</small>
                    <strong>
                      {formData.capacity - formData.occupied} Beds
                    </strong>
                  </div>
                </div>

                <div className="Roomlist-modalFooter">
                  <button
                    className="Roomlist-cancelBtn"
                    onClick={closeModal}
                  >
                    Close
                  </button>

                  <button
                    className="Roomlist-submitBtn"
                    onClick={() => openEditModal(formData)}
                  >
                    <FiEdit2 /> Edit Room
                  </button>
                </div>

              </div>
            ) : (
              <form onSubmit={handleSubmit}>

                <div className="Roomlist-formGrid">

                  <div className="Roomlist-field">
                    <label>Room Number <span>*</span></label>
                    <input
                      name="roomNo"
                      value={formData.roomNo}
                      onChange={handleChange}
                      placeholder="e.g. A-101"
                      required
                    />
                  </div>

                  <div className="Roomlist-field">
                    <label>Hostel Name <span>*</span></label>
                    <select
                      name="hostel"
                      value={formData.hostel}
                      onChange={handleChange}
                      required
                    >
                      {HOSTEL_OPTIONS.map((hostel) => (
                        <option key={hostel} value={hostel}>
                          {hostel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="Roomlist-field">
                    <label>Floor <span>*</span></label>
                    <select
                      name="floor"
                      value={formData.floor}
                      onChange={handleChange}
                      required
                    >
                      {FLOORS.map((floor) => (
                        <option key={floor} value={floor}>
                          {floor}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="Roomlist-field">
                    <label>Room Type <span>*</span></label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      required
                    >
                      {ROOM_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="Roomlist-field">
                    <label>Total Bed Capacity <span>*</span></label>
                    <input
                      type="number"
                      name="capacity"
                      min="1"
                      value={formData.capacity}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="Roomlist-field">
                    <label>Occupied Beds <span>*</span></label>
                    <input
                      type="number"
                      name="occupied"
                      min="0"
                      max={formData.capacity}
                      value={formData.occupied}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="Roomlist-field full">
                    <label>Room Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="Available">Available</option>
                      <option value="Occupied">Occupied</option>
                      <option value="Maintenance">Maintenance</option>
                    </select>
                    <small>
                      Occupied status is calculated from bed capacity.
                      Maintenance status is kept separately.
                    </small>
                  </div>

                </div>

                <div className="Roomlist-modalFooter">
                  <button
                    type="button"
                    className="Roomlist-cancelBtn"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="Roomlist-submitBtn"
                  >
                    <FiPlus />
                    {modal === "edit" ? "Update Room" : "Save Room"}
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

export default Roomlist;
