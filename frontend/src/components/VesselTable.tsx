import React from 'react';

type Vessel = {
  id: string;
  name: string;
  status: string;
  location: { lat: number; lng: number };
};

interface Props {
  vessels: Vessel[];
}

const VesselTable: React.FC<Props> = ({ vessels }) => (
  <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>Status</th>
        <th>Latitude</th>
        <th>Longitude</th>
      </tr>
    </thead>
    <tbody>
      {vessels.map(v => (
        <tr key={v.id}>
          <td>{v.name}</td>
          <td>{v.status}</td>
          <td>{v.location.lat}</td>
          <td>{v.location.lng}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default VesselTable;