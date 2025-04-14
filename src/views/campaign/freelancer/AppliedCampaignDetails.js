import React, { useEffect, useState } from "react";
import { Typography, Card, CardContent, Avatar, Stack, Box, Link, Divider, Chip } from "@mui/material";
import { useParams } from "react-router-dom";

const AppliedCampaignDetails = () => {
  const { campaignName } = useParams(); // Get the campaign name from URL params
  const [campaign, setCampaign] = useState(null);

  // Dummy data with more detailed campaigns
  const dummyCampaigns = [
    { 
      name: "Web3 Builder Bounty", 
      startupName: "Web3 Startup", 
      logo: "https://via.placeholder.com/60", 
      description: "A bounty program for Web3 builders to create innovative decentralized applications.",
      prize: "3 ETH", 
      startDate: "2025-03-10", 
      status: "Active", 
      skills: ["Blockchain", "Ethereum", "Smart Contracts"], 
      repository: "https://github.com/web3builderbounty", 
      appLink: "https://web3builder.com", 
      userGuide: "https://web3builder.com/guide", 
      devDocs: "https://web3builder.com/dev-docs", 
      governanceForum: "https://forum.web3builder.com"
    },
    { 
      name: "DeFi Design Sprint", 
      startupName: "DeFi Corp", 
      logo: "https://via.placeholder.com/60", 
      description: "A design sprint for the next-generation DeFi applications and protocols.", 
      prize: "2 ETH", 
      startDate: "2025-02-21", 
      status: "Not Active", 
      skills: ["DeFi", "Smart Contracts", "UI/UX Design"], 
      repository: "https://github.com/defidsgn", 
      appLink: "https://defidsgn.com", 
      userGuide: "https://defidsgn.com/guide", 
      devDocs: "https://defidsgn.com/dev-docs", 
      governanceForum: "https://forum.defidsgn.com"
    },
    { 
      name: "Smart Contract Challenge", 
      startupName: "Blockchain Innovators", 
      logo: "https://via.placeholder.com/60", 
      description: "A challenge to build advanced smart contracts using Solidity and other blockchain technologies.", 
      prize: "5 ETH", 
      startDate: "2025-01-15", 
      status: "Active", 
      skills: ["Solidity", "Smart Contracts", "Blockchain Development"], 
      repository: "https://github.com/blockchaininnovators", 
      appLink: "https://blockchaininnovators.com", 
      userGuide: "https://blockchaininnovators.com/guide", 
      devDocs: "https://blockchaininnovators.com/dev-docs", 
      governanceForum: "https://forum.blockchaininnovators.com"
    },
    { 
      name: "DAO Governance Hack", 
      startupName: "DAO Foundation", 
      logo: "https://via.placeholder.com/60", 
      description: "A hackathon focused on creating DAO governance solutions and enhancing decentralized decision-making.", 
      prize: "1.5 ETH", 
      startDate: "2025-03-01", 
      status: "Active", 
      skills: ["DAO", "Governance", "Smart Contracts"], 
      repository: "https://github.com/daofoundation", 
      appLink: "https://daofoundation.com", 
      userGuide: "https://daofoundation.com/guide", 
      devDocs: "https://daofoundation.com/dev-docs", 
      governanceForum: "https://forum.daofoundation.com"
    },
    { 
      name: "NFT UX Campaign", 
      startupName: "NFT Creators", 
      logo: "https://via.placeholder.com/60", 
      description: "A campaign to design user-friendly interfaces for NFT platforms and marketplaces.", 
      prize: "2.2 ETH", 
      startDate: "2025-02-10", 
      status: "Not Active", 
      skills: ["UI/UX Design", "NFTs", "Frontend Development"], 
      repository: "https://github.com/nftcreators", 
      appLink: "https://nftcreators.com", 
      userGuide: "https://nftcreators.com/guide", 
      devDocs: "https://nftcreators.com/dev-docs", 
      governanceForum: "https://forum.nftcreators.com"
    },
    { 
      name: "DApp Developer Contest", 
      startupName: "DApp Innovations", 
      logo: "https://via.placeholder.com/60", 
      description: "A contest to create decentralized applications using modern frameworks and blockchain technologies.", 
      prize: "3.7 ETH", 
      startDate: "2025-01-25", 
      status: "Active", 
      skills: ["DApp", "React", "Solidity"], 
      repository: "https://github.com/dappinnovations", 
      appLink: "https://dappinnovations.com", 
      userGuide: "https://dappinnovations.com/guide", 
      devDocs: "https://dappinnovations.com/dev-docs", 
      governanceForum: "https://forum.dappinnovations.com"
    },
    { 
      name: "Zero-Knowledge Proofs Jam", 
      startupName: "ZK Tech", 
      logo: "https://via.placeholder.com/60", 
      description: "A jam to implement and explore Zero-Knowledge Proofs in blockchain applications.", 
      prize: "4.5 ETH", 
      startDate: "2025-03-12", 
      status: "Not Active", 
      skills: ["Zero-Knowledge Proofs", "Cryptography", "Blockchain"], 
      repository: "https://github.com/zktech", 
      appLink: "https://zktech.com", 
      userGuide: "https://zktech.com/guide", 
      devDocs: "https://zktech.com/dev-docs", 
      governanceForum: "https://forum.zktech.com"
    },
    { 
      name: "Solidity Optimization Week", 
      startupName: "Solidity Pro", 
      logo: "https://via.placeholder.com/60", 
      description: "A week-long event dedicated to optimizing Solidity smart contracts for performance and scalability.", 
      prize: "3.3 ETH", 
      startDate: "2025-02-28", 
      status: "Active", 
      skills: ["Solidity", "Smart Contracts", "Optimization"], 
      repository: "https://github.com/soliditypro", 
      appLink: "https://soliditypro.com", 
      userGuide: "https://soliditypro.com/guide", 
      devDocs: "https://soliditypro.com/dev-docs", 
      governanceForum: "https://forum.soliditypro.com"
    },
    { 
      name: "Layer 2 Scaling Solutions", 
      startupName: "L2 Innovations", 
      logo: "https://via.placeholder.com/60", 
      description: "A campaign to develop and promote Layer 2 scaling solutions for Ethereum and other blockchains.", 
      prize: "2.8 ETH", 
      startDate: "2025-03-05", 
      status: "Not Active", 
      skills: ["Layer 2", "Ethereum", "Scalability"], 
      repository: "https://github.com/l2innovations", 
      appLink: "https://l2innovations.com", 
      userGuide: "https://l2innovations.com/guide", 
      devDocs: "https://l2innovations.com/dev-docs", 
      governanceForum: "https://forum.l2innovations.com"
    },
    { 
      name: "Crypto Wallet UI Challenge", 
      startupName: "Wallet Builders", 
      logo: "https://via.placeholder.com/60", 
      description: "A challenge to create the best UI/UX for a crypto wallet, focusing on usability and security.", 
      prize: "1 ETH", 
      startDate: "2025-01-18", 
      status: "Active", 
      skills: ["UI/UX Design", "Crypto", "Security"], 
      repository: "https://github.com/walletbuilders", 
      appLink: "https://walletbuilders.com", 
      userGuide: "https://walletbuilders.com/guide", 
      devDocs: "https://walletbuilders.com/dev-docs", 
      governanceForum: "https://forum.walletbuilders.com"
    }
  ];
  

  useEffect(() => {
    // Find the campaign matching the name from the URL
    const foundCampaign = dummyCampaigns.find(campaign => campaign.name === decodeURIComponent(campaignName));
    setCampaign(foundCampaign);
  }, [campaignName]);

  if (!campaign) return <Typography variant="h6" color="text.secondary" align="center">Campaign not found</Typography>;

  return (
    <Card sx={{ mt: 4, p: 3, backgroundColor: "#fffefc", borderRadius: 4, boxShadow: 3 }}>
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="center" mb={3}>
          <Avatar src={campaign.logo} alt={campaign.startupName} sx={{ width: 80, height: 80, borderRadius: "50%" }} />
          <Box>
            <Typography variant="h5" fontWeight="bold" color="#2c3e50">{campaign.name}</Typography>
            <Typography variant="subtitle1" color="text.secondary">
              by {campaign.startupName}
            </Typography>
          </Box>
        </Stack>

        <Typography variant="body1" sx={{ mb: 2 }}>
          <strong>Description:</strong> {campaign.description}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="body2" sx={{ mb: 1 }}><strong>Prize:</strong> {campaign.prize}</Typography>
        <Typography variant="body2" sx={{ mb: 1 }}><strong>Start Date:</strong> {campaign.startDate}</Typography>
        <Typography variant="body2" sx={{ mb: 1 }}><strong>Status:</strong> 
          <Chip label={campaign.status} color={campaign.status === "Active" ? "success" : "default"} variant="outlined" />
        </Typography>
        <Typography variant="body2" sx={{ mb: 1 }}><strong>Required Skills:</strong> {campaign.skills.join(", ")}</Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="body2" sx={{ mb: 1 }}><strong>Important Links:</strong></Typography>
        <ul>
          <li><Link href={campaign.repository} target="_blank" sx={{ color: "#1976d2" }}>Repository</Link></li>
          <li><Link href={campaign.appLink} target="_blank" sx={{ color: "#1976d2" }}>App Link</Link></li>
          <li><Link href={campaign.userGuide} target="_blank" sx={{ color: "#1976d2" }}>User Guide</Link></li>
          <li><Link href={campaign.devDocs} target="_blank" sx={{ color: "#1976d2" }}>Developer Docs</Link></li>
          <li><Link href={campaign.governanceForum} target="_blank" sx={{ color: "#1976d2" }}>Governance Forum</Link></li>
        </ul>
      </CardContent>
    </Card>
  );
};

export default AppliedCampaignDetails;
