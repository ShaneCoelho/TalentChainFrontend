import React, { useState, useEffect } from "react";
import { Box, Typography, Button, TextField, Grid, Card, CardContent, Avatar, Chip, CircularProgress } from "@mui/material";
import { NavLink } from "react-router-dom";
import { FaEthereum } from "react-icons/fa";

const dummyEvents = [
  {
    startup: { name: "TechNova", profile: "https://via.placeholder.com/50" },
    event: { name: "Nova Giveaway", prize: 3, start_date: "2025-05-10" },
    status: "Accepted"
  },
  {
    startup: { name: "HealthPlus", profile: "https://via.placeholder.com/50" },
    event: { name: "Wellness Fest", prize: 2, start_date: "2025-05-15" },
    status: "Pending"
  },
  {
    startup: { name: "EduNext", profile: "https://via.placeholder.com/50" },
    event: { name: "Learn & Win", prize: 5, start_date: "2025-06-01" },
    status: "Accepted"
  },
  {
    startup: { name: "FashionFi", profile: "https://via.placeholder.com/50" },
    event: { name: "Style Rewards", prize: 4, start_date: "2025-05-22" },
    status: "Pending"
  },
  {
    startup: { name: "Foodiez", profile: "https://via.placeholder.com/50" },
    event: { name: "Food Fiesta", prize: 3, start_date: "2025-06-05" },
    status: "Accepted"
  },
  {
    startup: { name: "GreenLife", profile: "https://via.placeholder.com/50" },
    event: { name: "Eco Win", prize: 1, start_date: "2025-05-18" },
    status: "Pending"
  },
  {
    startup: { name: "AutoGen", profile: "https://via.placeholder.com/50" },
    event: { name: "Ride & Win", prize: 5, start_date: "2025-06-10" },
    status: "Accepted"
  },
  {
    startup: { name: "FinSmart", profile: "https://via.placeholder.com/50" },
    event: { name: "Money Moves", prize: 2, start_date: "2025-06-15" },
    status: "Pending"
  },
  {
    startup: { name: "HomeHaven", profile: "https://via.placeholder.com/50" },
    event: { name: "Dream Home Rewards", prize: 4, start_date: "2025-05-30" },
    status: "Accepted"
  },
  {
    startup: { name: "Travelista", profile: "https://via.placeholder.com/50" },
    event: { name: "Travel Treasures", prize: 3, start_date: "2025-06-20" },
    status: "Pending"
  }
];

export default function Event() {
  const [eventsData, setEventsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setTimeout(() => {
      setEventsData(dummyEvents);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredEvents = eventsData.filter((event) =>
    event.event?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4, background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)", minHeight: "100vh" }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" fontWeight="bold" color="#1f2937">
           Gifts Received
        </Typography>
        <Button
          component={NavLink}
          to="/freelancer/gifting/request"
          variant="contained"
          sx={{
            background: "linear-gradient(90deg, #6366f1 0%,rgb(0, 0, 0) 100%)",
            borderRadius: "30px",
            textTransform: "none",
            fontWeight: "bold",
            px: 3,
            py: 1,
            "&:hover": {
              background: "linear-gradient(90deg, #8b5cf6 0%,rgb(0, 0, 0) 100%)",
            },
          }}
        >
          Gift Requests
        </Button>
      </Box>

      {/* Search */}
      <Box mb={4}>
        <TextField
          variant="outlined"
          placeholder="Search Gifts..."
          fullWidth
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{
            backgroundColor: "white",
            borderRadius: 2,
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: "#cbd5e1",
              },
              "&:hover fieldset": {
                borderColor: "#8b5cf6",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#6366f1",
              },
            },
          }}
        />
      </Box>

      {/* List */}
      <Grid container spacing={3}>
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event, idx) => {
            const startupName = event.startup?.name || "Unknown Startup";
            const startupImage = event.startup?.profile || "https://via.placeholder.com/40";
            const campaignName = event.event?.name || "Unknown Campaign";
            const prize = event.event?.prize ? (event.event.prize > 5 ? 5 : event.event.prize) : 0;
            const startDate = event.event?.start_date || "N/A";
            const status = event.status || "Pending";

            return (
              <Grid item xs={12} sm={6} md={4} key={idx}>
                <Card
                  elevation={4}
                  sx={{
                    borderRadius: 4,
                    transition: "transform 0.3s",
                    "&:hover": {
                      transform: "translateY(-5px)",
                    },
                  }}
                >
                  <CardContent>
                    <Box display="flex" alignItems="center" mb={2}>
                      <Avatar src={startupImage} alt="Startup" sx={{ width: 50, height: 50, mr: 2 }} />
                      <Typography variant="h6" fontWeight="bold" color="#374151">
                        {startupName}
                      </Typography>
                    </Box>

                    <Typography variant="subtitle1" fontWeight="medium" color="#6b7280" mb={1}>
                      {campaignName}
                    </Typography>

                    <Box display="flex" alignItems="center" mb={1}>
                      <FaEthereum color="#8b5cf6" />
                      <Typography variant="h6" ml={1}>
                        {prize} ETH
                      </Typography>
                    </Box>

                    <Typography variant="body2" color="#6b7280" mb={1}>
                      📅 {startDate}
                    </Typography>

                    <Chip
                      label={status}
                      color={status === "Accepted" ? "success" : "warning"}
                      variant="outlined"
                      sx={{
                        fontWeight: "bold",
                        mt: 1,
                        borderColor: status === "Accepted" ? "green" : "orange",
                        color: status === "Accepted" ? "green" : "orange",
                      }}
                    />
                  </CardContent>
                </Card>
              </Grid>
            );
          })
        ) : (
          <Grid item xs={12}>
            <Typography align="center" color="text.secondary" mt={5}>
              No matching campaigns found.
            </Typography>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}
