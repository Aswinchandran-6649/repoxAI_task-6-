import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEmployee, deleteEmployee } from "../services/allApi";
import { FiEye, FiTrash2, FiSearch } from "react-icons/fi";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const result = await getEmployee();
      setEmployees(result.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
      await deleteEmployee(id);
      fetchEmployees();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const sortedEmployeesAll = [...filteredEmployees].sort((a, b) =>
    sortOrder === "asc" ? a.salary - b.salary : b.salary - a.salary,
  );

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentEmployees = sortedEmployeesAll.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(sortedEmployeesAll.length / itemsPerPage);

  return (
    <div className="p-4 sm:p-6 bg-white rounded-lg shadow mt-5 py-2 me-5 ms-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3 sm:gap-0">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 ">
          Employees
        </h2>

        <button
          onClick={() => navigate("/add")}
          className="flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition w-full sm:w-auto"
        >
          <span className="text-lg leading-none">+</span>
          Add Employee
        </button>
      </div>

      <div className="mb-4 relative w-full sm:w-1/2">
        <FiSearch
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-800 pointer-events-none"
          size={18}
        />
        <input
          type="text"
          placeholder="Search by name or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-3 py-2 border rounded-md shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg text-sm sm:text-base">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-3 sm:px-4 py-2 border text-left">Name</th>
              <th className="px-3 sm:px-4 py-2 border text-left">Email</th>
              <th className="px-3 sm:px-4 py-2 border text-left">Department</th>
              <th
                className="px-3 sm:px-4 py-2 border text-left cursor-pointer"
                onClick={() =>
                  setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                }
              >
                Salary {sortOrder === "asc" ? "↑" : "↓"}
              </th>

              <th className="px-3 sm:px-4 py-2 border text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentEmployees.length > 0 ? (
              currentEmployees.map((emp) => (
                <tr
                  key={emp._id}
                  className="hover:bg-gray-50 even:bg-gray-50 text-sm sm:text-base"
                >
                  <td className="px-3 sm:px-4 py-2 border">{emp.name}</td>
                  <td className="px-3 sm:px-4 py-2 border">{emp.email}</td>
                  <td className="px-3 sm:px-4 py-2 border">{emp.department}</td>
                  <td className="px-3 sm:px-4 py-2 border">{emp.salary}</td>
                  <td className="px-3 sm:px-4 py-2 border">
                    <div className="flex flex-col sm:flex-row justify-center sm:gap-2 gap-1">
                      <button
                        onClick={() => navigate(`/edit/${emp._id}`)}
                        className="flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-md bg-blue-600 text-white text-xs sm:text-sm font-medium hover:bg-blue-700 transition w-full sm:w-auto"
                        title="View Employee"
                      >
                        <FiEye size={16} />
                        <span className="hidden sm:inline">View</span>
                      </button>
                      <button
                        onClick={() => handleDelete(emp._id)}
                        className="flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-md bg-red-600 text-white text-xs sm:text-sm font-medium hover:bg-red-700 transition w-full sm:w-auto"
                        title="Delete Employee"
                      >
                        <FiTrash2 size={16} />
                        <span className="hidden sm:inline">Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-4 text-gray-500">
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="flex justify-center mt-4 gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className="px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-300"
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span className="px-3 py-1 rounded-md bg-gray-100 text-gray-800">
            {currentPage} / {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            className="px-3 py-1 rounded-md bg-yellow-500 text-gray-700 hover:bg-yellow-300"
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeList;