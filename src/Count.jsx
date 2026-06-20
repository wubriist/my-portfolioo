import React from 'react'
import { useState } from 'react'
export default function Count() {
    const [count, setCount] = useState(0)
  return (
    <div>
        <p> {count}</p>
       <button onClick={() => setCount((count) => count + 1)}>count</button>  
    </div>
  )
}
