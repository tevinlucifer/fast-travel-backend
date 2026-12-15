export default function createFleetPage(ctx) {
  return {
    fleet() {
      const { FLEET, head, T, E, CFG, can } = ctx;
      const types = { Sedan: 'Sedan Cars', SUV: 'SUV', KDH: 'KDH', Hatchback: 'Hatchback' };
      const actions = can('fleet.create') ? '<button class="btn glass-btn" id="addVe">+ Add vehicle</button>' : '';
      return head('Fleet', FLEET.length + ' vehicles', actions) +
        `<div class="cd glass-card"><h4>Booking capacity rules</h4><p>Global limit: ${E(CFG.maxPassengers ?? '—')} passengers per booking</p><p>Category occupancy limits: ${E(CFG.vehicleOccupancyLimits || 'Not set')}</p><p>Per-day category caps: ${E(CFG.vehicleCounts || 'Not set')}</p></div>` +
        T(['Vehicle', 'Type', 'Plate', 'Colour', 'Seats', 'A/C', 'Action'], FLEET.map(vehicle => {
          const edit = can('fleet.edit') ? `<button class="btn o s glass-btn" data-edv="${E(vehicle.id)}">Edit</button>` : '';
          const remove = can('fleet.delete') ? `<button class="btn r s glass-btn" data-rmv="${E(vehicle.id)}">Remove</button>` : '';
          return `<tr class="glass-row"><td>${E(vehicle.name)}<br><small>${E(vehicle.model || '')}</small></td><td>${E(types[vehicle.type] || vehicle.type)}</td><td>${E(vehicle.plate)}</td><td>${E(vehicle.color || '—')}</td><td>${E(vehicle.seats || '—')}</td><td>${E(vehicle.ac || '—')}</td><td>${edit} ${remove}</td></tr>`;
        }).join(''));
    }
  };
}