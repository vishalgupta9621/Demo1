import React, { useState } from "react";

const Registration = () => {
  const initialState = {
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    gender: "male",
    subjects: { english: true, maths: false, physics: false },
    resume: null,
    url: "",
    choice: "",
    about: "",
  };

  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData({
        ...formData,
        subjects: { ...formData.subjects, [name]: checked },
      });
    } else if (type === "file") {
      setFormData({ ...formData, [name]: e.target.files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleReset = () => {
    setFormData(initialState);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    alert("Form submitted! Check console for data.");
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.header}>Form in React</h2>
      <form onSubmit={handleSubmit} style={styles.formLayout}>
        
        <label style={styles.label}>First Name*</label>
        <input style={styles.input} type="text" name="firstName" value={formData.firstName} placeholder="Enter First Name" onChange={handleChange} required />

        <label style={styles.label}>Last Name*</label>
        <input style={styles.input} type="text" name="lastName" value={formData.lastName} placeholder="Enter Last Name" onChange={handleChange} required />

        <label style={styles.label}>Enter Email*</label>
        <input style={styles.input} type="email" name="email" value={formData.email} placeholder="Enter email" onChange={handleChange} required />

        <label style={styles.label}>Contact*</label>
        <input style={styles.input} type="tel" name="contact" value={formData.contact} placeholder="Enter Mobile number" onChange={handleChange} required />

        <label style={styles.label}>Gender*</label>
        <div style={styles.row}>
          <label><input type="radio" name="gender" value="male" checked={formData.gender === "male"} onChange={handleChange} /> Male</label>
          <label><input type="radio" name="gender" value="female" checked={formData.gender === "female"} onChange={handleChange} /> Female</label>
          <label><input type="radio" name="gender" value="other" checked={formData.gender === "other"} onChange={handleChange} /> Other</label>
        </div>

        <label style={styles.label}>Your best Subject</label>
        <div style={styles.row}>
          <label><input type="checkbox" name="english" checked={formData.subjects.english} onChange={handleChange} /> English</label>
          <label><input type="checkbox" name="maths" checked={formData.subjects.maths} onChange={handleChange} /> Maths</label>
          <label><input type="checkbox" name="physics" checked={formData.subjects.physics} onChange={handleChange} /> Physics</label>
        </div>

        <label style={styles.label}>Upload Resume*</label>
        <input style={styles.fileInput} type="file" name="resume" onChange={handleChange} required />

        <label style={styles.label}>Enter URL*</label>
        <input style={styles.input} type="url" name="url" value={formData.url} placeholder="Enter url" onChange={handleChange} required />

        <label style={styles.label}>Select your choice</label>
        <select style={styles.input} name="choice" value={formData.choice} onChange={handleChange}>
          <option value="">Select your Ans</option>
          <option value="opt1">Option 1</option>
          <option value="opt2">Option 2</option>
        </select>

        <label style={styles.label}>About</label>
        <textarea style={styles.textarea} name="about" value={formData.about} placeholder="About your self" onChange={handleChange} />

        <div style={styles.buttonContainer}>
          <button type="button" onClick={handleReset} style={styles.btn}>Reset</button>
          <button type="submit" style={styles.btn}>Submit</button>
        </div>
      </form>
    </div>
  );
};

const styles = {
  card: { maxWidth: "450px", margin: "30px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "10px", boxShadow: "0px 4px 10px rgba(0,0,0,0.1)", fontFamily: "sans-serif" },
  header: { textAlign: "center", color: "#45a049", marginBottom: "20px" },
  formLayout: { display: "flex", flexDirection: "column", gap: "8px" },
  label: { fontWeight: "bold", fontSize: "14px", marginTop: "10px" },
  input: { padding: "10px", borderRadius: "4px", border: "1px solid #ccc" },
  fileInput: { padding: "5px", border: "1px solid #ccc", borderRadius: "4px" },
  textarea: { padding: "10px", borderRadius: "4px", border: "1px solid #ccc", minHeight: "80px" },
  row: { display: "flex", gap: "15px", fontSize: "14px" },
  buttonContainer: { display: "flex", justifyContent: "space-between", marginTop: "20px" },
  btn: { backgroundColor: "#5cb85c", color: "white", padding: "12px 40px", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "16px" }
};

export default Registration;