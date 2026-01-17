import React, { useDebugValue, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";



const Paste = () => {

  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDate = pastes.filter(
    (paste) => paste.title.
    toLowerCase().includes
    (searchTerm.toLowerCase())
  )

  function handleDelete(pasteId){
    dispatch(removeFromPastes(pasteId));
  }

  return (
    <div>
      <input type="search" 
      placeholder='Search here'
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className='p-2 rounded-2xl min-w-[600px] mt-5'
      />

      <div className='flex flex-col gap-5 mt-5'>
        {
          filteredDate.length > 0 && 
          filteredDate.map(
            (paste) => 
            {
              return (
                <div className='border border-black p-4 flex flex-col justify-center items-center'>
                  <div>
                    {paste.title}
                  </div>
                  <div>
                    {paste.content}
                  </div>
                  <div className='flex flex-row gap-4 place-content-evenly mt-4'>
                    <button>
                      
                      <a href={`/?pasteId=${paste?._id}`} className='text-white'>
                        Edit
                      </a>
                    </button>

                    <button>
                      <a className='text-white' href={`/pastes/${paste._id}`}>
                        View
                      </a>
                    </button>

                    <button onClick={() => handleDelete(paste._id)}>
                      Delete
                    </button>

                    <button onClick={() => {
                      navigator.clipboard.writeText(paste.content);
                      toast.success("Copied to Clipboard");
                    }}>
                      Copy
                    </button>

                    <button>
                      Share
                    </button>

                  </div>

                  <div>
                    {paste.createdAt}
                  </div>

                </div>
              )
            }
          )
        }
      </div>


    </div>
  )
}

export default Paste
