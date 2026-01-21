import type { PropsInput } from "../services/Interfaces"


function Input(props: PropsInput) {

  return (
    <input
      className='searchInput'
      type="text"
      placeholder='Type and Press Enter to Search'
      onChange={props.updateInputValue}
      onKeyUp={props.handleInputValue}
    />
  )
}

export default Input