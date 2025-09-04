import React from "react";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

export default function ModelSelector({ models, onSelect, selectedModel }) {
  const modelList = Array.isArray(models) ? models : [];
  return (
    <FormControl fullWidth sx={{ mb: 2 }}>
      <InputLabel id="model-select-label">Modelo</InputLabel>
      <Select
        labelId="model-select-label"
        value={selectedModel}
        label="Modelo"
        onChange={e => onSelect(e.target.value)}
      >
        <MenuItem value="">Selecione o modelo</MenuItem>
        {modelList.map((m) => (
          <MenuItem key={m.id || m} value={m.id || m}>{m.id || m}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
