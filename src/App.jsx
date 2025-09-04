import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography, Container, Paper, Box } from "@mui/material";
import ChatWindow from "./components/ChatWindow";
import ModelSelector from "./components/ModelSelector";
import MessageInput from "./components/MessageInput";
import { getModels, sendMessage } from "./api";

function App() {
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    getModels().then(setModels);
  }, []);

  const handleSend = async (text) => {
    if (!selectedModel) return;
    setMessages((msgs) => [...msgs, { role: "user", content: text }]);
    const res = await sendMessage(selectedModel, text);
    let aiResponse = "";
    if (res && res.choices && res.choices[0] && res.choices[0].message && res.choices[0].message.content) {
      aiResponse = res.choices[0].message.content;
    }
    setMessages((msgs) => [...msgs, { role: "assistant", content: aiResponse }]);
  };

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            LM Studio WebUI
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 2 }}>
          <ModelSelector models={models} onSelect={setSelectedModel} selectedModel={selectedModel} />
          <ChatWindow messages={messages} />
          <MessageInput onSend={handleSend} />
        </Paper>
      </Container>
    </Box>
  );
}

export default App;
