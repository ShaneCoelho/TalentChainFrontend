import React, { useState, useEffect } from 'react';
import { Box, TextField, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Paper } from '@mui/material';
import { NavLink } from 'react-router-dom';

const CampaignList2 = () => {
  const [campaigns] = useState([
    { id: 1, name: "Summer Giveaway", start_date: "2025-06-01", prize: "$5000", status: "Active" },
    { id: 2, name: "Holiday Bonanza", start_date: "2025-12-01", prize: "$3000", status: "Upcoming" },
    { id: 3, name: "Tech Fest", start_date: "2025-09-10", prize: "$7000", status: "Completed" },
    { id: 4, name: "Back to School", start_date: "2025-08-15", prize: "$2000", status: "Active" },
    { id: 5, name: "Fitness Challenge", start_date: "2025-07-20", prize: "$4000", status: "Ongoing" }
  ]);
  const [filteredCampaigns, setFilteredCampaigns] = useState(campaigns);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const filtered = campaigns.filter(campaign => 
      campaign.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredCampaigns(filtered);
    setPage(0);
  }, [search, campaigns]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography sx={{ fontSize: '20px', fontWeight: 'bold', color: '#252526' }}>Manage Campaign</Typography>
        <Button component={NavLink} to="/startup/campaign/create-campaign" sx={{ color: 'white', backgroundColor: '#252526', '&:hover': { backgroundColor: 'white', color: '#252526' } }} variant="contained">Create New Campaign</Button>
      </Box>
      <TextField
        label="Search Campaign"
        variant="outlined"
        fullWidth
        sx={{ mb: 2 }}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Box sx={{ width: '100%' }}>
        <Paper sx={{ width: '100%', mb: 2, overflow: 'hidden' }}>
          <TableContainer>
            <Table sx={{ minWidth: 750 }}>
              <TableHead>
                <TableRow>
                  <TableCell>Campaign Name</TableCell>
                  <TableCell>Start Date</TableCell>
                  <TableCell>Prize</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredCampaigns.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((campaign) => (
                  <TableRow key={campaign.id}>
                    <TableCell>{campaign.name}</TableCell>
                    <TableCell>{campaign.start_date}</TableCell>
                    <TableCell>{campaign.prize}</TableCell>
                    <TableCell>{campaign.status}</TableCell>
                    <TableCell align="right">
                      <Button component={NavLink} to={`/business/campaign/${campaign.id}`} variant="contained" size="small">View</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredCampaigns.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      </Box>
    </Box>
  );
};

export default CampaignList2;