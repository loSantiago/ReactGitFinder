import type { RepositoryData, UserData } from "./services/Interfaces";

/* eslint-disable @typescript-eslint/no-explicit-any */
async function getUserInfo(username: string = "git", type_search: "profile" | "repository" = "profile") : Promise<UserData | RepositoryData | undefined> {
    const url_profile = "https://api.github.com/users/" + `${username}`
    const url_repositories  = "https://api.github.com/users/" + username + "/repos"
    
    let url = url_profile

    if(type_search === "repository")
        url = url_repositories

    try {
        const data: any = await fetch(url);
        const onlyData: any = (await data.json())
        return onlyData

    } catch (error) {
        console.log(error)
    }
}

export default getUserInfo