import { Avatar, Button, TextField, Tabs, Tab, Box, Typography, Container } from "@mui/material";
import React, { useState } from "react";

export default function FreelancerProfile() {
  const [tabValue, setTabValue] = useState(0);
  const [profilePic, setProfilePic] = useState(null);

  const handleChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfilePic(URL.createObjectURL(file));
    }
  };

  return (
    <Container
      sx={{
        backgroundColor: "white",
        borderRadius: "5px",
        boxShadow: 3,
        p: 2,
        maxWidth: "108%",
        height: "85vh",
        overflowY: "auto",
        margin: "auto",
      }}
    >
      <Tabs
        value={tabValue}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ 
          mb: 2, 
          borderBottom: "2px solid #ddd",
          "& .MuiTab-root": { color: "#000" }, // Default color
          "& .MuiTab-root:hover": { backgroundColor: "#252526", color: "white" }, // Hover effect
          // "& .Mui-selected": { color: "white", backgroundColor: "#252526" } // Active tab color
        }}
      >
        <Tab label="Basic Details" />
        <Tab label="Professional Summary" />
        <Tab label="Education" />
        <Tab label="Work Experience" />
        <Tab label="Projects" />
      </Tabs>

      {/* Basic Details */}
      {tabValue === 0 && (
        <Box sx={{ textAlign: "center", width: "100%" }}>
          <label htmlFor="upload-photo">
            <input
              type="file"
              id="upload-photo"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleImageChange}
            />
            <Avatar
              sx={{
                width: 100,
                height: 100,
                margin: "auto",
                cursor: "pointer",
                border: "2px solid #252526",
              }}
              src={profilePic}
            />
            <Typography variant="caption" display="block" sx={{ color: "gray", mt: 1 }}>
              Click to upload profile picture
            </Typography>
          </label>
          <Box sx={{ maxWidth: "80%", margin: "auto" }}>
            <TextField fullWidth label="Full Name" sx={{ mt: 2 }} />
            <TextField fullWidth label="Email Address" sx={{ mt: 2 }} />
            <TextField fullWidth label="Phone Number" sx={{ mt: 2 }} />
            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 2, backgroundColor: "#252526", "&:hover": { backgroundColor: "#1e1e1e" } }}
            >
              Make Changes
            </Button>
          </Box>
        </Box>
      )}

      {/* Professional Summary */}
      {tabValue === 1 && (
        <Box sx={{ maxWidth: "80%", margin: "auto" }}>
          <TextField fullWidth label="About" multiline rows={3} sx={{ mt: 2 }} />
          <TextField fullWidth label="Skills" sx={{ mt: 2 }} />
          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2, backgroundColor: "#252526", "&:hover": { backgroundColor: "#1e1e1e" } }}
          >
            Make Changes
          </Button>
        </Box>
      )}

      {/* Education */}
      {tabValue === 2 && (
        <Box sx={{ maxWidth: "80%", margin: "auto" }}>
          <TextField fullWidth label="Institute Name" sx={{ mt: 2 }} />
          <TextField fullWidth label="Degree Name" sx={{ mt: 2 }} />
          <TextField fullWidth label="Start Date" type="date" InputLabelProps={{ shrink: true }} sx={{ mt: 2 }} />
          <TextField fullWidth label="End Date" type="date" InputLabelProps={{ shrink: true }} sx={{ mt: 2 }} />
          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2, backgroundColor: "#252526", "&:hover": { backgroundColor: "#1e1e1e" } }}
          >
            Make Changes
          </Button>
        </Box>
      )}

      {/* Work Experience */}
      {tabValue === 3 && (
        <Box sx={{ maxWidth: "80%", margin: "auto" }}>
          <TextField fullWidth label="Company Name" sx={{ mt: 2 }} />
          <TextField fullWidth label="Position" sx={{ mt: 2 }} />
          <TextField fullWidth label="Start Date" type="date" InputLabelProps={{ shrink: true }} sx={{ mt: 2 }} />
          <TextField fullWidth label="End Date" type="date" InputLabelProps={{ shrink: true }} sx={{ mt: 2 }} />
          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2, backgroundColor: "#252526", "&:hover": { backgroundColor: "#1e1e1e" } }}
          >
            Make Changes
          </Button>
        </Box>
      )}

      {/* Projects */}
      {tabValue === 4 && (
        <Box sx={{ maxWidth: "80%", margin: "auto" }}>
          <TextField fullWidth label="Project Name" sx={{ mt: 2 }} />
          <TextField fullWidth label="Brief Description" multiline rows={3} sx={{ mt: 2 }} />
          <TextField fullWidth label="Project Link" sx={{ mt: 2 }} />
          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2, backgroundColor: "#252526", "&:hover": { backgroundColor: "#1e1e1e" } }}
          >
            Make Changes
          </Button>
        </Box>
      )}
    </Container>
  );
}
