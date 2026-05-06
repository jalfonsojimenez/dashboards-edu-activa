import { NavLink } from "react-router-dom";

const sidebarConfig = {
  teacher: {
    photoLabel: "foto",
    heading: "Institución",
    subheading: "Nombre del profesor",
    menuItems: [
      { label: "Dashboard", to: "/dashboard/profesor" },
      { label: "Cursos", to: "#" },
      // {
      //   label: "Recursos",
      //   children: [
      //     { label: "Casos", to: "#" },
      //     { label: "Simuladores", to: "#" },
      //   ],
      // },
      // { label: "Alumnos", to: "#" },
      // { label: "Configuración", to: "#" },
      { label: "Log out", to: "#" },
    ],
  },

  institution: {
    photoLabel: "logo",
    heading: "Instituto Edu-Activa",
    subheading: "Panel institucional",
    menuItems: [
      { label: "Dashboard institucional", to: "/dashboard/institucion" },
      { label: "Profesores", to: "#" },
      { label: "Cursos", to: "#" },
      {
        label: "Recursos",
        children: [
          { label: "Casos", to: "#" },
          { label: "Simuladores", to: "#" },
        ],
      },
      { label: "Alumnos", to: "#" },
      { label: "Configuración", to: "#" },
      { label: "Log out", to: "#" },
    ],
  },
};

function Sidebar({ role = "teacher" }) {
  const config = sidebarConfig[role] || sidebarConfig.teacher;

  return (
    <aside className="sidebar">
      <div className="sidebar-photo">{config.photoLabel}</div>

      <div className="sidebar-profile">
        <p className="sidebar-institution">{config.heading}</p>
        <p className="sidebar-name">{config.subheading}</p>
      </div>

      <nav className="sidebar-menu">
        <ul>
          {config.menuItems.map((item) => (
            <li key={item.label} className="sidebar-item">
              {item.to ? (
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    isActive ? "sidebar-link active" : "sidebar-link"
                  }
                >
                  {item.label}
                </NavLink>
              ) : (
                <div className="sidebar-link">{item.label}</div>
              )}

              {item.children ? (
                <ul className="sidebar-submenu">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <NavLink
                        to={child.to}
                        className={({ isActive }) =>
                          isActive ? "sidebar-sublink active" : "sidebar-sublink"
                        }
                      >
                        {child.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </nav>

    </aside>
  );
}

export default Sidebar;
