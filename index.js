import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/api/ai/chat", async (req,res)=>{
  const q = (req.body && req.body.q) || "";
  res.json({ answer: "질문: " + q + " 에 대한 예시 요약입니다. (실서버 연결시 OpenAI 응답으로 대체)" });
});

app.get("/", (req,res)=>res.send("BOINCARE API SERVER RUNNING"));
const PORT = process.env.PORT || 8080;
app.listen(PORT, ()=>console.log("Server on " + PORT));
