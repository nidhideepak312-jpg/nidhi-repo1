import React, { useState, useEffect } from 'react';

const Dashboard = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://api.example.com/stats')
            .then(res => res.json())
            .then(json => {
                setData(json);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading Analytics...</div>;

    return (
        <section className="dashboard-grid">
            {data.map(item => (
                <div key={item.id} className="stat-card">
                    <h3>{item.label}</h3>
                    <p>{item.value}</p>
                </div>
            ))}
        </section>
    );
};

export default Dashboard;