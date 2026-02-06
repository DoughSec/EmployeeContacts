import { useState } from "react";
import Homepage from "./components/Homepage";
import EmployeePage from "./components/EmployeePage";
import "./App.css"

const employees = [
  { id: 1, name: "James King", title: "President and CEO" },
  { id: 2, name: "Julie Taylor", title: "VP of Marketing" },
  { id: 3, name: "Eugene Lee", title: "CFO" },
  { id: 4, name: "John Williams", title: "VP of Engineering" },
  { id: 5, name: "Ray Moore", title: "VP of Sales" },
  { id: 6, name: "Paul Jones", title: "QA Manager" }
];

export default function App() {
  const [selectedEmployee, setSelectedEmployee] = useState(employees[1]);

  return (
    <>
      <div className="Home">
        <Homepage employees={employees} onSelectEmployee={setSelectedEmployee} />
      </div>
      <div className="Employee">
        <EmployeePage employee={selectedEmployee} />
      </div>
    </>
  );
}
