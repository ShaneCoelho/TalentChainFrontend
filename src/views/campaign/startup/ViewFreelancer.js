import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Avatar,
  Typography,
  Paper,
  Divider,
  CircularProgress,
} from "@mui/material";

const ViewFreelancer = () => {
  const { freelancerId } = useParams();
  const [freelancer, setFreelancer] = useState(null);
  const [loading, setLoading] = useState(true);

  // Dummy data for freelancer
  const dummyFreelancerData = {
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "+1234567890",
    photo: "https://randomuser.me/api/portraits/men/1.jpg",
    about: "A passionate software developer with experience in full-stack development.",
    skills: ["JavaScript", "React", "Node.js"],
    education: [
      {
        institute: "University of Example",
        degree: "Bachelor of Science in Computer Science",
        startDate: "2015",
        endDate: "2019",
      },
    ],
    experience: [
      {
        company: "Tech Solutions",
        position: "Frontend Developer",
        startDate: "2020",
        endDate: "2022",
      },
    ],
    projects: [
      {
        name: "Project 1",
        description: "A web application built with React and Node.js.",
        link: "https://example.com/project1",
      },
    ],
  };

  useEffect(() => {
    const fetchFreelancer = async () => {
      const token = localStorage.getItem("authToken");
      console.log("Fetching freelancer data...");
      try {
        const res = await fetch(
          `http://localhost:4000/api/freelancer/view_profile`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ freelancerId }),
          }
        );
        const data = await res.json();
        console.log("API Response Data: ", data);

        // If API data exists, set it; else fallback to dummy data
        if (data && data.freelancer) {
          setFreelancer(data.freelancer);
        } else {
          console.log("Error fetching data, using dummy data.");
          setFreelancer(dummyFreelancerData);
        }
      } catch (error) {
        console.error("Error fetching freelancer:", error);
        // Use dummy data if API call fails
        setFreelancer(dummyFreelancerData);
      } finally {
        setLoading(false);
      }
    };

    fetchFreelancer();
  }, [freelancerId]);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "60vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!freelancer) {
    return <Typography>Error loading freelancer details.</Typography>;
  }

  return (
    <Box sx={{ p: 4, maxWidth: 800, mx: "auto" }}>
      {/* Basic Info */}
      <Paper sx={{ p: 3, mb: 4 }} elevation={3}>
        <Box sx={{ textAlign: "center" }}>
          <Avatar
            src={freelancer.photo}
            sx={{ width: 100, height: 100, margin: "auto", mb: 2 }}
          />
          <Typography variant="h5">{freelancer.name}</Typography>
          <Typography>{freelancer.email}</Typography>
          <Typography>{freelancer.phone}</Typography>
        </Box>
      </Paper>

      {/* Professional Summary */}
      <Section title="Professional Summary">
        <Typography>
          <strong>About:</strong> {freelancer.about}
        </Typography>
        <Typography sx={{ mt: 1 }}>
          <strong>Skills:</strong> {freelancer.skills?.join(", ")}
        </Typography>
      </Section>

      {/* Education */}
      <Section title="Education">
        {freelancer.education?.length ? (
          freelancer.education.map((edu, index) => (
            <Box key={index} sx={{ mb: 2 }}>
              <Typography>
                <strong>Institute:</strong> {edu.institute}
              </Typography>
              <Typography>
                <strong>Degree:</strong> {edu.degree}
              </Typography>
              <Typography>
                <strong>Start:</strong> {edu.startDate}
              </Typography>
              <Typography>
                <strong>End:</strong> {edu.endDate}
              </Typography>
              <Divider sx={{ mt: 1, mb: 1 }} />
            </Box>
          ))
        ) : (
          <Typography>No education records available.</Typography>
        )}
      </Section>

      {/* Work Experience */}
      <Section title="Work Experience">
        {freelancer.experience?.length ? (
          freelancer.experience.map((exp, index) => (
            <Box key={index} sx={{ mb: 2 }}>
              <Typography>
                <strong>Company:</strong> {exp.company}
              </Typography>
              <Typography>
                <strong>Position:</strong> {exp.position}
              </Typography>
              <Typography>
                <strong>Start:</strong> {exp.startDate}
              </Typography>
              <Typography>
                <strong>End:</strong> {exp.endDate}
              </Typography>
              <Divider sx={{ mt: 1, mb: 1 }} />
            </Box>
          ))
        ) : (
          <Typography>No work experience records available.</Typography>
        )}
      </Section>

      {/* Projects */}
      <Section title="Projects">
        {freelancer.projects?.length ? (
          freelancer.projects.map((proj, index) => (
            <Box key={index} sx={{ mb: 2 }}>
              <Typography>
                <strong>Project Name:</strong> {proj.name}
              </Typography>
              <Typography>
                <strong>Description:</strong> {proj.description}
              </Typography>
              {proj.link && (
                <Typography>
                  <strong>Link:</strong>{" "}
                  <a href={proj.link} target="_blank" rel="noopener noreferrer">
                    {proj.link}
                  </a>
                </Typography>
              )}
              <Divider sx={{ mt: 1, mb: 1 }} />
            </Box>
          ))
        ) : (
          <Typography>No project records available.</Typography>
        )}
      </Section>
    </Box>
  );
};

// Reusable Section component
const Section = ({ title, children }) => (
  <Box sx={{ mb: 4 }}>
    <Typography variant="h6" sx={{ mb: 2 }}>
      {title}
    </Typography>
    <Paper variant="outlined" sx={{ p: 2 }}>
      {children}
    </Paper>
  </Box>
);

export default ViewFreelancer;
