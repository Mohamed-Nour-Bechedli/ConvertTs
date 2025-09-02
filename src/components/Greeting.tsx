
import { name } from '../type/name'

const Greeting: React.FC <name> = ({name = "Guest"}) => {
  return (
    <div>
        <h1>Hello, {name}!</h1>
    </div>
  )
}

export default Greeting
