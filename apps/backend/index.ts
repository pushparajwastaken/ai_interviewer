import express from "express";
import cors from "cors";
import { InterviewRequestSchema } from "./types";
import {scrapeGithub} from "./scrapers/github.ts";
const app = express();
app.use(express.json());
app.use(cors())
app.post("/api/v1/interview/start", async (req, res) => {
  const{success,data}= InterviewRequestSchema.safeParse(req.body);
  if(!success){
    res.status(411).json({ message: "Invalid input data" });
    return;
  }
  //TODO:- Make a linkedin Scraper to get the linkedin profile data
  //url can be very malformed, probably use an slm
  const githubUrl = data.githubUrl.endsWith("/")?data.githubUrl.slice(0, -1):data.githubUrl;
  const githubUsername = githubUrl.split("/").pop();
const githubData=await scrapeGithub(githubUsername!);
res.json({github:githubData})
}

)
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});