import React, { useState } from "react";
import { Box, TextField, IconButton } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

export default function MessageInput({ onSend }) {
  const [text, setText] = useState("");
  return (
    <Box component="form" onSubmit={e => {e.preventDefault(); onSend(text); setText("");}} sx={{ display: 'flex', mt: 2 }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Digite sua mensagem..."
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <IconButton type="submit" color="primary" sx={{ ml: 1 }}>
        <SendIcon />
      </IconButton>
    </Box>
  );
}
