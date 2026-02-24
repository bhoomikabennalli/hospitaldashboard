import { useState } from "react";
import "./App.css";
import {
  BedDouble,
  Users,
  Stethoscope,
  TrendingUp,
  Building2,
  ChevronDown
} from "lucide-react";

function App() {
  const hospitals = {
    "All Hospitals": {
      beds: 2230,
      doctors: 590,
      patients: 85500,
      rating: 4.6,
    },
    "City General Hospital": {
      beds: 450,
      doctors: 120,
      patients: 15600,
      rating: 4.8,
    },
    "Greenfield Medical Center": {
      beds: 320,
      doctors: 85,
      patients: 12400,
      rating: 4.6,
    },
    "Sunrise Healthcare": {
      beds: 580,
      doctors: 150,
      patients: 22000,
      rating: 4.9,
    },
    "MedPrime Hospital": {
      beds: 280,
      doctors: 70,
      patients: 9800,
      rating: 4.5,
    },
    "Apollo Wellness Center": {
      beds: 400,
      doctors: 110,
      patients: 18500,
      rating: 4.7,
    },
    "Heritage Medical Institute": {
      beds: 200,
      doctors: 55,
      patients: 7200,
      rating: 4.4,
    },
  };

  const hospitalNames = Object.keys(hospitals);

  const [selected, setSelected] = useState("All Hospitals");
  const [open, setOpen] = useState(false);

  const current = hospitals[selected];

  return (
    <div className="dashboard">
      {/* HEADER */}
      <div className="header">
        <div>
          <h1>Activity Dashboard</h1>
          <p>Track hospital performance and activity metrics</p>
        </div>

        {/* DROPDOWN */}
        <div className="custom-dropdown">
          <div
            className="dropdown-header"
            onClick={() => setOpen(!open)}
          >
            <div className="dropdown-left">
              <Building2 size={18} />
              <span>{selected}</span>
            </div>
            <ChevronDown size={18} />
          </div>

          {open && (
            <div className="dropdown-list">
              {hospitalNames.map((name) => (
                <div
                  key={name}
                  className={`dropdown-item ${
                    selected === name ? "active" : ""
                  }`}
                  onClick={() => {
                    setSelected(name);
                    setOpen(false);
                  }}
                >
                  {name}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CARDS */}
      <div className="cards">
        <div className="card">
          <div className="icon"><BedDouble size={20} /></div>
          <span className="growth">+5%</span>
          <h2>{current.beds}</h2>
          <p>Total Beds</p>
        </div>

        <div className="card">
          <div className="icon"><Users size={20} /></div>
          <span className="growth">+12%</span>
          <h2>{current.doctors}</h2>
          <p>Active Doctors</p>
        </div>

        <div className="card">
          <div className="icon"><Stethoscope size={20} /></div>
          <span className="growth">+8%</span>
          <h2>{current.patients.toLocaleString()}</h2>
          <p>Patients Served</p>
        </div>

        <div className="card">
          <div className="icon"><TrendingUp size={20} /></div>
          <h2>{current.rating}</h2>
          <p>Avg Rating</p>
        </div>
      </div>
    </div>
  );
}

export default App;