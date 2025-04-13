import React from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Avatar, Button, Chip, Grid, Link, Divider } from "@mui/material";
import { SiEthereum } from "react-icons/si";
import { CalendarToday } from "@mui/icons-material";

const mockCampaignData = {
  startupImage: "/path-to-logo.png",
  campaignName: "Build a React Tool",
  startupName: "TechStart",
  campaignPrize: "0.5 ETH",
  skills: ["React", "Node.js", "MongoDB"],
  description: "Help us build a robust frontend tool with a React stack.",
  startDate: "2025-04-15",
  importantLinks: {
    repo: "https://github.com/techstart/react-tool",
    demo: "https://react-tool.techstart.com"
  }
};

const ViewCampaign = () => {
  // eslint-disable-next-line no-unused-vars
  const { startupId, campaignId } = useParams();

  const data = mockCampaignData; // Replace with API call

  return (
    <Box sx={{ p: 4 }}>
      <Box display="flex" alignItems="center" gap={3}>
        <Avatar src={data.startupImage} sx={{ width: 100, height: 100 }} />
        <Box>
          <Typography variant="h4" fontWeight="bold">{data.campaignName}</Typography>
          <Typography variant="subtitle1" color="text.secondary">{data.startupName}</Typography>
        </Box>
      </Box>

      <Grid container spacing={3} mt={4}>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">Prize</Typography>
          <Typography variant="h6" fontWeight="bold" display="flex" alignItems="center">
            {data.campaignPrize} <SiEthereum size={20} style={{ marginLeft: 6 }} />
          </Typography>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">Start Date</Typography>
          <Typography variant="h6" display="flex" alignItems="center">
            <CalendarToday fontSize="small" sx={{ mr: 1 }} />
            {data.startDate}
          </Typography>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>Description</Typography>
          <Typography>{data.description}</Typography>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>Skills Required</Typography>
          <Box display="flex" gap={1} flexWrap="wrap">
            {data.skills.map((skill, index) => (
              <Chip key={index} label={skill} variant="outlined" />
            ))}
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>Important Links</Typography>
          <Box>
            <Link href={data.importantLinks.repo} target="_blank" rel="noopener">Repository Link</Link><br />
            <Link href={data.importantLinks.demo} target="_blank" rel="noopener">Demo Link</Link>
          </Box>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      <Button 
        variant="contained" 
        sx={{ backgroundColor: "#252526", borderRadius: 20, textTransform: "none", fontWeight: "bold" }}
      >
        I am Interested
      </Button>
    </Box>
  );
};

export default ViewCampaign;
