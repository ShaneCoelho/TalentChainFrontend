import {
  Avatar,
  Button,
  TextField,
  Tabs,
  Tab,
  Box,
  Typography,
  Container,
} from "@mui/material";
import React, { useState } from "react";

export default function FreelancerProfile() {
  const [tabValue, setTabValue] = useState(0);
  const [profilePic, setProfilePic] = useState(null);

  const [educationList, setEducationList] = useState([
    { institute: "", degree: "", start: "", end: "" },
  ]);

  const [experienceList, setExperienceList] = useState([
    { company: "", position: "", start: "", end: "" },
  ]);

  const [projectList, setProjectList] = useState([
    { name: "", description: "", link: "" },
  ]);

  const handleChange = (event, newValue) => setTabValue(newValue);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfilePic(URL.createObjectURL(file));
    }
  };

  // Handlers for Education
  const handleEducationChange = (index, field, value) => {
    const updated = [...educationList];
    updated[index][field] = value;
    setEducationList(updated);
  };

  const handleAddEducation = () =>
    setEducationList([...educationList, { institute: "", degree: "", start: "", end: "" }]);

  const handleRemoveEducation = (index) => {
    const updated = [...educationList];
    updated.splice(index, 1);
    setEducationList(updated);
  };

  // Handlers for Work Experience
  const handleExperienceChange = (index, field, value) => {
    const updated = [...experienceList];
    updated[index][field] = value;
    setExperienceList(updated);
  };

  const handleAddExperience = () =>
    setExperienceList([...experienceList, { company: "", position: "", start: "", end: "" }]);

  const handleRemoveExperience = (index) => {
    const updated = [...experienceList];
    updated.splice(index, 1);
    setExperienceList(updated);
  };

  // Handlers for Projects
  const handleProjectChange = (index, field, value) => {
    const updated = [...projectList];
    updated[index][field] = value;
    setProjectList(updated);
  };

  const handleAddProject = () =>
    setProjectList([...projectList, { name: "", description: "", link: "" }]);

  const handleRemoveProject = (index) => {
    const updated = [...projectList];
    updated.splice(index, 1);
    setProjectList(updated);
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
          "& .MuiTab-root": { color: "#000" },
          "& .MuiTab-root:hover": {
            backgroundColor: "#252526",
            color: "white",
          },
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
            <Typography
              variant="caption"
              display="block"
              sx={{ color: "gray", mt: 1 }}
            >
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
              sx={{
                mt: 2,
                backgroundColor: "#252526",
                "&:hover": { backgroundColor: "#1e1e1e" },
              }}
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
            sx={{
              mt: 2,
              backgroundColor: "#252526",
              "&:hover": { backgroundColor: "#1e1e1e" },
            }}
          >
            Make Changes
          </Button>
        </Box>
      )}

      {/* Education */}
      {tabValue === 2 && (
        <Box sx={{ maxWidth: "80%", margin: "auto" }}>
          {educationList.map((edu, index) => (
            <Box key={index} sx={{ mb: 2, borderBottom: "1px solid #ccc", pb: 2 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="subtitle1">Education #{index + 1}</Typography>
                {educationList.length > 1 && (
                  <Button
                    color="error"
                    onClick={() => handleRemoveEducation(index)}
                    sx={{ textTransform: "none" }}
                  >
                    ✖ Cancel
                  </Button>
                )}
              </Box>
              <TextField
                fullWidth
                label="Institute Name"
                sx={{ mt: 2 }}
                value={edu.institute}
                onChange={(e) => handleEducationChange(index, "institute", e.target.value)}
              />
              <TextField
                fullWidth
                label="Degree Name"
                sx={{ mt: 2 }}
                value={edu.degree}
                onChange={(e) => handleEducationChange(index, "degree", e.target.value)}
              />
              <TextField
                fullWidth
                label="Start Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                sx={{ mt: 2 }}
                value={edu.start}
                onChange={(e) => handleEducationChange(index, "start", e.target.value)}
              />
              <TextField
                fullWidth
                label="End Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                sx={{ mt: 2 }}
                value={edu.end}
                onChange={(e) => handleEducationChange(index, "end", e.target.value)}
              />
            </Box>
          ))}
          <Button onClick={handleAddEducation} variant="outlined" sx={{ mt: 1 }}>
            + Add Education
          </Button>
        </Box>
      )}

      {/* Work Experience */}
      {tabValue === 3 && (
        <Box sx={{ maxWidth: "80%", margin: "auto" }}>
          {experienceList.map((exp, index) => (
            <Box key={index} sx={{ mb: 2, borderBottom: "1px solid #ccc", pb: 2 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="subtitle1">Experience #{index + 1}</Typography>
                {experienceList.length > 1 && (
                  <Button
                    color="error"
                    onClick={() => handleRemoveExperience(index)}
                    sx={{ textTransform: "none" }}
                  >
                    ✖ Cancel
                  </Button>
                )}
              </Box>
              <TextField
                fullWidth
                label="Company Name"
                sx={{ mt: 2 }}
                value={exp.company}
                onChange={(e) => handleExperienceChange(index, "company", e.target.value)}
              />
              <TextField
                fullWidth
                label="Position"
                sx={{ mt: 2 }}
                value={exp.position}
                onChange={(e) => handleExperienceChange(index, "position", e.target.value)}
              />
              <TextField
                fullWidth
                label="Start Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                sx={{ mt: 2 }}
                value={exp.start}
                onChange={(e) => handleExperienceChange(index, "start", e.target.value)}
              />
              <TextField
                fullWidth
                label="End Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                sx={{ mt: 2 }}
                value={exp.end}
                onChange={(e) => handleExperienceChange(index, "end", e.target.value)}
              />
            </Box>
          ))}
          <Button onClick={handleAddExperience} variant="outlined" sx={{ mt: 1 }}>
            + Add Experience
          </Button>
        </Box>
      )}

      {/* Projects */}
      {tabValue === 4 && (
        <Box sx={{ maxWidth: "80%", margin: "auto" }}>
          {projectList.map((proj, index) => (
            <Box key={index} sx={{ mb: 2, borderBottom: "1px solid #ccc", pb: 2 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="subtitle1">Project #{index + 1}</Typography>
                {projectList.length > 1 && (
                  <Button
                    color="error"
                    onClick={() => handleRemoveProject(index)}
                    sx={{ textTransform: "none" }}
                  >
                    ✖ Cancel
                  </Button>
                )}
              </Box>
              <TextField
                fullWidth
                label="Project Name"
                sx={{ mt: 2 }}
                value={proj.name}
                onChange={(e) => handleProjectChange(index, "name", e.target.value)}
              />
              <TextField
                fullWidth
                label="Brief Description"
                multiline
                rows={3}
                sx={{ mt: 2 }}
                value={proj.description}
                onChange={(e) => handleProjectChange(index, "description", e.target.value)}
              />
              <TextField
                fullWidth
                label="Project Link"
                sx={{ mt: 2 }}
                value={proj.link}
                onChange={(e) => handleProjectChange(index, "link", e.target.value)}
              />
            </Box>
          ))}
          <Button onClick={handleAddProject} variant="outlined" sx={{ mt: 1 }}>
            + Add Project
          </Button>
        </Box>
      )}
    </Container>
  );
}
