export default function createDashboardPage(ctx) {
  return {
    dash() {
      const { DASHBOARD, $, E, IC, LKR, when, bd, can } = ctx;
      const data = DASHBOARD || {};
      const n = data.newCount || 0;
      const accepted = data.acceptedCount || 0;
      const rejected = data.rejectedCount || 0;
      const revenue = data.acceptedRevenue || 0;
      const availableDrivers = data.availableDrivers || 0;
      const hour = new Date().getHours();
      const name = ($('#un').textContent || '').split('@')[0];
      const rate = data.acceptanceRate || 0;
      const total = data.total || 0;
      const recent = data.recent || [];
      const kpi = (icon, color, label, value, note, route) => {
        const content = `<span class="ic ${color}">${IC[icon]}</span><div><small>${label}</small><b>${value}</b><em>${note}</em></div>`;
        return can(route === 'new' || route === 'accepted' ? 'bookings.view' : 'analytics.view')
          ? `<a class="st kp glass-card glass-lift" href="#${route}">${content}</a>`
          : `<div class="st kp glass-card">${content}</div>`;
      };
      const legend = (color, label, value) => `<p><i style="background:${color}"></i>${label}<span>${value}</span></p>`;
      const fleetRow = (icon, color, label, value, route) => `<a class="rw glass-row" href="#${route}"><span class="ic ${color}">${IC[icon]}</span><div><b>${label}</b></div><div class="r2"><span>${value}</span></div></a>`;
      const bookingStatus = data.settings?.maintenanceMode ? 'Maintenance mode' : data.settings?.onlineBookings === false ? 'Bookings paused' : 'Accepting bookings';
      const statusClass = data.settings?.maintenanceMode || data.settings?.onlineBookings === false ? 'no' : 'ok';

      return `<div class="dash-ref">
        <div class="dash-content">
          <header class="dash-welcome">
            <div>
              <span class="dash-eyebrow">Back office overview</span>
              <h2>Good ${hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening'}${name ? ', ' + E(name) : ''}</h2>
            </div>
            <div class="dash-status">${bd(bookingStatus, statusClass)}</div>
          </header>
          <div class="dash-grid">
            <section class="operation-card glass-card">
              <div class="ch"><div><small>Operations</small><h4>Website bookings</h4></div><span class="operation-more">•••</span></div>
              <div class="operation-orb"><div><b>${n}</b><span>New request${n == 1 ? '' : 's'}</span></div></div>
              <p>${n ? 'Waiting for a decision' : 'No requests waiting'}</p>
              ${can('bookings.view') ? `<div class="operation-actions">
                <a href="#new" class="operation-action">Review</a>
                <a href="#bookings" class="operation-action secondary">Details</a>
              </div>` : ''}
            </section>
            <div class="dash-main">
              <section class="balance-card glass-card">
                <div class="ch"><div><small>Revenue balance</small><h4>Accepted bookings</h4></div><span class="growth-pill">+${rate}%</span></div>
                <div class="balance-layout">
                  <div class="balance-copy"><b>${LKR(revenue)}</b><span>Your confirmed revenue</span></div>
                  <div class="mini-chart" aria-label="Revenue trend">${[38,52,44,68,58,76,61,82,72,88,64,79].map(v => `<i style="height:${v}%"></i>`).join('')}</div>
                </div>
              </section>
              <div class="dash-kpis">
                ${kpi('inbox', 'b', 'New requests', n, 'Waiting', 'new')}
                ${kpi('check', 'g', 'Accepted', accepted, 'Confirmed', 'accepted')}
                ${kpi('pct', 'o', 'Acceptance', rate + '%', 'Success rate', 'analytics')}
              </div>
              <div class="dash-bottom">
                <section class="recent-card glass-card">
                  <div class="ch"><div><small>Most recent</small><h4>Booking activity</h4></div>${can('bookings.view') ? '<a href="#bookings">View all</a>' : ''}</div>
                  ${recent.map(booking => {
                    const details = [can('bookings.view') ? booking.name : '', when(booking)].filter(Boolean).join(' · ');
                    const row = `<span class="ic b">${IC.fleet}</span><div><b>${E(booking.pickup)} to ${E(booking.dropoff)}</b><small>${E(details)}</small></div><div class="r2"><span>${LKR(booking.fare)}</span>${bd(booking.status, booking.status == 'Accepted' || booking.status == 'Completed' ? 'ok' : ['Rejected', 'Cancelled', 'No-show'].includes(booking.status) ? 'no' : '')}</div>`;
                    return can('bookings.view') ? `<a class="rw glass-row" href="#booking/${E(booking.id)}">${row}</a>` : `<div class="rw glass-row">${row}</div>`;
                  }).join('') || '<p class="sub">No bookings yet.</p>'}
                </section>
                <section class="overview-card glass-card">
                  <div class="ch"><div><small>Live overview</small><h4>Fleet & team</h4></div></div>
                  ${can('fleet.view') ? fleetRow('fleet', 'b', 'Vehicles', data.vehicleCount || 0, 'fleet') : ''}
                  ${can('drivers.view') ? fleetRow('drivers', 'g', 'Drivers available', availableDrivers + ' of ' + (data.driverCount || 0), 'drivers') : ''}
                  ${can('users.view') ? fleetRow('users', 'p', 'User accounts', data.userCount || 0, 'users') : ''}
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    }
  };
}