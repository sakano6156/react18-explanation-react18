import { useState } from "react"


const AutoBatchEventHandler = () => {
            console.log('AutoBatchEventHandler')

    const [state1, setState1] = useState(0)
    const [state2, setState2] = useState(0)

    const onCLickUpdateButton = () => {
        console.log(state1)
        setState1(state1 + 1)
        console.log(state1)
        setState2(state2 + 1)
    }

  return (
    <div>
        <div>AutoBatchEventHandler</div>
        <button onClick={onCLickUpdateButton}>更新</button>
        <p>State1: {state1}</p>
        <p>State2: {state2}</p>
    </div>
  )
}

export default AutoBatchEventHandler