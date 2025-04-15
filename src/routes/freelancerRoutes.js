import { lazy } from "react";
import { useNavigate } from 'react-router-dom'; 
import { useAuth } from '../hooks/auth';
import { useEffect } from 'react';
import PropTypes from 'prop-types'; 
import MainLayout from "layout/MainLayout";
import Loadable from "ui-component/Loadable";

// Dashboard routing
const DashboardDefault = Loadable(lazy(() => import("views/freelancer-dashboard/Default")));
const Setting = Loadable(lazy(() => import("views/setting/freelancer/Setting")));
const CompleteProfilefreelancer = Loadable(lazy(() => import("views/completeprofile/freelancers/CompleteProfile")));
const Campaign = Loadable(lazy(() => import("views/campaign/freelancer/CampaignList")));
const ViewCampaign = Loadable(lazy(() => import("views/campaign/freelancer/ViewCampaign"))); //view campaign one
const SelectedCampaign = Loadable(lazy(() => import("views/campaign/freelancer/SelectedCampaign")));
const CampaignDraft = Loadable(lazy(() => import("views/campaign/freelancer/Draft")));
const AppliedCampaign = Loadable(lazy(() => import("views/campaign/freelancer/AppliedCampaign"))); // ✅ Added Create Campaign Page
const Event = Loadable(lazy(() => import("views/event/freelancer_event/FreelancerEvent")));
const Gifting = Loadable(lazy(() => import("views/freelancer_gifting/freelancer/AcceptedGift")));
const GiftingRequest = Loadable(lazy(() => import("views/freelancer_gifting/freelancer/GiftRequest")));
const SelectedEvent = Loadable(lazy(() => import("views/event/freelancer_event/SelectedEvent")));
const ExploreEvent = Loadable(lazy(() => import("views/event/freelancer_event/ExploreEvent")));
const Account = Loadable(lazy(() => import("views/accounts/freelancer/account")));
const Try = Loadable(lazy(() => import("views/Try")));
const Youtube = Loadable(lazy(() => import("views/youtube/Youtube")));
const ViewTasks = Loadable(lazy(() => import("views/tasks/ViewTasks")));
const Tasks = Loadable(lazy(() => import("views/tasks/Tasks")));
const AppliedCampaignDetails = Loadable(lazy(() => import("views/campaign/freelancer/AppliedCampaignDetails")));

const ProtectedRoute = ({ children }) => {
  const { userType, authToken, isLoading } = useAuth(); 
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && (!authToken || userType !== 'freelancer')) {
      navigate('/login'); 
    }
  }, [authToken, userType, isLoading, navigate]);

  return isLoading ? null : userType === 'freelancer' ? children : null; 
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

// ==============================|| MAIN ROUTING ||============================== //
const MainRoutes = {
  path: "/freelancer",
  element: <MainLayout />,
  children: [
    {
      path: "dashboard",
      element: <ProtectedRoute><DashboardDefault /></ProtectedRoute>
    },
    {
      path: "account",
      element: <ProtectedRoute><Account /></ProtectedRoute>,
    },
    {
      path: "setting",
      element: <ProtectedRoute><Setting /></ProtectedRoute>,
    },
    {
      path: "try",
      element: <Try />,
    },
    {
      path: "completeprofile",
      element: <ProtectedRoute><CompleteProfilefreelancer /></ProtectedRoute>
    },
    {
      path: "campaign",
      children: [
        {
          path: "",
          element: <ProtectedRoute><Campaign /></ProtectedRoute>,
        },
        {
          path: "view/:startupId/:campaignId", // Dynamic route for viewing a campaign
          element: <ProtectedRoute><ViewCampaign /></ProtectedRoute>,
        },
        {
          path: "applied-campaign", // Applied Campaign Page Route
          element: <ProtectedRoute><AppliedCampaign /></ProtectedRoute>,
        },
        {
          path: "applied-campaign-details/:startupId/:campaignId",
          element: <ProtectedRoute><AppliedCampaignDetails /></ProtectedRoute>, // Add this route
        },
        {
          path: ":slug/:id",
          element: <ProtectedRoute><SelectedCampaign /></ProtectedRoute>,
        },
        {
          path: "draft/:id/:slug",
          element: <ProtectedRoute><CampaignDraft /></ProtectedRoute>,
        }
      ],
    },
    {
      path: "event",
      children: [
        {
          path: "",
          element: <ProtectedRoute><Event /></ProtectedRoute>,
        },
        {
          path: "explore",
          element: <ProtectedRoute><ExploreEvent /></ProtectedRoute>,
        },
        {
          path: ":slug/:id",
          element: <ProtectedRoute><SelectedEvent /></ProtectedRoute>,
        },
      ],
    },
    {
      path: "gifting",
      children: [
        {
          path: "",
          element: <ProtectedRoute><Gifting /></ProtectedRoute>
        },
        {
          path: "request",
          element: <ProtectedRoute><GiftingRequest /></ProtectedRoute>
        }
      ]
    },
    {
      path: "youtube",
      element: <Youtube />
    },
    {
      path: "tasks",  // Explore Page Route
      element: <ProtectedRoute><Tasks /></ProtectedRoute>,
    },
    {
      path: "view-tasks/:startupId/:campaignId",
      element: <ProtectedRoute><ViewTasks /></ProtectedRoute>,
    }
  ],
};

export default MainRoutes;

