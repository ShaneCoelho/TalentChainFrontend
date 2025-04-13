import React, { useEffect, useState } from 'react';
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

const Gifting = () => {
  const [campaigns, setCampaigns] = useState([]);

  // Dummy data
  useEffect(() => {
    setCampaigns([
      {
        id: 1,
        name: 'AI Assistant Campaign',
        startDate: '2024-12-01',
        prize: '₹15,000',
        status: 'Completed',
        completedBy: {
          name: 'Ishaan Mehta',
          avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
        },
      },
      {
        id: 2,
        name: 'Web3 Onboarding Drive',
        startDate: '2025-01-15',
        prize: '₹10,000',
        status: 'Completed',
        completedBy: {
          name: 'Priya Rao',
          avatar: 'https://randomuser.me/api/portraits/women/21.jpg',
        },
      },
      {
        id: 3,
        name: 'NFT Art Promotion',
        startDate: '2025-02-01',
        prize: '₹12,000',
        status: 'Completed',
        completedBy: {
          name: 'Aryan Shah',
          avatar: 'https://randomuser.me/api/portraits/men/12.jpg',
        },
      },
      {
        id: 4,
        name: 'DeFi Awareness Campaign',
        startDate: '2025-03-10',
        prize: '₹8,000',
        status: 'Completed',
        completedBy: {
          name: 'Sneha Kulkarni',
          avatar: 'https://randomuser.me/api/portraits/women/43.jpg',
        },
      },
      {
        id: 5,
        name: 'React Native Onboarding',
        startDate: '2025-04-01',
        prize: '₹20,000',
        status: 'Completed',
        completedBy: {
          name: 'Aditya Verma',
          avatar: 'https://randomuser.me/api/portraits/men/30.jpg',
        },
      },
      {
        id: 6,
        name: 'Blockchain Game Testing',
        startDate: '2025-04-07',
        prize: '₹18,500',
        status: 'Completed',
        completedBy: {
          name: 'Megha Bansal',
          avatar: 'https://randomuser.me/api/portraits/women/55.jpg',
        },
      },
    ]);
  }, []);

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
                    <strong>Prize:</strong> {campaign.prize}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Status:</strong>{' '}
                    <Chip
                      label={campaign.status}
                      color={campaign.status === 'Completed' ? 'success' : 'default'}
                      size="small"
                    />
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                    <Avatar src={campaign.completedBy.avatar} sx={{ mr: 1 }} />
                    <Typography variant="body2">
                      <strong>Completed by:</strong> {campaign.completedBy.name}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>

              <CardActions sx={{ justifyContent: 'flex-end', pr: 2, pb: 2 }}>
                <Button variant="contained" color="primary">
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
