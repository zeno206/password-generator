import { useCallback, useEffect, useState,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [number,setnumber] = useState(false)
    const [character,setcharacter] = useState(false)
      const [password,setpassword] = useState("")
      
      const copypassword = useRef(null)

      const passwordgenerator = useCallback(()=>{
        let pass = ""
        let string = "ABCDEFGHIJKLMNOPRSTUVWXYZabcdefghiklmniopqrstuvwxyz"

        if(number) string += "1234567890"
        if(character) string +="~!@#$%^^&&*(())_"

        for( let i =1; i <= length; i++){
          let char = Math.floor(Math.random()*string.length)+1;
          pass += string.charAt(char);
        }
        setpassword(pass)


      }
      ,[length,number,character,setpassword])

      const mypassword = useCallback(()=>{
        window.navigator.clipboard.writeText(password)
      },
      [password])


   



      useEffect(()=>{
        passwordgenerator()
      },
      [length,number,character])



  return (
    <>
    <div className='bg-black w-full s-hundred px-5 pt-40 pb-80'>
      <div className='bg-orange-400 w-1/2  text-center mx-auto  mt-10  flex pl-4 pr-2 pt-5 rounded-tl-lg rounded-tr-lg'>
      <input className='rounded-tl-lg rounded-bl-lg pt-2 pb-2 pl-2 mt-0 mb-0  w-full
      ' 
      type="text" value={password} placeholder='password' readOnly ref={copypassword}></input>
      <button className='bg-blue-800 px-6 text-white    w-30 rounded-tr-lg rounded-br-lg' onClick={mypassword}>Copy</button>
      </div>
      <div className='bg-orange-400 w-1/2 text-center mx-auto  mt-0  flex px-4 pb-5 pt-3 rounded-bl-lg rounded-br-lg' >
      <input type="range" 
      min={8}
      max={16}
      value={length}
      className='cursor-pointer w-50'
      onChange={(e)=>{
        setlength(e.target.value)
      }}
      /><label className='text-white  ml-2 mt-0 px-2' >Length {length}</label>
      
      <input  
      className='ml-10'
       type="checkbox"
      defaultValue={number}
      onChange={()=>{
          setnumber((prev)=>!prev)
        }}/>
      <label className='text-white mt-0 px-2'>Number</label>

        <input className='ml-10' type="checkbox"
        defaultValue={character}
        onChange={()=>{
          setcharacter((prev)=>!prev)
        }}
       /><label className='text-white mt-0 px-2'>Character</label>
      </div>
    </div>

    </>
  )
}

export default App
