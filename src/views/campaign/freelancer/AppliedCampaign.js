import React from "react";
import {
  Container,
  Typography,
  Box,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Chip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const dummyCampaigns = [
  { name: "Web3 Builder Bounty", startDate: "2025-03-10", prize: "3 ETH", status: "Active" },
  { name: "DeFi Design Sprint", startDate: "2025-02-21", prize: "2 ETH", status: "Not Active" },
  { name: "Smart Contract Challenge", startDate: "2025-01-15", prize: "5 ETH", status: "Active" },
  { name: "DAO Governance Hack", startDate: "2025-03-01", prize: "1.5 ETH", status: "Active" },
  { name: "NFT UX Campaign", startDate: "2025-02-10", prize: "2.2 ETH", status: "Not Active" },
  { name: "DApp Developer Contest", startDate: "2025-01-25", prize: "3.7 ETH", status: "Active" },
  { name: "Zero-Knowledge Proofs Jam", startDate: "2025-03-12", prize: "4.5 ETH", status: "Not Active" },
  { name: "Solidity Optimization Week", startDate: "2025-02-28", prize: "3.3 ETH", status: "Active" },
  { name: "Layer 2 Scaling Solutions", startDate: "2025-03-05", prize: "2.8 ETH", status: "Not Active" },
  { name: "Crypto Wallet UI Challenge", startDate: "2025-01-18", prize: "1 ETH", status: "Active" },
];

const AppliedCampaign = () => {
  const navigate = useNavigate();

  const handleView = (campaignName) => {
    // Navigate to the AppliedCampaignDetails page with the campaign name as a URL parameter
    navigate(`/freelancer/campaign/applied-campaign-details/${encodeURIComponent(campaignName)}`);
  };

  return (
    <Container
      maxWidth="md"
      sx={{ mt: 4, p: 3, backgroundColor: "#f8f9ff", borderRadius: 4, boxShadow: 2 }}
    >
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 3, color: "#252526" }}>
        Campaign List
      </Typography>
      <Box sx={{ overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Campaign Name</strong></TableCell>
              <TableCell><strong>Start Date</strong></TableCell>
              <TableCell><strong>Prize</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Action</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {dummyCampaigns.map((campaign, index) => (
              <TableRow key={index}>
                <TableCell>{campaign.name}</TableCell>
                <TableCell>{campaign.startDate}</TableCell>
                <TableCell>{campaign.prize}</TableCell>
                <TableCell>
                  <Chip
                    label={campaign.status}
                    color={campaign.status === "Active" ? "success" : "default"}
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>
                  <Button
                    variant="outlined"
                    onClick={() => handleView(campaign.name)} // Clicking "View" navigates to campaign details
                    sx={{
                      mt: 2,
                      backgroundColor: "#252526",
                      borderRadius: 20,
                      textTransform: "none",
                      fontWeight: "bold",
                      color: "white", // Text color is white
                      "&:hover": {
                        backgroundColor: "#1a1a1a", // Darker shade on hover
                        borderColor: "#333333", // Darker border color on hover
                      },
                    }}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Container>
  );
};

export default AppliedCampaign;
