import { useEffect } from "react";
import { useState } from "react";

function Emp() {
    const [emp, setEmp] = useState({
        name: '',
        age: '',
        designation: ''})

        useEffect(() => {
        // Simulate fetching employee data
        const fetchData = async () => {
            const response = await fetch('/api/employee');
            const data = await response.json();
            setEmp(data);
        };

        fetchData();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmp((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you could send emp data to an API
        alert(`Employee Updated: ${emp.name}, ${emp.age}, ${emp.designation}`);
    };

    return (
        <div style={{
            maxWidth: 400,
            margin: '40px auto',
            padding: 24,
            borderRadius: 12,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            background: '#fff',
            fontFamily: 'Arial, sans-serif',
        }}>
            <h2 style={{ textAlign: 'center', marginBottom: 24 }}>Employee Component</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <label style={{ display: 'flex', flexDirection: 'column', fontWeight: 500 }}>
                    Name:
                    <input type="text" name="name" value={emp.name} onChange={handleChange} style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc', marginTop: 4 }} />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', fontWeight: 500 }}>
                    Age:
                    <input type="number" name="age" value={emp.age} onChange={handleChange} style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc', marginTop: 4 }} />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', fontWeight: 500 }}>
                    Designation:
                    <input type="text" name="designation" value={emp.designation} onChange={handleChange} style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc', marginTop: 4 }} />
                </label>
                <button type="submit" style={{
                    padding: '10px 0',
                    borderRadius: 6,
                    border: 'none',
                    background: '#007bff',
                    color: '#fff',
                    fontWeight: 600,
                    cursor: 'pointer',
                    marginTop: 8,
                }}>Update Employee</button>
            </form>
            <hr style={{ margin: '24px 0' }} />
            <div style={{ textAlign: 'center' }}>
                <p><strong>Name:</strong> {emp.name}</p>
                <p><strong>Age:</strong> {emp.age}</p>
                <p><strong>Designation:</strong> {emp.designation}</p>
            </div>
        </div>
    );
}

export default Emp;
