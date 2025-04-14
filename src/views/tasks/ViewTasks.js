// src/views/tasks/ViewTasks.js

import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  Grid,
  Divider,
  Link
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

const dummyTasks = [
    {
      id: 1,
      name: "Tech Revolution",
      description: "A campaign to revolutionize technology.",
      applink: "https://example.com/app",
      guideLink: "https://example.com/guide",
      documentationLink: "https://example.com/docs",
      forumLink: "https://example.com/forum",
      skillsRequired: "React, Node.js",
      repositoryLink: "https://github.com/tech-rev"
    },
    {
      id: 2,
      name: "Green Energy Drive",
      description: "Campaign focused on green energy solutions.",
      applink: "https://example.com/app",
      guideLink: "https://example.com/guide",
      documentationLink: "https://example.com/docs",
      forumLink: "https://example.com/forum",
      skillsRequired: "Environmental Science, Management",
      repositoryLink: "https://github.com/green-energy"
    },
    {
      id: 3,
      name: "AI for Healthcare",
      description: "Using AI to improve patient diagnostics and care.",
      applink: "https://example.com/aihealth",
      guideLink: "https://example.com/aihealth-guide",
      documentationLink: "https://example.com/aihealth-docs",
      forumLink: "https://example.com/aihealth-forum",
      skillsRequired: "Python, Machine Learning",
      repositoryLink: "https://github.com/ai-health"
    },
    {
      id: 4,
      name: "E-Commerce Booster",
      description: "Enhancing online sales for small businesses.",
      applink: "https://example.com/ecommerce",
      guideLink: "https://example.com/ecommerce-guide",
      documentationLink: "https://example.com/ecommerce-docs",
      forumLink: "https://example.com/ecommerce-forum",
      skillsRequired: "JavaScript, SEO, UX Design",
      repositoryLink: "https://github.com/ecom-booster"
    },
    {
      id: 5,
      name: "Open Finance API",
      description: "Open source APIs to power future fintech products.",
      applink: "https://example.com/finapi",
      guideLink: "https://example.com/finapi-guide",
      documentationLink: "https://example.com/finapi-docs",
      forumLink: "https://example.com/finapi-forum",
      skillsRequired: "Go, REST API, Docker",
      repositoryLink: "https://github.com/open-finance"
    },
    {
      id: 6,
      name: "Smart Farming System",
      description: "Automating irrigation and crop management.",
      applink: "https://example.com/farming",
      guideLink: "https://example.com/farming-guide",
      documentationLink: "https://example.com/farming-docs",
      forumLink: "https://example.com/farming-forum",
      skillsRequired: "IoT, C++, Embedded Systems",
      repositoryLink: "https://github.com/smart-farming"
    },
    {
      id: 7,
      name: "Cybersecurity Challenge",
      description: "Track and fix vulnerabilities in real-world scenarios.",
      applink: "https://example.com/cyber",
      guideLink: "https://example.com/cyber-guide",
      documentationLink: "https://example.com/cyber-docs",
      forumLink: "https://example.com/cyber-forum",
      skillsRequired: "Cybersecurity, Networking, Python",
      repositoryLink: "https://github.com/cyber-challenge"
    },
    {
      id: 8,
      name: "Remote Work Tools",
      description: "Develop tools to enhance remote collaboration.",
      applink: "https://example.com/remote",
      guideLink: "https://example.com/remote-guide",
      documentationLink: "https://example.com/remote-docs",
      forumLink: "https://example.com/remote-forum",
      skillsRequired: "React, WebRTC, Firebase",
      repositoryLink: "https://github.com/remote-tools"
    },
    {
      id: 9,
      name: "EduTech Sprint",
      description: "Innovating the way online learning is delivered.",
      applink: "https://example.com/edutech",
      guideLink: "https://example.com/edutech-guide",
      documentationLink: "https://example.com/edutech-docs",
      forumLink: "https://example.com/edutech-forum",
      skillsRequired: "Vue.js, PHP, LMS",
      repositoryLink: "https://github.com/edutech-sprint"
    },
    {
      id: 10,
      name: "Decentralized Identity",
      description: "Empower users to control their own digital identity.",
      applink: "https://example.com/did",
      guideLink: "https://example.com/did-guide",
      documentationLink: "https://example.com/did-docs",
      forumLink: "https://example.com/did-forum",
      skillsRequired: "Blockchain, Smart Contracts, Solidity",
      repositoryLink: "https://github.com/decentral-id"
    }
  ];
  

export default function ViewTasks() {
  const { taskId } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    const selectedTask = dummyTasks.find((t) => t.id === parseInt(taskId));
    setTask(selectedTask);
  }, [taskId]);

  if (!task) {
    return (
      <Box sx={{ padding: 4 }}>
        <Typography variant="h6" color="error">
          Task not found.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ padding: 4 }}>
      <Card elevation={3} sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h4" sx={{ fontWeight: "bold", marginBottom: 2 }}>
            {task.name}
          </Typography>

          <Typography variant="body1" sx={{ marginBottom: 3, color: "#555" }}>
            {task.description}
          </Typography>

          <Divider sx={{ marginBottom: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                Useful Links
              </Typography>
              <Typography variant="body2" sx={{ marginTop: 1 }}>
                📲 <Link href={task.applink} target="_blank" rel="noopener" underline="hover">
                  App Link <OpenInNewIcon fontSize="small" />
                </Link>
              </Typography>
              <Typography variant="body2">
                📚 <Link href={task.guideLink} target="_blank" rel="noopener" underline="hover">
                  Guide <OpenInNewIcon fontSize="small" />
                </Link>
              </Typography>
              <Typography variant="body2">
                📄 <Link href={task.documentationLink} target="_blank" rel="noopener" underline="hover">
                  Documentation <OpenInNewIcon fontSize="small" />
                </Link>
              </Typography>
              <Typography variant="body2">
                💬 <Link href={task.forumLink} target="_blank" rel="noopener" underline="hover">
                  Forum <OpenInNewIcon fontSize="small" />
                </Link>
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                Details
              </Typography>
              <Typography variant="body2" sx={{ marginTop: 1 }}>
                🛠️ Skills Required: <b>{task.skillsRequired}</b>
              </Typography>
              <Typography variant="body2">
                💻 <Link href={task.repositoryLink} target="_blank" rel="noopener" underline="hover">
                  Repository <OpenInNewIcon fontSize="small" />
                </Link>
              </Typography>
            </Grid>
          </Grid>

          <Box sx={{ textAlign: "center", marginTop: 4 }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                backgroundColor: "#252526",
                color: "#fff",
                borderRadius: 2,
                paddingX: 4,
                paddingY: 1,
                "&:hover": {
                  backgroundColor: "#3a3a3a"
                }
              }}
            >
              🚀 Send for Approval
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
