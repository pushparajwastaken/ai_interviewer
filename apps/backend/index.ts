import express from "express";
import { InterviewRequestSchema } from "./types";
import axios from "axios";
import { resolveDocumentURI } from "typescript/unstable/proto";

const app = express();
app.use(express.json());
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
  const userRepoInform=await axios.get(`https://api.github.com/users/${githubUsername}/repos`);
const filteredUserReposData=userRepoInform.data.map((x:any)=>({
    description:x.description,
    name:x.name,
    fullName:x.full_name,
    stars:x.stargazers_count,
}))
res.json({ github: filteredUserReposData })
}

)
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});