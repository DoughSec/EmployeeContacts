import Header from "./Header";
import EmployeeList from "./EmployeeList";
import SearchBar from "./SearchBar";

export default function Homepage({ employees, onSelectEmployee }) {
    return (
        <>
            <Header />
            <SearchBar />
            <EmployeeList employees={employees} onSelectEmployee={onSelectEmployee} />
        </>
    );
}