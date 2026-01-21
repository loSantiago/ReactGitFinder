interface UserData{
    avatar_url: string,
    name: string,
    username: string,
    bio?: string,
    followers: string,
    blog? : string,
    mail?: string
}

interface RepositoryData{
    full_name: string,
    description: string,
    visibility: string,
    language: string,
    html_url: string
    stargazers_count: string,
    forks: string
}

interface PropsRepository {
    repo_link: string,
    repo_name: string,
    repo_status: string,
    description: string,
    prog_lang: string,
    stars: string,
    stats: string
    repos_quantity: number
}

interface PropsProfile{
    avatar_src: string,
    orgName: string,
    username: string,
    description?: string,
    followers: string,
    link? : string,
    mail?: string
}

interface PropsInput{
  handleInputValue: (event: React.KeyboardEvent<HTMLInputElement>) => void
  updateInputValue: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export type {
    UserData,
    RepositoryData,
    PropsRepository,
    PropsProfile,
    PropsInput
}