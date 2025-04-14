import { Box } from "@mui/system";
import React, { useState, useEffect } from "react";
import {
  TextField,
  InputAdornment,
  Button,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  Divider,
  Paper
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import EventIcon from "@mui/icons-material/Event";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import NotInterestedIcon from "@mui/icons-material/NotInterested";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

// ✅ Dummy Data for Tasks
const dummyTasks = [
  {
    id: 1,
    name: "Tech Revolution",
    startDate: "2024-05-10",
    prize: 5000,
    assigned: true
  },
  {
    id: 2,
    name: "Green Energy Drive",
    startDate: "2024-06-15",
    prize: 3000,
    assigned: false
  },
  {
    id: 3,
    name: "AI for Healthcare",
    startDate: "2024-04-20",
    prize: 7000,
    assigned: true
  },
  {
    id: 4,
    name: "E-Commerce Booster",
    startDate: "2024-07-01",
    prize: 4000,
    assigned: false
  },
  {
    id: 5,
    name: "Open Finance API",
    startDate: "2024-08-05",
    prize: 6000,
    assigned: true
  },
  {
    id: 6,
    name: "Smart Farming System",
    startDate: "2024-09-10",
    prize: 3500,
    assigned: false
  },
  {
    id: 7,
    name: "Cybersecurity Challenge",
    startDate: "2024-06-01",
    prize: 5500,
    assigned: true
  },
  {
    id: 8,
    name: "Remote Work Tools",
    startDate: "2024-07-15",
    prize: 4500,
    assigned: false
  },
  {
    id: 9,
    name: "EduTech Sprint",
    startDate: "2024-05-25",
    prize: 3800,
    assigned: true
  },
  {
    id: 10,
    name: "Decentralized Identity",
    startDate: "2024-06-20",
    prize: 5000,
    assigned: true
  }
];


export default function Tasks() {
  const [tasks, setTasks] = useState(dummyTasks);
  const [taskSearch, setTaskSearch] = useState("");

  useEffect(() => {
    setTasks(dummyTasks);
  }, []);

  const handleTaskSearchChange = (event) => {
    setTaskSearch(event.target.value);
  };

  const filteredTasks = tasks.filter((task) =>
    task.name.toLowerCase().includes(taskSearch.toLowerCase())
  );

  return (
    <Box sx={{ padding: 4, maxWidth: 900, margin: "auto" }}>
      {/* 🔍 Search */}
      <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
        Browse Campaign Tasks
      </Typography>
      <TextField
        fullWidth
        placeholder="Search task by name..."
        variant="outlined"
        onChange={handleTaskSearchChange}
        sx={{ marginBottom: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          )
        }}
      />

      {/* 📋 Task List */}
      <Paper elevation={2} sx={{ borderRadius: 2 }}>
        <List disablePadding>
          {filteredTasks.map((task, index) => (
            <React.Fragment key={task.id}>
              <ListItem
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "start",
                  padding: 2,
                  "&:hover": { backgroundColor: "#f9f9f9" }
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                  {task.name}
                </Typography>
                <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap", mb: 1 }}>
                  <ListItemIcon>
                    <EventIcon fontSize="small" />
                  </ListItemIcon>
                  <Typography variant="body2">Start Date: {task.startDate}</Typography>

                  <ListItemIcon>
                    <MonetizationOnIcon fontSize="small" />
                  </ListItemIcon>
                  <Typography variant="body2">Prize: ${task.prize}</Typography>

                  <ListItemIcon>
                    {task.assigned ? (
                      <AssignmentTurnedInIcon fontSize="small" color="success" />
                    ) : (
                      <NotInterestedIcon fontSize="small" color="error" />
                    )}
                  </ListItemIcon>
                  <Typography
                    variant="body2"
                    sx={{ color: task.assigned ? "green" : "red" }}
                  >
                    {task.assigned ? "Assigned" : "Not Assigned"}
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  size="small"
                  endIcon={<ArrowForwardIosIcon />}
                  sx={{
                    backgroundColor: "#252526",
                    color: "#fff",
                    marginTop: 1,
                    "&:hover": {
                      backgroundColor: "#3a3a3a"
                    }
                  }}
                  href={`/freelancer/view-tasks/${task.id}`}
                >
                  View Task
                </Button>
              </ListItem>

              {/* Divider between tasks */}
              {index < filteredTasks.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </Box>
  );
}
