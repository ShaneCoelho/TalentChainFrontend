import { useGoogleLogin } from "@react-oauth/google";
import { googleAuth } from "./api";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

// Custom Hook (must start with "use")
const useGoogleLoginHook = () => {
  const [userType, setUserType] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (userType === "startup") {
      navigate("/business/dashboard");
    } else if (userType === "freelancer") {
      navigate("/influencer/dashboard");
    }
  }, [userType, navigate]);

  const responseGoogle = async (authResult) => {
    try {
      if (authResult["code"]) {
        const result = await googleAuth(authResult.code);
        const token = result.data.token;
        const existingUser = result.data.existingUser;
        const role = result.data.role;

        // Store the token in localStorage
        localStorage.setItem("authToken", JSON.stringify(token));

        if (!existingUser) {
          navigate("/accounttype");
        } else {
          setUserType(role);
          localStorage.setItem("user", role);
        }

        console.log("Google Login Successful");
      } else {
        console.log(authResult);
        throw new Error(authResult);
      }
    } catch (e) {
      console.log('Error while Google Login...', e);
    }
  };

  // Return the googleLogin function from useGoogleLogin hook
  return useGoogleLogin({
    onSuccess: responseGoogle,
    onError: responseGoogle,
    flow: "auth-code",
  });
};

export default useGoogleLoginHook;
