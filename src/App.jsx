import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    gender: "",
    skills: [],
    country: "",
    message: "",
    dob: "",
    agree: false,
    file: null,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox" && name === "skills") {
      setFormData((prev) => ({
        ...prev,
        skills: checked
          ? [...prev.skills, value]
          : prev.skills.filter((skill) => skill !== value),
      }));
    } else if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else if (type === "file") {
      setFormData((prev) => ({
        ...prev,
        file: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted! Check console.");
  };

  return (
    <div>
      <h2>React Form Example</h2>

      <form onSubmit={handleSubmit}>
        {/* Text */}
        <label>Name:</label><br />
        <input type="text" name="name" value={formData.name} onChange={handleChange} />
        <br /><br />

        {/* Email */}
        <label>Email:</label><br />
        <input type="email" name="email" value={formData.email} onChange={handleChange} />
        <br /><br />

        {/* Password */}
        <label>Password:</label><br />
        <input type="password" name="password" value={formData.password} onChange={handleChange} />
        <br /><br />

        {/* Number */}
        <label>Age:</label><br />
        <input type="number" name="age" value={formData.age} onChange={handleChange} />
        <br /><br />

        {/* Radio */}
        <label>Gender:</label><br />
        <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
        <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
        <input type="radio" name="gender" value="Other" onChange={handleChange} /> Other
        <br /><br />

        {/* Checkbox group */}
        <label>Skills:</label><br />
        <input type="checkbox" name="skills" value="Java" onChange={handleChange} /> Java
        <input type="checkbox" name="skills" value="React" onChange={handleChange} /> React
        <input type="checkbox" name="skills" value="SQL" onChange={handleChange} /> SQL
        <br /><br />

        {/* Select */}
        <label>Country:</label><br />
        <select name="country" value={formData.country} onChange={handleChange}>
          <option value="">Select</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="UK">UK</option>
        </select>
        <br /><br />

        {/* Textarea */}
        <label>Message:</label><br />
        <textarea name="message" value={formData.message} onChange={handleChange}></textarea>
        <br /><br />

        {/* Date */}
        <label>Date of Birth:</label><br />
        <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
        <br /><br />

        {/* File */}
        <label>Upload Resume:</label><br />
        <input type="file" name="file" onChange={handleChange} />
        <br /><br />

        {/* Single Checkbox */}
        <input
          type="checkbox"
          name="agree"
          checked={formData.agree}
          onChange={handleChange}
        /> I agree to terms
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
