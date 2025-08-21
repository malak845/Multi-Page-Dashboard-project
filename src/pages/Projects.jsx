import { useState } from "react";

export default function ClientsProjects() {
  const [clients] = useState([
    {
      id: 1,
      name: "Client A",
      projects: [
        { id: 1, name: "Redesign Website", status: "Completed", deadline: "2025-07-15" },
        { id: 2, name: "SEO Optimization", status: "In Progress", deadline: "2025-08-10" },
      ],
    },
    {
      id: 2,
      name: "Client B",
      projects: [
        { id: 3, name: "Mobile App UI", status: "In Progress", deadline: "2025-08-01" },
        { id: 4, name: "Marketing Campaign", status: "Pending", deadline: "2025-08-20" },
      ],
    },
  ]);

  const formatDate = (dateStr) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateStr).toLocaleDateString(undefined, options);
  };

  const statusClass = (status) => {
    switch (status.toLowerCase()) {
      case "completed": return "status completed";
      case "in progress": return "status progress";
      case "pending": return "status pending";
      default: return "status";
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: "1.5rem", fontSize: "1.8rem" }}>📁 Client Projects</h1>

      {clients.map((client) => (
        <section key={client.id} style={{ marginBottom: "2rem" }}>
          <h2 style={{ marginBottom: "0.5rem" }}>{client.name}</h2>

          <div style={{ overflowX: "auto" }}>
            <table className="projects-table">
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Status</th>
                  <th>Deadline</th>
                </tr>
              </thead>
              <tbody>
                {client.projects.map(({ id, name, status, deadline }) => (
                  <tr key={id}>
                    <td>{name}</td>
                    <td><span className={statusClass(status)}>{status}</span></td>
                    <td>{formatDate(deadline)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
