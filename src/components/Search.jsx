import React from 'react'
import searchImg from '../assets/search.svg'
const Search = ({searchTerm,setSearchTerm})=> {
  return (
    <div className='search'>
      <div>
        <img src={searchImg} alt="" />
        <input
         type="text"
         placeholder='Search Through Thousands Of Movies'
         value={searchTerm}
         onChange={(event)=>setSearchTerm(event.target.value)} 
        />
      </div>
    </div>
  )
}

export default Search