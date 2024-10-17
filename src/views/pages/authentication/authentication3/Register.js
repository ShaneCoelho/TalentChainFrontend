import * as React from "react";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import InputAdornment from "@mui/material/InputAdornment";
import OutlinedInput from "@mui/material/OutlinedInput";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Grid, Typography } from "@mui/material";
import AuthWrapper1 from "../AuthWrapper1";
import { Box } from "@mui/system";
import TextField from "@mui/material/TextField";
import img1 from "./assets/register1.png";
import "./login2.css";
import Snackbar from "@mui/material/Snackbar";
import { useNavigate } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress"; // Loading spinner

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password1Error, setPassword1Error] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState(""); // Added error state for confirm password
  const [error, setError] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); // To handle loading state

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleCloseSnackbar = () => setOpenSnackbar(false);
  const handleMouseDownPassword = (event) => event.preventDefault();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password1: "",
    password2: "", // Confirm password field
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Check if passwords match and meet criteria
    if (formData.password1.length < 8 || formData.password1.length > 15) {
      setPassword1Error("Password must be between 8 and 15 characters");
      return;
    } else {
      setPassword1Error("");
    }

    if (formData.password1 !== formData.password2) {
      setConfirmPasswordError("Passwords do not match");
      return;
    } else {
      setConfirmPasswordError("");
    }

    setIsSubmitting(true); // Start loading

    try {
      const response = await fetch(
        "https://influverse-backend.onrender.com/auth/registration/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("accessToken", data.access_token);
        localStorage.setItem("refreshToken", data.refresh_token);
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/accounttype");
      } else {
        const errorResponse = await response.json();
        setUsernameError(errorResponse.username ? errorResponse.username[0] : "");
        setEmailError(errorResponse.email ? errorResponse.email[0] : "");
        setPassword1Error(errorResponse.password1 ? errorResponse.password1[0] : "");
        setError(errorResponse.password1 ? errorResponse.password1[0] : "");
        setOpenSnackbar(true);
      }
    } catch (error) {
      console.error("Error logging in:", error);
      setError("Network error. Please try again later.");
      setOpenSnackbar(true);
    }

    setIsSubmitting(false); // Stop loading
  };

  return (
    <AuthWrapper1>
      <Grid container>
        <Grid xs={6}>
          <Box
            className="image-area"
            sx={{ 
              height: "100vh", 
              width: 1, 
              backgroundColor: "#495181", 
              display: "flex", 
              justifyContent: "center", 
              alignItems: "center" 
            }}
          >
            <img src={img1} alt="img" style={{ width: "100%", height: "auto" }} />
          </Box>
        </Grid>
        <Grid xs={6}>
          <form onSubmit={handleSubmit}>
            <Box
              sx={{
                padding: "20px",
                backgroundColor: "#F0ECE5",
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                flexDirection: "column",
              }}
            >
              <Box sx={{ width: 1, margin: "20px", paddingX: "30px" }}>
                <Typography className="font-sty" sx={{ fontSize: "20px" }}>
                  Welcome to,
                </Typography>
                <Typography className="font-sty" sx={{ fontSize: "30px" }}>
                  Talentify
                </Typography>
              </Box>

              <Box
                sx={{
                  margin: "20px",
                  display: "flex",
                  flexDirection: "column",
                  width: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <TextField
                  placeholder="Username"
                  variant="outlined"
                  sx={{ width: "85%", marginY: "20px" }}
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  error={Boolean(usernameError)}
                  helperText={usernameError}
                />
                <TextField
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  name="email"
                  variant="outlined"
                  sx={{ width: "85%", marginY: "20px" }}
                  error={Boolean(emailError)}
                  helperText={emailError}
                />

                <Box sx={{ width: "85%", marginY: "20px" }}>
                  <OutlinedInput
                    sx={{ width: 1 }}
                    name="password1"
                    error={Boolean(password1Error)}
                    value={formData.password1}
                    onChange={handleChange}
                    type={showPassword ? "text" : "password"}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    }
                    placeholder="Password"
                  />
                  <Typography variant="caption" color="error">
                    {password1Error}
                  </Typography>
                </Box>

                <Box sx={{ width: "85%", marginY: "20px" }}>
                  <OutlinedInput
                    sx={{ width: 1 }}
                    name="password2"
                    error={Boolean(confirmPasswordError)}
                    value={formData.password2}
                    onChange={handleChange}
                    type={showPassword ? "text" : "password"}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    }
                    placeholder="Confirm Password"
                  />
                  <Typography variant="caption" color="error">
                    {confirmPasswordError}
                  </Typography>
                </Box>

                {/* Sign up with Google button */}
                <Button
                  variant="contained"
                  sx={{ backgroundColor: "#495181", width: "85%", marginY: "10px" }}
                  size="large"
                >
                  Sign Up with Google
                </Button>

                <Box
                  sx={{
                    display: "flex",
                    width: 1,
                    paddingX: "55px",
                    paddingY: "40px",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography sx={{ display: "flex" }}>
                    Already a user?{" "}
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        paddingLeft: "5px",
                        textDecoration: "none",
                        color: "black",
                      }}
                      component={NavLink}
                      to="/login"
                    >
                      LogIn
                    </Typography>
                  </Typography>

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    className="font-sty"
                    sx={{ backgroundColor: "#495181" }}
                    endIcon={isSubmitting ? <CircularProgress size={20} /> : <SendIcon />} // Add loading animation
                    disabled={isSubmitting} // Disable button while submitting
                  >
                    {isSubmitting ? "Processing..." : "Next"}
                  </Button>
                </Box>
              </Box>
            </Box>
          </form>
          <Snackbar
            open={openSnackbar}
            autoHideDuration={6000}
            onClose={handleCloseSnackbar}
            message={error}
          />
        </Grid>
      </Grid>
    </AuthWrapper1>
  );
};

export default Register;
