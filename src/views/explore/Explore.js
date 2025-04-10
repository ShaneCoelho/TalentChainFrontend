import { Box } from "@mui/system";
import React, { useState, useEffect } from "react";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardMedia from "@mui/material/CardMedia";

// ✅ Dummy Data for Campaigns
const dummyCampaigns = [
  { 
    id: 1, 
    name: "Tech Revolution", 
    startupName: "Innovate Inc.", 
    startDate: "2024-05-10", 
    budget: 5000, 
    src: "https://media.istockphoto.com/id/1201144331/vector/icon-design-element-logo-for-technology-innovation-company-tech-icon-and-symbol.jpg?s=612x612&w=0&k=20&c=Q-zPPtCY9aNohWqcUTB-rEBSd3xoC6fqSEgWDgulrf8=" 
  },
  { 
    id: 2, 
    name: "Green Energy Drive", 
    startupName: "EcoPower", 
    startDate: "2024-06-15", 
    budget: 3000, 
    src: "https://media.istockphoto.com/id/1313843101/vector/blue-logistics-logo-with-lines-highway-vector.jpg?s=612x612&w=0&k=20&c=8mueJQSnrwO6Mr-oRp12v3drokq1RJJZj6PWvmFjmWY=" 
  },
  { 
    id: 3, 
    name: "AI for Healthcare", 
    startupName: "MediTech", 
    startDate: "2024-04-20", 
    budget: 7000, 
    src: "https://media.istockphoto.com/id/1188700274/vector/creative-three-people-icon.jpg?s=612x612&w=0&k=20&c=HLvMnpKlKMv0TAGGlnlFL_ai1CTqM1bU-uOferZu7rU=" 
  },
  { 
    id: 4, 
    name: "Gaming Fest 2024", 
    startupName: "GameOn", 
    startDate: "2024-07-05", 
    budget: 6000, 
    src: "https://media.istockphoto.com/id/1159741374/vector/creative-icon-of-a-half-brain-half-lightbulb-representing-ideas-creativity-knowledge.jpg?s=612x612&w=is&k=20&c=1IFkCU9oHRN2zJ1hJEB4OM3YJ499h44i8b9iXuJNAWU=" 
  },
  { 
    id: 5, 
    name: "E-commerce Boost", 
    startupName: "ShopNow", 
    startDate: "2024-08-01", 
    budget: 4000, 
    src: "https://media.istockphoto.com/id/1176040154/vector/initial-o-and-statistics-business-chart-bar-design.jpg?s=612x612&w=0&k=20&c=bYhtAUHQicC3BVi2Yf9xv2djkF57FIjZHF9WaQYFNoI=" 
  }
];

export default function ExploreCampaigns() {
  const [campaigns, setCampaigns] = useState(dummyCampaigns);
  const [campaignSearch, setCampaignSearch] = useState("");

  useEffect(() => {
    fetch("https://influverse-backend.onrender.com/api/campaigns/list")
      .then((response) => response.json())
      .then((data) => {
        if (data.length > 0) {
          setCampaigns(data);
        }
      })
      .catch(() => console.error("Error fetching campaigns"));
  }, []);

  const handleCampaignSearchChange = (event) => {
    setCampaignSearch(event.target.value);
  };

  const filteredCampaigns = campaigns.filter((campaign) =>
    campaign.name.toLowerCase().includes(campaignSearch.toLowerCase())
  );

  return (
    <Box sx={{ padding: 3 }}>
      {/* 🔹 Top Section: Search & Button */}
      <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
        <TextField
          sx={{ width: "75%" }}
          placeholder="Search Campaign by name"
          variant="outlined"
          onChange={handleCampaignSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <Button                 
                  sx={{ 
                    marginTop: 1, 
                    backgroundColor: "#252526", 
                    color: "#fff", 
                    "&:hover": { backgroundColor: "#3a3a3a" } 
                  }} 
                  variant="contained" 
                 
                >
                  View Campaign</Button>
        
      </Box>

      {/* 🔹 Campaigns List */}
      <Grid container spacing={2}>
        {filteredCampaigns.map((campaign) => (
          <Grid item xs={4} key={campaign.id}>
            <Card sx={{ display: "flex", flexDirection: "column", padding: 2, borderRadius: 2 }}>
              {/* Display Image from `src` */}
              <CardMedia
                component="img"
                sx={{ height: 125, objectFit: "cover", borderRadius: 2 }}
                image={campaign.src} // 🔥 Updated to `src`
                alt={campaign.name}
              />
              <CardContent>
                {/*  Campaign Name */}
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  {campaign.name}
                </Typography>
                {/*  Startup Name */}
                <Typography variant="body2" color="text.secondary">
                  {campaign.startupName}
                </Typography>
                {/*  Start Date */}
                <Typography variant="body2">📅 {campaign.startDate}</Typography>
                {/*  Budget */}
                <Typography variant="body2">💰 Budget: ${campaign.budget}</Typography>
                {/*  View Campaign Button */}
                <Button 
                  sx={{ 
                    marginTop: 1, 
                    backgroundColor: "#252526", 
                    color: "#fff", 
                    "&:hover": { backgroundColor: "#3a3a3a" } 
                  }} 
                  variant="contained" 
                  fullWidth
                >
                  View Campaign
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}









// import { Box } from "@mui/system";
// import React, { useState, useEffect } from "react";
// import TextField from "@mui/material/TextField";
// import SearchIcon from "@mui/icons-material/Search";
// import InputAdornment from "@mui/material/InputAdornment";
// import MenuItem from "@mui/material/MenuItem";
// import FormControl from "@mui/material/FormControl";
// import InputLabel from "@mui/material/InputLabel";
// import Select from "@mui/material/Select";

// import Grid from "@mui/material/Grid";
// import Cards from "./Components/Cards";

// export default function Explore() {
//   const [freelancers, setfreelancers] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [country, setCountry] = useState("");
  
//   const handleSearchQueryChange = (event) => {
//     setSearchQuery(event.target.value);
//   };

//   const handleCountryChange = (event) => {
//     setCountry(event.target.value);
//   };

//   useEffect(() => {
//     // Fetch data from the API endpoint
//     fetch(
//       "https://influverse-backend.onrender.com/api/interface-influence/freelancer/list",
//     )
//       .then((response) => response.json())
//       .then((data) => {
//         // Update state with the fetched data
//         setfreelancers(data);
//       })
//       .catch((error) => console.error("Error fetching data:", error));
//   }, []);
//   //Filter freelancers based on search query and country
//   const filteredfreelancers = freelancers.filter((freelancer) => {
//     return (
//       freelancer.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
//       (country === "" || freelancer.country === country)
//     );
//   });
//   return (
//     <Box>
//       <Box sx={{ display: "flex", justifyContent: "space-between" }}>
//       <TextField
//           sx={{ width: "75%" }}
//           placeholder="Search by name"
//           variant="outlined"
//           onChange={handleSearchQueryChange}
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <SearchIcon />
//               </InputAdornment>
//             ),
//           }}
//         />
//         <Box sx={{width:"23%"}}>
//         <FormControl fullWidth>
//           <InputLabel id="country-label">Country</InputLabel>
//           <Select
//             labelId="country-label"
//             id="country-select"
//             value={country}
//             onChange={handleCountryChange}
//           >
//             <MenuItem value="">All</MenuItem>
//             <MenuItem value="USA">USA</MenuItem>
//             <MenuItem value="UK">UK</MenuItem>
//             <MenuItem value="Canada">Canada</MenuItem>
//             <MenuItem value="Canada">India</MenuItem>
//             {/* Add more countries as needed */}
//           </Select>
//         </FormControl>
//         </Box>
//       </Box>
//       <Box
//         sx={{
//           display: "flex",
//           paddingTop: "20px",
//           justifyContent: "space-between",
//         }}
//       >
       
//         <Box sx={{ width: 1 }}>
//           <Grid container spacing={2}>
//           {filteredfreelancers.map((freelancer) => (
//               <Grid item xs={4} key={freelancer.id}>
//                 <Cards
//                   image={freelancer.image}
//                   name={freelancer.name}
//                   industry={freelancer.industry}
//                   country={freelancer.country}
//                   id={freelancer.id}
//                 />
//               </Grid>
//             ))}
//           </Grid>
//         </Box>
//       </Box>
//     </Box>
//   );
// }
