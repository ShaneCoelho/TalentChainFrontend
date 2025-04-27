import PropTypes from 'prop-types';
import { Grid, Typography, Avatar, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import { gridSpacing } from 'store/constant';

// Dummy leaderboard data
const dummyLeaderboardData = [
  {
    name: 'Ynez Diaz',
    profileImage: 'https://media.istockphoto.com/id/1915382108/photo/smiling-friendly-confident-millennial-caucasian-lady-manager-teacher-in-formal-wear-with.webp?a=1&b=1&s=612x612&w=0&k=20&c=jTHPf2MKMHspKL_FAmvFsF0O_kx1AsEjoszEuIikzgU=',
    campaignsDone: 21,
    ongoingCampaigns: 2,
    rewards: 49846,
  },
  {
    name: 'Jason D',
    profileImage: 'data:image/jpeg;base64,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',
    campaignsDone: 18,
    ongoingCampaigns: 2,
    rewards: 33790,
  },
  {
    name: 'Lyris Gonsalez',
    profileImage: 'https://media.istockphoto.com/id/1477871401/photo/portrait-of-happy-young-businesswoman-arms-crossed-with-looking-at-camera-on-white-background.jpg?s=2048x2048&w=is&k=20&c=fRmKDBvPIhkWaFiLxKEdByu7M8QzbOqtbOrTje_H5-4=',
    campaignsDone: 15,
    ongoingCampaigns: 3,
    rewards: 23417,
  },

  {
    name: 'Antoneli ',
    profileImage: 'https://i.pravatar.cc/150?img=4',
    campaignsDone: 10,
    ongoingCampaigns: 1,
    rewards: 27015,
  },
  {
    name: 'Emma Stone',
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
        <MainCard sx={{ backgroundColor: '#1e1e2f', color: '#fff', p: 2, borderRadius: '15px', boxShadow: '0 8px 15px rgba(0, 0, 0, 0.3)' }}>
          <Grid container spacing={gridSpacing} justifyContent="center">
            <Grid item xs={15}>
              <Typography variant="h4" gutterBottom sx={{ textAlign: 'center', color: '#fff', fontWeight: 700 }}>
                LeaderBoard
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <TableContainer component={Paper} sx={{ backgroundColor: '#2c2c3e', boxShadow: 'none', borderRadius: '10px' }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Rank</TableCell>
                      <TableCell align="left" sx={{ color: '#fff', fontWeight: 'bold' }}>Username</TableCell>
                      <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Campaigns Done</TableCell>
                      <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Ongoing Campaigns</TableCell>
                      <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Rewards</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(leaderboardData || []).map((user, index) => (
                      <TableRow key={index} hover sx={{ '&:hover': { backgroundColor: '#3b3b50' }, transition: 'all 0.3s ease' }}>
                        <TableCell align="center" sx={{ color: '#fff' }}>{index + 1}</TableCell>
                        <TableCell align="left">
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar src={user.profileImage} alt={user.name} sx={{ width: 32,height: 32, mr: 2 }} />
                            <Typography variant="subtitle2" sx={{ color: '#fff', textAlign: 'left', fontWeight: 500 }}>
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