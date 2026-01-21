import { useState } from "react";
import getUserInfo from "../Model";

  const [username, setUsername] = useState("")
  const [userData, setUserData] = useState("")

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const handleInputValue = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if(event.key === "Enter"){
          getUserInfo(username)
          .then(data => { setUserData(data) });
        }
    }

    const updateInputValue = (value: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(value.target.value)
    }

    interface Props{
      avatar_src: string,
      orgName: string,
      username: string,
      description?: string,
      followers: string,
      link? : string,
      mail?: string
    }

    const getData = (): Props => {
      return JSON.parse(userData);
    }


    export default {
        handleInputValue,
        updateInputValue,
        getData
    }