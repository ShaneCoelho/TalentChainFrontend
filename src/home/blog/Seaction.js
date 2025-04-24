import React from "react";
import { Box } from "@mui/system";
import Card from "./Card"; // Assume it takes props like name, skill, location, etc.
import { Grid, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import "./blog.css";

export default function Section() {
  return (
    <Box
      sx={{
        marginTop: "60px",
        width: "90%",
        mx: "auto",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "30px",
        }}
      >
        <Typography
          className="our-font"
          sx={{
            color: "white",
            fontSize: "28px",
            fontWeight: "bold",
            letterSpacing: 1,
          }}
        >
          Featured Talent Nodes
        </Typography>
        <Button
          className="our-font"
          variant="outlined"
          sx={{
            color: "#A970FF",
            borderColor: "#A970FF",
            textTransform: "none",
            "&:hover": {
              borderColor: "#CBA3FF",
              color: "#CBA3FF",
            },
          }}
        >
          Explore Network
        </Button>
      </Box>

      <Box sx={{ width: 1 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Card name="Lyris" skill="Solidity Developer" location="Vasai" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card name="Aarav" skill="Smart Contract Auditor" location="Bengaluru" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card name="Jia" skill="Frontend Engineer (Web3)" location="Singapore" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card name="Carlos" skill="Fullstack dApp Builder" location="Berlin" />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
