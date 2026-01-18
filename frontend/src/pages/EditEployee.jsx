import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSingleEmployee, updateEmployee } from "../services/allApi";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    department: "",
    salary: ""
  });

  useEffect(() => {
    fetchEmployee();
  }, []);

  const fetchEmployee = async () => {
    try {
      const result = await getSingleEmployee(id);
      setData(result.data);
    } catch (error) {
      console.error("Failed to fetch employee:", error);
    }
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateEmployee(id, data);
      alert("Employee updated successfully!");
      navigate("/");
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-6 bg-white p-6 rounded-lg shadow">
  <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
    Edit Employee
  </h2>

  <form onSubmit={handleSubmit} className="space-y-4">
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Name
      </label>
      <input
        type="text"
        name="name"
        value={data.name}
        onChange={handleChange}
        className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        required
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-gray-700">
        Email
      </label>
      <input
        type="email"
        name="email"
        value={data.email}
        onChange={handleChange}
        className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        required
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-gray-700">
        Department
      </label>
      <input
        type="text"
        name="department"
        value={data.department}
        onChange={handleChange}
        className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-gray-700">
        Salary
      </label>
      <input
        type="number"
        name="salary"
        value={data.salary}
        onChange={handleChange}
        className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        min="0"
      />
    </div>

    <div className="flex justify-between mt-6">
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition font-medium"
      >
        Update
      </button>

      <button
        type="button"
        onClick={() => navigate("/")}
        className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 transition font-medium"
      >
        Cancel
      </button>
    </div>
  </form>
</div>

  );
}

export default EditEmployee;
