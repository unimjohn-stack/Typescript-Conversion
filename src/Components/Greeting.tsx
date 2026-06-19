// import React from 'react'

// Step 1: Create and interface describing the props for the greeting component. The component receives string

interface GreetingProps {
    name: string
}

// Apply the interface to the component props.
 
const Greeting = ({name}: GreetingProps) => {
   return (
     <div>Hello, {name}!</div>
   )
}

// Export the component
 
export default Greeting