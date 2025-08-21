import { useState } from "react";

export default function Profile() {
 
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    password: "", 
  });

  
  const [errors, setErrors] = useState({});

 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  
  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    let validationErrors = {};

    if (!profile.name.trim()) validationErrors.name = "Name is required";
    if (!validateEmail(profile.email)) validationErrors.email = "Email is invalid";

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      
      console.log("Profile saved:", profile);
      alert("Profile saved successfully!");
     
      setProfile((prev) => ({ ...prev, password: "" }));
    }
  };

  return (
    <div style={{ maxWidth: "450px", margin: "auto" }}>
      <h1 style={{ marginBottom: "1.5rem", fontSize: "1.8rem" }}>👤 Profile Settings</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={profile.name}
            onChange={handleChange}
            className={errors.name ? "input-error" : ""}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={profile.password}
            onChange={handleChange}
            placeholder="••••••••"
            autoComplete="new-password"
          />
          <small style={{ color: "#6b7280" }}>
            Leave blank to keep current password
          </small>
        </div>

        <button type="submit" className="btn-primary">
          Save Changes
        </button>
      </form>
    </div>
  );
}
