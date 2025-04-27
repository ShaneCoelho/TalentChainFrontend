import React, { useState } from "react";
import { Box, TextField, IconButton, Typography, Paper } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { styled } from "@mui/material/styles";

// Define custom styles for a dark theme
const ChatBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  width: "100%",
  maxWidth: 600,
  margin: "auto",
  padding: theme.spacing(2),
  background: "#121212",  // Dark background
  borderRadius: "15px",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
  height: "75vh",  // Reduced height
}));

const ChatPaper = styled(Paper)(({ theme }) => ({
  flex: 1,  // Allow the paper to take up remaining space
  overflowY: "auto",
  padding: theme.spacing(2),
  backgroundColor: "#333", // Dark paper background
  borderRadius: "15px",
  boxShadow: "none",
}));

const ChatInputContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  marginTop: theme.spacing(2),
  padding: theme.spacing(1),
}));

const ChatInput = styled(TextField)(({ theme }) => ({
  flexGrow: 1,
  marginRight: theme.spacing(1),
  "& .MuiOutlinedInput-root": {
    borderRadius: "20px",
    backgroundColor: "#444", // Dark input background
    color: "#fff", // Light text in input
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "#888", // Lighter border color for dark mode
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "#bbb", // Lighter border on hover
    },
  },
}));

const API_KEY = "AIzaSyCsurkZoCMCxjhcrfQakXrHSLVmQti8m-s";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

const PROMPT = `You are a help chatbot for the Web3 Talent Chain startup platform. Answer questions only related to the TalentChain project. If a question is out of context, respond with 'Question out of context'. ...`; // Keep the original project details here

const ChatBotFreelancer = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { text: input, sender: "user" }];
    setMessages(newMessages);
    setInput("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: PROMPT + "\n\nUser: " + input + "\nBot:" }] }],
        }),
      });
      const data = await response.json();
      const botMessage = data.candidates?.[0]?.content?.parts?.[0]?.text || "Question out of context";
      setMessages([...newMessages, { text: botMessage, sender: "bot" }]);
    } catch (error) {
      setMessages([...newMessages, { text: "Error getting response", sender: "bot" }]);
    }
  };

  return (
    <ChatBox>
      <Typography variant="h5" align="center" sx={{ mb: 2, fontWeight: 600, color: "#fff" }}>
        TalentChain Help ChatBot
      </Typography>
      <ChatPaper>
        {messages.map((msg, index) => (
          <Typography
            key={index}
            sx={{
              textAlign: msg.sender === "user" ? "right" : "left",
              margin: "8px 0",
              padding: "10px",
              borderRadius: "20px",
              backgroundColor: msg.sender === "user" ? "#3f8cfc" : "#444", // Lighter background for user messages
              color: "#fff", // White text for better contrast
              maxWidth: "80%",
              display: "inline-block",
              wordWrap: "break-word",
              boxShadow: msg.sender === "user" ? "0 4px 6px rgba(0, 0, 0, 0.3)" : "none",
            }}
          >
            {msg.text}
          </Typography>
        ))}
      </ChatPaper>
      <ChatInputContainer>
        <ChatInput
          variant="outlined"
          placeholder="Ask about TalentChain..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
        />
        <IconButton
          color="primary"
          onClick={handleSend}
          sx={{
            backgroundColor: "#1976d2",
            color: "#fff",
            borderRadius: "50%",
            "&:hover": {
              backgroundColor: "#1565c0",
            },
            transition: "all 0.3s ease",
          }}
        >
          <SendIcon />
        </IconButton>
      </ChatInputContainer>
    </ChatBox>
  );
};

export default ChatBotFreelancer;
