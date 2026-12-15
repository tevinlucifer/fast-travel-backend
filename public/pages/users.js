export default function createUsersPage(ctx) {
  return {
    users() {
      const { US, head, T, E, bd, can } = ctx;
      const actions = [
        can('users.create') ? '<button class="btn glass-btn" id="addUs">+ Add user</button>' : '',
        can('roles.manage') ? '<a class="btn o glass-btn" href="#roles">Roles</a>' : '',
      ].filter(Boolean).join('');
      const table = can('users.view')
        ? T(['Name', 'Email', 'Phone', 'Role', 'Status', 'Action'], US.map(user => {
          const edit = can('users.edit') && !user.protected
            ? `<button class="btn o s glass-btn" data-edu="${E(user.id)}">Edit</button>`
            : '';
          const remove = can('users.delete') && !user.protected
            ? `<button class="btn r s glass-btn" data-rmu="${E(user.id)}">Remove</button>`
            : '';
          return `<tr class="glass-row"><td>${E(user.name)}</td><td>${E(user.email)}</td><td>${E(user.phone || '—')}</td><td>${bd(user.role, 'in')}</td><td>${bd(user.status, user.status == 'Active' ? 'ok' : 'no')}</td><td>${edit} ${remove}</td></tr>`;
        }).join(''))
        : '<div class="cd glass-card"><p>You can use the user actions enabled for your role, but do not have permission to view the account list.</p></div>';
      return head('Users and roles', can('users.view') ? US.length + ' accounts' : 'Manage access roles', actions) + table;
    },
    roles() {
      const { ROLES, PERMISSION_CATALOG, head, T, E, can } = ctx;
      const actions = can('roles.manage') ? '<button class="btn glass-btn" data-role-new>+ Create role</button>' : '';
      const table = T(['Role', 'Permission count', 'Actions'], ROLES.map(role => {
        const edit = can('roles.manage') && !role.locked
          ? `<button class="btn o s glass-btn" data-role-edit="${E(role.name)}">Edit permissions</button>`
          : '';
        const remove = can('roles.manage') && !role.builtIn
          ? `<button class="btn r s glass-btn" data-role-delete="${E(role.name)}">Delete</button>`
          : '';
        const count = role.permissions.length;
        const label = PERMISSION_CATALOG.length ? `${count} of ${PERMISSION_CATALOG.length}` : String(count);
        return `<tr class="glass-row"><td>${E(role.name)}${role.locked ? ' · protected' : role.builtIn ? ' · built-in' : ''}</td><td>${label}</td><td>${edit} ${remove}</td></tr>`;
      }).join(''));
      return head('Roles and permissions', 'Choose exactly which modules and actions each role can access.', actions) +
        '<p class="sub">The Owner role always has full access. Built-in roles can be configured but not deleted; custom roles cannot be deleted while assigned to users.</p>' +
        table;
    }
  };
}