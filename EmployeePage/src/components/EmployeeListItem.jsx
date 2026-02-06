export default function EmployeeListItem({ employees, onSelectEmployee }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "5px", height: "100%" }}>
            {employees.map((employee) => (
                <div key={employee.id} id="item" onClick={() => onSelectEmployee(employee)}>
                    <div className="item-avatar"></div>
                    <div className="item-text">
                        <h3>{employee.name}</h3>
                        <p>{employee.title}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}