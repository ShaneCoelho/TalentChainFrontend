import React, { useState } from 'react';
import {
  Box, Typography, TextField, Button, Avatar, Dialog, DialogActions, DialogTitle, 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const dummyCampaign = {
  name: "AI Chatbot",
  desc: "Build a chatbot that integrates with our service.",
  app_link: "http://app.example.com",
  guide_link: "http://guide.example.com",
  documentation_link: "http://docs.example.com",
  forum_link: "http://forum.example.com",
  skills: "JavaScript, React, Node.js",
  repository: "https://github.com/example/ai-chatbot",
  prize: "$500",
  status: "In Progress",
  start_date: "2025-04-01",
  assignedUsers: [
    { _id: "1", name: "John Doe", image: "https://i.pravatar.cc/100?img=1" }
  ],
  interestedUsers: [
    { _id: "2", name: "Jane Smith", image: "https://i.pravatar.cc/100?img=2" },
    { _id: "3", name: "Alex Johnson", image: "https://i.pravatar.cc/100?img=3" }
  ],
  completedUsers: [
    { _id: "4", name: "Taylor Brown", image: "https://i.pravatar.cc/100?img=4" }
  ]
};

const ViewCampaign = () => {
  const [campaign, setCampaign] = useState(dummyCampaign);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const navigate = useNavigate();

  const handleChange = (field) => (e) => {
    setCampaign({ ...campaign, [field]: e.target.value });
  };

  const handleSave = () => {
    console.log("Saving campaign:", campaign);
    alert("Changes saved (dummy)!");
  };

  const handleAssign = (user) => {
    console.log("Assigned:", user);
  };

  const handleApprove = (user) => {
    console.log("Approved:", user);
    navigate('/startup/campaign/campaign-list');
  };

  const handleReject = (user) => {
    console.log("Rejected:", user);
  };

  const handleDelete = () => {
    console.log("Deleting campaign:", campaign.name);
    setOpenDeleteDialog(false);
    navigate('/startup/campaign/campaign-list');
  };

  return (
    <Box sx={{ p: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h5">Campaign Details</Typography>
        <Button color="error" onClick={() => setOpenDeleteDialog(true)}>Delete Campaign</Button>
      </Box>

      <TextField label="Campaign Name" value={campaign.name} onChange={handleChange('name')} fullWidth margin="normal" />
      <TextField label="Description" value={campaign.desc} onChange={handleChange('desc')} fullWidth margin="normal" multiline />
      <TextField label="App Link" value={campaign.app_link} onChange={handleChange('app_link')} fullWidth margin="normal" />
      <TextField label="Guide Link" value={campaign.guide_link} onChange={handleChange('guide_link')} fullWidth margin="normal" />
      <TextField label="Documentation Link" value={campaign.documentation_link} onChange={handleChange('documentation_link')} fullWidth margin="normal" />
      <TextField label="Forum Link" value={campaign.forum_link} onChange={handleChange('forum_link')} fullWidth margin="normal" />
      <TextField label="Skills Required" value={campaign.skills} onChange={handleChange('skills')} fullWidth margin="normal" />
      <TextField label="Repository Link" value={campaign.repository} onChange={handleChange('repository')} fullWidth margin="normal" />
      <TextField label="Start Date" value={campaign.start_date} fullWidth margin="normal" InputProps={{ readOnly: true }} />
      <TextField label="Prize" value={campaign.prize} fullWidth margin="normal" InputProps={{ readOnly: true }} />
      <TextField label="Campaign Status" value={campaign.status} fullWidth margin="normal" InputProps={{ readOnly: true }} />

      <Button variant="contained" onClick={handleSave} sx={{ mt: 2 }}>Save</Button>

      {/* Assigned Freelancers */}
      <Typography variant="h6" sx={{ mt: 4 }}>Assigned Freelancers</Typography>
      {campaign.assignedUsers.map(user => (
        <Box key={user._id} sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
          <Avatar src={user.image} sx={{ mr: 2 }} />
          {user.name}
        </Box>
      ))}

      {/* Interested Freelancers */}
      <Typography variant="h6" sx={{ mt: 4 }}>Interested Freelancers</Typography>
      {campaign.interestedUsers.map(user => (
        <Box key={user._id} sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
          <Avatar src={user.image} sx={{ mr: 2 }} />
          <Box sx={{ flexGrow: 1 }}>{user.name}</Box>
          <Button variant="outlined" sx={{ mr: 1 }}>View Profile</Button>
          <Button variant="contained" onClick={() => handleAssign(user)}>Assign</Button>
        </Box>
      ))}

      {/* Completed Freelancers */}
      <Typography variant="h6" sx={{ mt: 4 }}>Completed Freelancers</Typography>
      {campaign.completedUsers.map(user => (
        <Box key={user._id} sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
          <Avatar src={user.image} sx={{ mr: 2 }} />
          <Box sx={{ flexGrow: 1 }}>{user.name}</Box>
          <Button color="success" variant="contained" sx={{ mr: 1 }} onClick={() => handleApprove(user)}>Approve</Button>
          <Button color="error" variant="contained" onClick={() => handleReject(user)}>Reject</Button>
        </Box>
      ))}

      {/* Delete Confirmation Dialog */}
      <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
        <DialogTitle>Are you sure you want to delete this campaign?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error">Confirm</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ViewCampaign;
