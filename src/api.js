import axios from "axios";

export async function getModels() {
  const res = await axios.get("http://localhost:8000/models");
  return res.data;
}

export async function sendMessage(model, message) {
  const res = await axios.post("http://localhost:8000/chat", { model, message });
  return res.data;
}
