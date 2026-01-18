
import './App.css'

import AddEmployee from './pages/AddEmployee'
import EmployeeList from './pages/EmployeeList'
import EditEployee from './pages/EditEployee'
import { Route , Routes } from 'react-router-dom'
function App() {


  return (
    <>
      <Routes >
        <Route path='/' element={<EmployeeList/>}/>
         <Route path='/add' element={<AddEmployee/>}/>
          <Route path='/edit/:id' element={<EditEployee/>}/>
      </Routes>
    </>
  )
}

export default App
