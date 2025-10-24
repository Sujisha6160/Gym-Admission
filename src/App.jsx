import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    plan: "",
    time: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `--- Gym Membership Form ---
Full Name: ${formData.name}
Age: ${formData.age}
Gender: ${formData.gender}
Membership Plan: ${formData.plan}
Preferred Time: ${formData.time}`
    );
  };

  const handleClear = () => {
    setFormData({
      name: "",
      age: "",
      gender: "",
      plan: "",
      time: "",
    });
  };

  return (
    <div className="app-background">
      <div className="form-card">
        <h2>Join Our Gym</h2>
        <p className="subtitle">Fill the details to get your membership</p>
        <form onSubmit={handleSubmit} className="gym-form">
          {/* Full Name */}
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Age */}
          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>

          {/* Gender */}
          <div className="form-group">
            <label>Gender</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                />{" "}
                Male
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                />{" "}
                Female
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Other"
                  checked={formData.gender === "Other"}
                  onChange={handleChange}
                />{" "}
                Other
              </label>
            </div>
          </div>

          {/* Membership Plan */}
          <div className="form-group">
            <label>Membership Plan</label>
            <select
              name="plan"
              value={formData.plan}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Plan --</option>
              <option value="Monthly">Monthly</option>
              <option value="Quarterly">Quarterly</option>
              <option value="Yearly">Yearly</option>
            </select>
          </div>

          {/* Preferred Time */}
          <div className="form-group">
            <label>Preferred Time</label>
            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Time --</option>
              <option value="Morning">Morning</option>
              <option value="Afternoon">Afternoon</option>
              <option value="Evening">Evening</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="button-group">
            <button type="submit" className="btn-submit">
              Submit
            </button>
            <button type="button" onClick={handleClear} className="btn-clear">
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
