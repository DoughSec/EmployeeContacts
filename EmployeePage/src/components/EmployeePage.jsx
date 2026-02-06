export default function EmployeePage({ employee }) {
    return (
        <>
            <div className="employee-header">
                <span>&lt;</span>
                <h1>Employee</h1>
            </div>

            <div className="employee-card">
                <div className="employee-info">
                    <div className="employee-avatar"></div>
                    <div className="employee-details">
                        <h2>{employee.name}</h2>
                        <p>{employee.title}</p>
                    </div>
                </div>

                <div className="employee-contact">
                    <div>
                        <h3>Call Office</h3>
                        <p>781-000-0002</p>
                    </div>
                    <span className="contact-arrow">&gt;</span>
                </div>

                <div className="employee-contact">
                    <div>
                        <h3>Call Mobile</h3>
                        <p>617-000-0002</p>
                    </div>
                    <span className="contact-arrow">&gt;</span>
                </div>

                <div className="employee-contact">
                    <div>
                        <h3>SMS</h3>
                        <p>617-000-0002</p>
                    </div>
                    <span className="contact-arrow">&gt;</span>
                </div>

                <div className="employee-contact">
                    <div>
                        <h3>Email</h3>
                        <p>jtaylor@fakemail.com</p>
                    </div>
                    <span className="contact-arrow">&gt;</span>
                </div>
            </div>
        </>
    );
}