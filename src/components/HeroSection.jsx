// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { useRef } from "react";


// const HeroSection = () => {
//   const inputRef = useRef(null);

//   const inputHandler = () => {
//     console.log(inputRef);
//     inputRef.current.focus();
//     inputRef.current.style.color = 'blue';
//     inputRef.current.placeholder = "enter password";
//     inputRef.current.value = "abc@123";
//   }
 
//   // var settings = {
//   //   dots: true,
//   //   infinite: true,
//   //   speed: 500,
//   //   slidesToShow: 1,
//   //   slidesToScroll: 1,
//   // };
//   return (
//     <>

//     <h1>useRef</h1>
//     <input 
//     ref={inputRef} 
//     type="text"
//     placeholder="enter username" 
//     className="border border-b-cyan-700"
//     />

//     {/* <input ref={inputRef} 
//     type="password"
//      placeholder="enter password"
//      className="border border-b-cyan-500"
//      /> */}

//     <button
//     onClick={inputHandler}
//     className="border border-b-blue-400">
//       submit
//     </button>
//     {/* <div>
//     <Slider {...settings}>
//       <div>
//         <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTezheyLMBHpip12SYXV7X7yFCopZVH4zG_yA&s" className="h-100 w-500" alt="" />
//       </div>
//       <div>
//         <img src="https://thehowler.org/wp-content/uploads/2018/01/roll-safe-meme-1.jpg" className="h-100 w-500" alt="" />
//       </div>
//       <div>
//         <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaeQY65cdyWbjcXb9gNlF5usPUXA_-UzPEAA&s" className="h-100 w-500" alt="" />
//       </div>
//       <div>
//         <img src="https://images.news18.com/ibnlive/uploads/2025/01/pakalu-papito-meme-2025-01-ed0968c6b5390fbb9298dc1b5dea6802-16x9.png?impolicy=website&width=400&height=225" className="h-100 w-500" alt="" />
//       </div>
//       <div>
//         <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMfzfs7RfmOvo2he4B9DfGoxnCtRZCFbLHYw&s" className="h-100 w-500" alt="" />
//       </div>
//       <div>
//         <img src="https://sc0.blr1.digitaloceanspaces.com/large/656020-2bd85d77-56aa-4a90-bf97-a5756e0ced48.jpg" className="h-100 w-500" alt="" />
//       </div>
//     </Slider>
//     </div>

//     <div>
//       <button onClick={() => {}}>Next</button>
//     </div> */}
//     </>  
//   );
// }

// export default HeroSection;

import React, { useState, useTransition } from 'react';

function Login() {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState();

  const handleLogin = () => {

    setMessage("processing login...")
    startTransition(() => {
      setTimeout(() => {
        setMessage("login successfull...")
      },5000)
    })
  }
  return(
    <>
    <div>
    <h1>login form</h1><button onClick={handleLogin}
      className="border border-amber-400"
    >
      {isPending ? "logging in..." : "login"}

    </button>
    <p>{message}</p>
    </div>
    </>
  )
}

export default Login



