import { useState } from 'react'
import './App.css'
import getUserInfo from './Model'
import type { UserData, RepositoryData } from './services/Interfaces'
import Repositorys from './components/Repositorys'
import type { JSX } from 'react/jsx-runtime'
import Input from './components/Input'
import Profile from './components/Profile'


function App() {
  
  const [username, setUsername] = useState("")
  const [userData, setUserData] = useState<UserData | undefined>()
  const [repositoryData, setRepositoryData] = useState<any[] | undefined>()

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleInputValue = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if(event.key === "Enter"){
        getUserInfo(username)
        .then(data => { setUserData(data) })

        getUserInfo(username, "repository")
        .then(repoData => { setRepositoryData(repoData)})
      }
  }

  const updateInputValue = (value: React.ChangeEvent<HTMLInputElement>) => {
      setUsername(value.target.value)
  }

  let repos: JSX.Element[] = [];
  
  repositoryData?.map(item => repos.push(<Repositorys repo_link={item.html_url} repo_name={item.full_name} repo_status={item.visibility} description={item.description} prog_lang={item.language} stars={item.stargazers_count} stats={item.forks} repos_quantity={repositoryData.length} />))

  return (
    <>
      <div>
        <img className="logo" src="../public/logo.png" alt="Site Logo"></img>
      </div>

      <Input handleInputValue={handleInputValue} updateInputValue={updateInputValue}></Input>

      <div className='body-info'>
        { userData && <Profile avatar_src={userData.avatar_url} orgName={userData.name} username={username} description={userData.bio} followers={userData.followers} link={userData.blog} mail={userData.mail} /> }
        {repositoryData && repos}
      </div>

    </>
  )
}

export default App