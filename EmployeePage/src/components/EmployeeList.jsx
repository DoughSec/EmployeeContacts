import EmployeeListItem from "./EmployeeListItem";

export default function EmployeeList({ employees, onSelectEmployee }) {
    return (
        <div className="home-list">
            <EmployeeListItem employees={employees} onSelectEmployee={onSelectEmployee} />
        </div>
    );
}