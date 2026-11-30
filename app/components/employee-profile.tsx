type Employee = {
    id: number;
    name: string;
    email: string;
    company: {
        name: string;
    };
};

export default async function EmployeeProfile() {
    let employee: Employee;

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch employee");
        }

        employee = await response.json();

    } catch {
        return <p>Failed to load employee profile.</p>;
    }

    return (
        <div>
            <h2>Employee Profile</h2>
            <p>{employee.name}</p>
            <p>{employee.email}</p>
            <p>{employee.company.name}</p>
        </div>
    );
}