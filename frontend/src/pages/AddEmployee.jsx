import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEmployee } from "../services/allApi";

function AddEmployee() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    department: "",
    salary: "",
  });
 const [formErrors, setFormErrors] = useState({});

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const errors = validate();
  setFormErrors(errors);

  if (Object.keys(errors).length === 0) {
    try {
      await addEmployee(data);
      alert("Employee Added Successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error adding employee:", error);
    }
  }
};

const validate = () => {
  const errors = {};

  if (!data.name.trim()) {
    errors.name = "Name is required";
  }

  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(data.email)) {
    errors.email = "Invalid email format";
  }

  if (!data.department) {
    errors.salary = "department is required";
  } 

    if (!data.salary) {
    errors.salary = "Salary is required";
  } else if (data.salary <= 0) {
    errors.salary = "Salary must be greater than 0";
  }
  return errors;
};


  return (
    <div className="min-h-screen flex items-center justify-center ">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-6 rounded-lg shadow"
      >
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
          Add Employee
        </h2>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={data.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            
          />
          {formErrors.name && <span className="text-red-500 text-sm mt-1">{formErrors.name}</span>}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={data.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {formErrors.email && <span className="text-red-500 text-sm mt-1">{formErrors.email}</span>}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Department
          </label>
          <input
            type="text"
            name="department"
            value={data.department}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {formErrors.email && <span className="text-red-500 text-sm mt-1">{formErrors.email}</span>}
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Salary
          </label>
          <input
            type="number"
            name="salary"
            value={data.salary}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {formErrors.salary && <span className="text-red-500 text-sm mt-1">{formErrors.salary}</span>}
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-5 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-5 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 transition"
          >
            Save Employee
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddEmployee;