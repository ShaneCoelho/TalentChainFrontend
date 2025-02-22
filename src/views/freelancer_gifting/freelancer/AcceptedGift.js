import React, { useState, useEffect } from "react";
import EventCard from "./AcceptedGiftCard";
import { Box } from "@mui/system";
import { Typography } from "@mui/material";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { NavLink } from "react-router-dom";
import Grid from "@mui/material/Grid";

export default function Event() {
  // State hooks
  const [eventsData, setEventsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Retrieve user data safely
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch (e) {
    console.error("Error parsing user data from localStorage:", e);
  }

  useEffect(() => {
    // Check if user and freelancer data exist
    if (user && user.freelancer && user.freelancer.length > 0) {
      const slug = user.freelancer[0].slug;

      fetch(
        `https://influverse-backend.onrender.com/api/interface-influence/${slug}/events/opt-in/list`
      )
        .then((response) => {
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
          return response.json();
        })
        .then((data) => {
          setEventsData(data);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching events:", error);
          setError(error.message);
          setLoading(false);
        });
    } else {
      console.warn("User or freelancer data is missing.");
      setLoading(false);
    }
  }, [user]);

  // Handle loading state
  if (loading) {
    return <Typography>Loading gifts...</Typography>;
  }

  // Handle error state
  if (error) {
    return <Typography color="error">Error: {error}</Typography>;
  }

  // Handle no data state
  if (eventsData.length === 0) {
    return <Typography>No gifts received yet.</Typography>;
  }

  return (
    <Box>
      {/* Header section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography sx={{ fontSize: "20px", fontWeight: "bold", color: "#252526" }}>
          Gifts Received
        </Typography>
        <Button
          component={NavLink}
          to="/freelancer/gifting/request"
          sx={{
            color: "white",
            backgroundColor: "#252526",
            borderColor: "#252526",
            borderWidth: "2px",
            "&:hover": {
              backgroundColor: "white",
              color: "#252526",
              borderColor: "#252526",
              borderWidth: "2px",
            },
          }}
          variant="outlined"
        >
          Gift Requests
        </Button>
      </Box>

      {/* Search bar */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "20px",
        }}
      >
        <TextField
          id="outlined-basic"
          placeholder="Explore Influvencers"
          variant="outlined"
          sx={{ width: 1, borderColor: "#252526", borderWidth: "2px" }}
        />
      </Box>

      {/* Events list */}
      <Box sx={{ width: "100%", marginTop: "30px" }}>
        <Grid container spacing={2}>
          {eventsData.map((event) => (
            <Grid key={event.id} item xs={6}>
              <EventCard
                title={event.event?.name || "No Title"}
                description={event.event?.description || "No Description"}
                location={event.event?.country || "No Location"}
                date={event.event?.start_date || "No Date"}
                slug={user?.freelancer?.[0]?.slug || ""}
                userid={event.event?.id || ""}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
