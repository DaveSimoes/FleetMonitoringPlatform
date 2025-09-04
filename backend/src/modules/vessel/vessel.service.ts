import { Injectable } from '@nestjs/common';

interface Vessel {
  id: string;
  name: string;
  location: { lat: number; lng: number };
  status: string;
}

@Injectable()
export class VesselService {
  private vessels: Vessel[] = [
    { id: '1', name: 'Poseidon', location: { lat: -22.9, lng: -43.2 }, status: 'Active' },
    { id: '2', name: 'Neptune', location: { lat: -23.4, lng: -44.1 }, status: 'Docked' },
  ];

  findAll(): Vessel[] {
    return this.vessels;
  }

  findById(id: string): Vessel | undefined {
    return this.vessels.find(v => v.id === id);
  }
}.