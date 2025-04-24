import React, { useEffect, useState } from 'react';
import Web3 from 'web3';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Avatar,
  Button,
  Grid,
  Chip,
  Stack
} from '@mui/material';

const recipientAddress = '0x3B1267760006ab1f29C8968736B38D317165fDC9';

const Gifting = () => {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    const fetchCompletedCampaigns = async () => {
      try {
        const token = localStorage.getItem('authToken');

        const res = await fetch('http://localhost:4000/api/startup/completed-campaigns', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });

        const data = await res.json();

        if (res.ok && data.completedCampaigns) {
          const formattedCampaigns = data.completedCampaigns.map(campaign => ({
            id: campaign.campaignId,
            name: campaign.name,
            startDate: campaign.start_date,
            prize: parseFloat(campaign.prize), // store as number
            status: campaign.status,
            completedBy: campaign.freelancers.map(f => ({
              name: f.name,
              avatar: f.image
            }))
          }));

          setCampaigns(formattedCampaigns);
        } else {
          console.error('Failed to load campaigns:', data);
        }
      } catch (err) {
        console.error('Error fetching campaigns:', err);
      }
    };

    fetchCompletedCampaigns();
  }, []);

  const handleSendPrize = async (prizeAmount) => {
    try {
      if (!window.ethereum) {
        console.error('MetaMask not detected');
        alert('Please install MetaMask to use this feature.');
        return;
      }

      const web3 = new Web3(window.ethereum);
      await window.ethereum.request({ method: 'eth_requestAccounts' });

      const accounts = await web3.eth.getAccounts();
      const sender = accounts[0];

      if (!sender) {
        console.error('No account found');
        return;
      }

      const valueInWei = web3.utils.toWei(prizeAmount.toString(), 'ether');

      console.log(`Sending ${valueInWei} wei from ${sender} to ${recipientAddress}`);

      await web3.eth.sendTransaction({
        from: sender,
        to: recipientAddress,
        value: valueInWei
      });

      alert(`Successfully sent ${prizeAmount} ETH to the freelancer!`);
    } catch (err) {
      console.error('Transaction failed:', err);
      alert(`Transaction failed: ${err.message || 'Unknown error'}`);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Gifting Center
      </Typography>

      <Grid container spacing={3}>
        {campaigns.map((campaign) => (
          <Grid item xs={12} sm={6} md={4} key={campaign.id}>
            <Card elevation={3} sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {campaign.name}
                </Typography>

                <Stack spacing={1}>
                  <Typography variant="body2">
                    <strong>Start Date:</strong> {campaign.startDate}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Prize:</strong> {campaign.prize} ETH
                  </Typography>
                  <Typography variant="body2">
                    <strong>Status:</strong>{' '}
                    <Chip
                      label={campaign.status}
                      color={campaign.status === 'Completed' ? 'success' : 'default'}
                      size="small"
                    />
                  </Typography>

                  <Stack direction="row" spacing={1} alignItems="center" mt={2} flexWrap="wrap">
                    <Typography variant="body2" sx={{ mr: 1 }}>
                      <strong>Completed by:</strong>
                    </Typography>
                    {campaign.completedBy.map((freelancer, index) => (
                      <Stack key={index} direction="row" spacing={1} alignItems="center" mr={1}>
                        <Avatar src={freelancer.avatar} sx={{ width: 24, height: 24 }} />
                        <Typography variant="body2">{freelancer.name}</Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Stack>
              </CardContent>

              <CardActions sx={{ justifyContent: 'flex-end', pr: 2, pb: 2 }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => handleSendPrize(campaign.prize)}
                >
                  Send Prize
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Gifting;
