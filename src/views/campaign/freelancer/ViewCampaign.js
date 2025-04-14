import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Avatar,
  Button,
  Chip,
  Grid,
  Link,
  Divider,
  CircularProgress,
} from "@mui/material";
import { SiEthereum } from "react-icons/si";
import { CalendarToday } from "@mui/icons-material";

const ViewCampaign = () => {
  const { startupId, campaignId } = useParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampaign = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/freelancer/campaign-details", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ startupId, campaignId })
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Failed to fetch campaign");
        }

        if (!result.campaignDetails || !result.startupName || !result.startupImage) {
          throw new Error("Incomplete campaign data received");
        }

        const campaign = result.campaignDetails;

        setData({
          campaignName: campaign.name,
          startupName: result.startupName,
          startupImage: result.startupImage,
          campaignPrize: campaign.prize + " ETH",
          skills: campaign.skills || [],
          description: campaign.desc,
          startDate: campaign.start_date,
          appLink: campaign.app_link,
          guideLink: campaign.guide_link,
          documentationLink: campaign.documentation_link,
          forumLink: campaign.forum_link,
          repositoryLink: campaign.repository,
        });
        setLoading(false);
      } catch (err) {
        console.error("Error fetching campaign:", err);
        setLoading(false);
      }
    };


    fetchCampaign();
  }, [startupId, campaignId]);

  const handleInterest = async () => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      console.error("No auth token found.");
      return;
    }

    try {
      const response = await fetch("http://localhost:4000/api/freelancer/show-interest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ startupId, campaignId }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to show interest");
      }

      console.log("Successfully marked interest:", result);
      alert("Your interest has been registered!");
    } catch (err) {
      console.error("Error showing interest:", err);
      alert("An error occurred while showing interest.");
    }
  };


  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  if (!data) {
    return (
      <Box textAlign="center" mt={10}>
        <Typography variant="h6">Campaign not found.</Typography>
      </Box>
    );
  }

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
            {data.appLink && <Link href={data.appLink} target="_blank" rel="noopener">App Link</Link>}<br />
            {data.guideLink && <Link href={data.guideLink} target="_blank" rel="noopener">Guide Link</Link>}<br />
            {data.documentationLink && <Link href={data.documentationLink} target="_blank" rel="noopener">Documentation Link</Link>}<br />
            {data.forumLink && <Link href={data.forumLink} target="_blank" rel="noopener">Forum Link</Link>}<br />
            {data.repositoryLink && <Link href={data.repositoryLink} target="_blank" rel="noopener">Repository Link</Link>}
          </Box>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      <Button
        variant="contained"
        sx={{ backgroundColor: "#252526", borderRadius: 20, textTransform: "none", fontWeight: "bold" }}
        onClick={handleInterest}
      >
        I am Interested
      </Button>

    </Box>
  );
};

export default ViewCampaign;
