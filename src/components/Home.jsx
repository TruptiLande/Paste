import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPaste } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams({});
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);  

  useEffect(() => {
      if(pasteId){
        const paste = allPastes.find((p) => p._id === pasteId);
        console.log("Page found");
        setTitle(paste.title);
        setValue(paste.content);
      }
    }, [pasteId])
    

  function createPaste() {
    const paste = {
      title : title,
      content : value,
      _id : pasteId || Date.now().toString(36),
      createdAt : new Date().toISOString(),
    }

    if(pasteId){
      //update
      dispatch(updateToPaste(paste));
    }

    else{
      //create
      dispatch(addToPastes(paste));
    }

    // after creation or updation
    setTitle('');
    setValue('');
    setSearchParams('');
  }

  return (
    <div>
      <div className="flex flex-row gap-7 place-content-between">
        <input
          type="text"
          placeholder="Enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-2 rounded-2xl mt-2 w-[67%] pl-5"
        />

        <button onClick={createPaste}>
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button>
      </div>

      <div className="mt-8">
        <textarea
          className="rounded-2xl mt-4 min-w-[500px] p-4 border border-gray-500"
          value={value}
          placeholder="Enter content here"
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  );
};

export default Home;
