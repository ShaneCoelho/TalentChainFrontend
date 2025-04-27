import PropTypes from 'prop-types';
import { Grid, Typography, Avatar, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import { gridSpacing } from 'store/constant';

// Dummy leaderboard data
const dummyLeaderboardData = [
  {
    name: 'theartphilosophy',
    profileImage: 'https://i.pravatar.cc/150?img=1',
    campaignsDone: 21,
    ongoingCampaigns: 2,
    rewards: 49846,
  },
  {
    name: 'Oliver A.',
    profileImage: 'https://i.pravatar.cc/150?img=2',
    campaignsDone: 15,
    ongoingCampaigns: 3,
    rewards: 33417,
  },
  {
    name: 'ujjwalp',
    profileImage: 'https://i.pravatar.cc/150?img=3',
    campaignsDone: 12,
    ongoingCampaigns: 2,
    rewards: 28790,
  },
  {
    name: 'david tribou',
    profileImage: 'https://i.pravatar.cc/150?img=4',
    campaignsDone: 10,
    ongoingCampaigns: 1,
    rewards: 27015,
  },
  {
    name: 'Nicolas',
    profileImage: 'https://i.pravatar.cc/150?img=5',
    campaignsDone: 9,
    ongoingCampaigns: 2,
    rewards: 19874,
  },
];

const TotalGrowthBarChart = ({ isLoading, leaderboardData = dummyLeaderboardData }) => {
  return (
    <>
      {isLoading ? (
        <Typography sx={{ color: '#fff', textAlign: 'center', mt: 5 }}>Loading...</Typography>
      ) : (
        <MainCard sx={{ backgroundColor: '#1e1e2f', color: '#fff', p: 3 }}>
          <Grid container spacing={gridSpacing} justifyContent="center">
            <Grid item xs={12}>
              <Typography variant="h4" gutterBottom sx={{ textAlign: 'center', color: '#fff' }}>
                Top Contributors
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <TableContainer component={Paper} sx={{ backgroundColor: '#2c2c3e', boxShadow: 'none' }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Rank</TableCell>
                      <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Username</TableCell>
                      <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Campaigns Done</TableCell>
                      <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Ongoing Campaigns</TableCell>
                      <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Rewards</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(leaderboardData || []).map((user, index) => (
                      <TableRow key={index} hover sx={{ '&:hover': { backgroundColor: '#3b3b50' } }}>
                        <TableCell align="center" sx={{ color: '#fff' }}>{index + 1}</TableCell>
                        <TableCell align="center">
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Avatar src={user.profileImage} alt={user.name} sx={{ width: 36, height: 36, mr: 1 }} />
                            <Typography variant="subtitle2" sx={{ color: '#fff' }}>
                              {user.name}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="center" sx={{ color: '#fff' }}>{user.campaignsDone}</TableCell>
                        <TableCell align="center" sx={{ color: '#fff' }}>{user.ongoingCampaigns}</TableCell>
                        <TableCell align="center" sx={{ color: '#fff' }}>${user.rewards.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
          </Grid>
        </MainCard>
      )}
    </>
  );
};

TotalGrowthBarChart.propTypes = {
  isLoading: PropTypes.bool,
  leaderboardData: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      profileImage: PropTypes.string.isRequired,
      campaignsDone: PropTypes.number.isRequired,
      ongoingCampaigns: PropTypes.number.isRequired,
      rewards: PropTypes.number.isRequired,
    })
  ),
};

TotalGrowthBarChart.defaultProps = {
  leaderboardData: dummyLeaderboardData,
};

export default TotalGrowthBarChart;
