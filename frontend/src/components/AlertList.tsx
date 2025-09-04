import React from 'react';

type Alert = {
  id: string;
  vesselId: string;
  type: string;
  message: string;
  timestamp: number;
};

interface Props {
  alerts: Alert[];
}

const AlertList: React.FC<Props> = ({ alerts }) => (
  <ul>
    {alerts.map(alert => (
      <li key={alert.id}>
        <strong>{alert.type}</strong> (Vessel {alert.vesselId}): {alert.message} [{new Date(alert.timestamp).toLocaleString()}]
      </li>
    ))}
  </ul>
);

export default AlertList;