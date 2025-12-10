import React from 'react'

function hit() {
  alert("Button clicked!");
}

const App = () => {
  return (
    <>
    <p className='flex items-center justify-center text-red-500 font-bold bg-blue-400'>React Project</p>
    <div  className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className='text-3xl font-bold underline p-10 transition duration-500 ease-in-out transform hover:scale-110'>Hello, Tailwind CSS!</h1>
      <img className="w-32 h-32 animate-spin transition duration-500 ease-in-out transform hover:scale-110 " src="src/assets/react.svg" alt="React Logo" />
      <button onClick={hit} className='bg-blue-600 p-2 text-white rounded cursor-pointer'>click it</button>
    </div>
    </>
  )
}

export default App