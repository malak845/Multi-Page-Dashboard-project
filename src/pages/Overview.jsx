import { useState } from "react";
import "../styles/Overview.css";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Overview() {

  const [summary] = useState({
    totalProjects: 12,
    totalEarnings: 8200,
    tasksDue: 5,
  });

  
  const [activities] = useState([
    { id: 1, text: '✅ Completed project "Redesign Website"' },
    { id: 2, text: '💼 Started new project "Mobile App UI"' },
    { id: 3, text: '📩 Received payment from Client A' },
    { id: 4, text: '🕒 Task "Update portfolio" is due tomorrow' },
  ]);

  
  const [chartData] = useState({
    labels: [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ],
    datasets: [
      {
        label: "Earnings ($)",
        data: [500, 1200, 900, 1500, 1100, 1700, 1400, 1300, 900, 1500, 1600, 1800],
        backgroundColor: "#3b82f6",
        borderRadius: 5,
      },
    ],
  });

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Monthly Earnings",
        font: {
          size: 18,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 500,
        },
      },
    },
  };

  return (
    <div>
      <h1 style={{ marginBottom: "1.5rem", fontSize: "1.8rem" }}>
        📊 Dashboard Overview
      </h1>

      <div className="card-grid">
        <div className="card1">
          <h4>Total Projects</h4>
          <h2>{summary.totalProjects}</h2>
        </div>
        <div className="card1">
          <h4>Total Earnings</h4>
          <h2>${summary.totalEarnings.toLocaleString()}</h2>
        </div>
        <div className="card1">
          <h4>Tasks Due</h4>
          <h2>{summary.tasksDue}</h2>
        </div>
      </div>

  
    
      <div className="card" style={{ marginBottom: "2rem" }}>
        <h4>Recent Activity</h4>
        <ul style={{ marginTop: "1rem", lineHeight: "1.8", paddingLeft: "1.2rem" }}>
          {activities.map(({ id, text }) => (
            <li key={id}>{text}</li>
          ))}
        </ul>
      </div>

   
      <div className="card" style={{ padding: "1rem 2rem" }}>
        <Bar options={options} data={chartData} />
      </div>
    </div>
  );
}
