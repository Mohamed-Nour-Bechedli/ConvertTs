import { useState } from 'react';
import { counter } from '../type/counter'


const Counter:React.FC <counter> = ({counter}) => {

    const [count, setCount] = useState<number>(counter)

    const increment = () => {
        setCount((prev) => prev + 1);
    }

  return (
    <div>
        <h1>{count}</h1>
        <button onClick={increment}>+</button>
    </div>
  )
}

export default Counter
