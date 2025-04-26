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
import { useNavigate } from "react-router-dom";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [taskSearch, setTaskSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const fetchTasks = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/freelancer/assigned-campaigns", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();
        const formattedTasks = data.map((task) => ({
          id: task.campaignId,
          startupId: task.startupId,
          name: task.name,
          startDate: task.start_date,
          prize: task.prize,
          assigned: task.status === "Assigned"
        }));
        setTasks(formattedTasks);
      } catch (error) {
        console.error("Error fetching assigned campaigns:", error);
      }
    };

    fetchTasks();
  }, []);

  const handleTaskSearchChange = (event) => {
    setTaskSearch(event.target.value);
  };

  const handleViewTask = (task) => {
    navigate(`/freelancer/view-tasks/${task.startupId}/${task.id}`);
  };

  const filteredTasks = tasks.filter((task) =>
    task.name.toLowerCase().includes(taskSearch.toLowerCase())
  );

  return (
    <Box sx={{ padding: 4, maxWidth: 900, margin: "auto" }}>
      {/* <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
        Browse Campaign Tasks
      </Typography> */}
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
                  <Typography variant="body2">Prize: {task.prize} ETH</Typography>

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
                  onClick={() => handleViewTask(task)}
                >
                  View Task
                </Button>
              </ListItem>

              {index < filteredTasks.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </Box>
  );
}
