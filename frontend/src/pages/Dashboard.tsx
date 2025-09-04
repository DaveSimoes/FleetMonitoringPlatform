import React, { useEffect, useState } from 'react';
import VesselTable from '../components/VesselTable';
import AlertList from '../components/AlertList';

const Dashboard = () => {
  const [vessels, setVessels] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch('/api/vessels').then(res => res.json()).then(setVessels);
    fetch('/api/alerts').then(res => res.json()).then(setAlerts);
  }, []);

  return (
    <main>
      <h1>Fleet Monitoring Dashboard</h1>
      <section>
        <h2>Vessels</h2>
        <VesselTable vessels={vessels} />
      </section>
      <section>
        <h2>Alerts</h2>
        <AlertList alerts={alerts} />
      </section>
    </main>
  );
};

export default Dashboard;