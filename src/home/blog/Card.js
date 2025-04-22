import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea, Button } from '@mui/material';
import './blog.css';

export default function BlogCard() {
  return (
    <Card 
      sx={{ 
        maxWidth: 300, 
        borderRadius: '16px', 
        backgroundColor: '#1e1e1e', 
        transition: '0.3s',
        '&:hover': {
          boxShadow: '0px 4px 20px rgba(105, 118, 190, 0.4)',
          transform: 'translateY(-5px)'
        }
      }}
    >
      <CardActionArea>
        <CardMedia
          component="img"
          height="200"
          image="https://images.unsplash.com/photo-1547032175-7fc8c7bd15b3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="web3 profile"
        />
        <CardContent sx={{ backgroundColor: "#252526", paddingBottom: 2 }}>
          <Typography 
            className="our-font"
            sx={{ color: "white", fontSize: "20px", paddingTop: "16px" }}
          >
            Web3 Talent Chain
          </Typography>
          <Typography 
            sx={{ color: "#6976be", fontSize: "12px", marginBottom: 1 }}
          >
            May 30, 2025
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ color: "#cccccc", fontSize: "13px", marginBottom: 2 }}
          >
            A decentralized ecosystem empowering open-source contributors and startups through provable reputation.
          </Typography>
          <Button 
            variant="outlined" 
            size="small"
            sx={{ 
              borderColor: "#6976be", 
              color: "#6976be", 
              fontSize: '11px',
              textTransform: 'none',
              '&:hover': {
                backgroundColor: "#6976be",
                color: "white"
              }
            }}
          >
            View Reputation
          </Button>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
