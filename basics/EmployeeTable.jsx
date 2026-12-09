import React from "react";
const employees = [
  { id: 1, name: "Asha Patel", department: "Engineering", salary: 72000 },
  { id: 2, name: "Ravi Kumar", department: "Marketing", salary: 48000 },
  { id: 3, name: "Mina Shah", department: "Finance", salary: 56000 },
];
const cellStyle = { border: "1px solid #bbb", padding: "10px 14px", textAlign: "left" };
export default function EmployeeTable() {
  return <section style={{ padding: 24, fontFamily: "Arial, sans-serif" }}><h2>Employees</h2>
    <table style={{ borderCollapse: "collapse", minWidth: 520 }}>
      <thead><tr>{["ID", "Name", "Department", "Salary"].map((heading) => <th key={heading} style={cellStyle}>{heading}</th>)}</tr></thead>
      <tbody>{employees.map((employee) => <tr key={employee.id} style={{ backgroundColor: employee.salary > 50000 ? "#e6f7e9" : "#fff" }}>
        <td style={cellStyle}>{employee.id}</td><td style={cellStyle}>{employee.name}</td><td style={cellStyle}>{employee.department}</td><td style={cellStyle}>{"$"}{employee.salary.toLocaleString()}</td>
      </tr>)}</tbody>
    </table><p style={{ color: "#287a3d" }}>Green rows have a salary above $50,000.</p></section>;
}
