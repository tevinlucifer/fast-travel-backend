export default function createDriversPage(ctx) {
  return {
    drivers() {
      const { DR, head, T, E, CFG, can, bd } = ctx;
      const count = status => DR.filter(driver => driver.status == status).length;
      const addButton = can('drivers.create') ? '<button class="btn glass-btn" id="addDr">+ Add driver</button>' : '';
      return head('Drivers', DR.length + ' registered · ' + count('Available') + ' available · ' + count('Unavailable') + ' unavailable · ' + count('On trip') + ' on trip', addButton) +
        `<div class="cd glass-card"><h4>Driver availability rules</h4><p>${E(CFG.driverAvailabilityRules || 'No additional availability rules configured.')}</p><p>Only drivers marked Available can be assigned to new accepted trips.</p></div>` +
        T(['Name', 'Phone', 'City', 'Vehicle type', 'Licence', 'Availability', 'Since', 'Action'], DR.map(driver => {
          const availability = can('drivers.status')
            ? `<div class="sb">${['Available', 'Unavailable', 'On trip'].map(status => `<button class="glass-pill ${status.replace(' ', '')} ${driver.status == status ? 'on' : ''}" data-st="${status}" data-id="${E(driver.id)}">${status}</button>`).join('')}</div>`
            : bd(driver.status);
          const edit = can('drivers.edit') ? `<button class="btn o s glass-btn" data-edd="${E(driver.id)}">Edit</button>` : '';
          const remove = can('drivers.delete') ? `<button class="btn r s glass-btn" data-rmd="${E(driver.id)}">Remove</button>` : '';
          return `<tr class="glass-row"><td>${E(driver.name)}</td><td>${E(driver.phone)}</td><td>${E(driver.city || '—')}</td><td>${E(driver.vehicleType || '—')}</td><td>${E(driver.license || '—')}</td><td>${availability}</td><td>${new Date(driver.updatedAt).toLocaleString()}</td><td>${edit} ${remove}</td></tr>`;
        }).join(''));
    }
  };
}