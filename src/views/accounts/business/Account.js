import {
  Avatar,
  Button,
  TextField,
  Box,
  Typography,
  Container,
} from "@mui/material";
import React, { useEffect, useState } from "react";

export default function Account() {
  const [photo, setPhoto] = useState(null); // actual file
  const [preview, setPreview] = useState(""); // preview URL

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [regNo, setRegNo] = useState('');
  const [companyType, setCompanyType] = useState('');
  const [skills, setSkills] = useState('');

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setPhoto(file);
    setPreview(URL.createObjectURL(file)); // update preview
  };

  useEffect(() => {
    const fetchAccount = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/account/get-details", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: localStorage.getItem("authToken"),
          },
        });

        const data = await response.json();
        if (response.ok) {
          setName(data.name || "");
          setEmail(data.email || "");
          setRegNo(data.reg_no || "");
          setCompanyType(data.company_type || "");
          setSkills((data.skills || []).join(", "));
          setPreview(data.image || "");
        } else {
          console.error("Failed to load account:", data.message);
        }
      } catch (error) {
        console.error("Error fetching account details:", error);
      }
    };

    fetchAccount();
  }, []);

  const handleAccountSubmit = async () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("reg_no", regNo);
    formData.append("company_type", companyType);
    formData.append("skills", skills);
    if (photo) formData.append("photo", photo);

    try {
      const res = await fetch("http://localhost:4000/api/account/update-details", {
        method: "POST",
        headers: {
          Authorization: localStorage.getItem("authToken"),
        },
        body: formData,
      });

      const result = await res.json();
      if (res.ok) {
        alert("Account updated successfully!");
      } else {
        alert("Error: " + result.message);
      }
    } catch (err) {
      console.error("Error updating account:", err);
      alert("An unexpected error occurred.");
    }
  };

  return (
    <Container
      sx={{
        backgroundColor: "white",
        borderRadius: "5px",
        boxShadow: 3,
        p: 2,
        maxWidth: "600px",
        height: "85vh",
        overflowY: "auto",
        margin: "auto",
      }}
    >
      <Box sx={{ textAlign: "center", width: "100%" }}>
        <label htmlFor="upload-photo">
          <input
            type="file"
            id="upload-photo"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handlePhotoChange}
          />
          <Avatar
            sx={{
              width: 100,
              height: 100,
              margin: "auto",
              cursor: "pointer",
              border: "2px solid #252526",
            }}
            src={preview}
          />
          <Typography variant="caption" display="block" sx={{ color: "gray", mt: 1 }}>
            Click to upload profile picture
          </Typography>
        </label>

        <Box sx={{ maxWidth: "80%", margin: "auto", mt: 3 }}>
          <TextField
            fullWidth
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Email ID"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Registration Number"
            value={regNo}
            onChange={(e) => setRegNo(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Company Type"
            value={companyType}
            onChange={(e) => setCompanyType(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Skills"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2, backgroundColor: "#252526", "&:hover": { backgroundColor: "#1e1e1e" } }}
            onClick={handleAccountSubmit}
          >
            Save Changes
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
