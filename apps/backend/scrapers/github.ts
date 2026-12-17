import axios from "axios"
import {HttpsProxyAgent} from "https-proxy-agent"
const HttpAgent=new HttpsProxyAgent(process.env.PROXY_URL!)
export async function scrapeGithub(username:String) {
      const userRepoInform=await axios.get(`https://api.github.com/users/${username}/repos`, { httpsAgent: HttpAgent } )
const filteredUserReposData=userRepoInform.data.map((x:any)=>({
    description:x.description,
    name:x.name,
    fullName:x.full_name,
    stars:x.stargazers_count,
}))
return { github: filteredUserReposData };
}