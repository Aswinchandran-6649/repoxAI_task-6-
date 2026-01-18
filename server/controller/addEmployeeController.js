const employee = require('../model/employeeModel')


exports.addEmployeeController = async (req, res) => {
     console.log('add controller');
    const { name, email, department, salary } = req.body


    try {
        const existingEmployee = await employee.findOne({ email })

        if (existingEmployee) {
            return res.status(409).json({ message: 'Employee already exists' })
        }

        const newEmployee = new employee({
            name,
            email,
            department,
            salary
        })

        await newEmployee.save()

        res.status(201).json({ message: 'Employee added successfully' })

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

exports.getEmployeeController=async(req,res)=>{
    try {
        const employees= await employee.find()
        res.status(200).json(employees)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.deleteEmployeeController = async (req, res) => {
     console.log('inside delete controller ');
  const { id } = req.params;

  try {
    const deletedEmployee = await employee.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getSingleEmployeeController = async (req, res) => {
    console.log('inside getsingle employee ');
    
  try {
    const emp = await employee.findById(req.params.id);
    if (!emp) return res.status(404).json( 'Employee not found');
    res.status(200).json(emp);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.updateEmployeeController = async (req, res) => {
    console.log('inside update controller');
    
  const { name, email, department, salary } = req.body;

  try {
    const emp = await employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });

    
    const updates = { name, email, department, salary };
    Object.keys(updates).forEach(key => {
      if (updates[key] !== undefined) {
        emp[key] = updates[key];
      }
    });

    await emp.save();

    res.status(200).json({ message: 'Employee updated successfully', emp });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
