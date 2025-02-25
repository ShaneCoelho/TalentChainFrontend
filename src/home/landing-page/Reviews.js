import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';

const userTestimonials = [
  {
    avatar: <Avatar alt="Carlos Sainz" src="https://i.redd.it/carlos-sainz-via-instagram-cover-shoot-for-esquireitalia-v0-we31uizxjpmc1.jpg?width=1178&format=pjpg&auto=webp&s=6c8540388c9945661aac511998ee37ad71a8ead5" />,
    name: 'Carlos Sainz',
    occupation: 'Freelance Developer',
    testimonial:
      "Working with startups through this platform has been an incredible experience. The flexibility and diverse projects allow me to enhance my skills while contributing meaningfully to emerging businesses.",
  },
  {
    avatar: <Avatar alt="Sophia Green" src="https://randomuser.me/api/portraits/women/2.jpg" />,
    name: 'Sophia Green',
    occupation: 'Freelance Graphics Designer',
    testimonial:
      "This platform has connected me with some amazing startups. I love the creative freedom I get while designing branding materials and interfaces for early-stage companies!",
  },
  {
    avatar: <Avatar alt="Charles Lecler" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQJTuWUHin_j4sZa1vEuOhQJltYQpCozDgHA&s" />,
    name: 'Charles Lecler',
    occupation: 'Freelance Full Stack Developer',
    testimonial:
      "I’ve written compelling content for various startup blogs and social media campaigns. The collaboration tools provided make it easy to align with the startup’s vision and goals.",
  },
  {
    avatar: <Avatar alt="Emma Stone" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlEBPz3_RUkINJCoVQj5canf3RUGXax7gw7A&s" />,
    name: 'Emma Stone',
    occupation: 'Freelance Blockchain Developer',
    testimonial:
      "Startups need agile marketing strategies, and this platform has been perfect for bridging the gap between innovative businesses and skilled freelancers like myself!",
  },
  {
    avatar: <Avatar alt="Daniel Brooks" src="https://randomuser.me/api/portraits/men/5.jpg" />,
    name: 'Daniel Brooks',
    occupation: 'Freelance Data Analyst',
    testimonial:
      "Analyzing startup growth trends has been an exciting challenge. This platform ensures smooth collaboration and real-time insights, making my job seamless.",
  },
  {
    avatar: <Avatar alt="Max Vestrapen" src="data:image/jpeg;base64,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" />,
    name: 'Max Verstappen',
    occupation: 'Freelance Buisness Analyst',
    testimonial:
      "This platform ensures smooth collaboration and real-time insights, making my job seamless.",
  },
];

// const logoStyle = {
//   width: '64px',
//   opacity: 0.3,
// };

export default function Testimonials() {
  return (
    <Container
      id="testimonials"
      sx={{
        pt: { xs: 4, sm: 12 },
        pb: { xs: 8, sm: 16 },
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: { xs: 3, sm: 6 },
      }}
    >
      <Box
        sx={{
          width: { sm: '100%', md: '60%' },
          textAlign: { sm: 'left', md: 'center' },
        }}
      >
        <Typography component="h2" variant="h4" color="white" sx={{ fontSize:24, paddingBottom:'12px'}}>
          Freelancer Testimonials
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Discover how freelancers are making an impact by collaborating with startups and helping them grow with their expertise and innovation.
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {userTestimonials.map((testimonial, index) => (
          <Grid item xs={12} sm={6} md={4} key={index} sx={{ display: 'flex' }}>
            <Card
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                flexGrow: 1,
                p: 1,
                backgroundColor: "#5c5b5b"
              }}
            >
              <CardContent>
                <Typography variant="body2" color="text.secondary" sx={{ color: '#F4F4F4' }}>
                  {testimonial.testimonial}
                </Typography>
              </CardContent>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  pr: 2,
                }}
              >
                <CardHeader
                  avatar={testimonial.avatar}
                  title={<Typography sx={{ color: 'white' }}>{testimonial.name}</Typography>}
                  subheader={testimonial.occupation}
                />
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
