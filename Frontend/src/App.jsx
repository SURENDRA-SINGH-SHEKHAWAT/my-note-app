import React, { useState, useEffect } from "react";
import axios from "axios";

const App = () => {

// for note fetch
  const [note, setNotes] = useState([]);
  function fetchNotes() {
    axios.get("/api/note")
    .then((res) => {
      setNotes(res.data.note);
    });
  }

  useEffect(() => {
    fetchNotes();
  }, []);
   
  // for form only
  function handleSubmit(e) {
    e.preventDefault();

    const { title, desc } = e.target.elements;

    console.log(title.value, desc.value);

    axios.post("/api/note", {
        title: title.value,
        desc: desc.value,
      })
      .then((res) => {
        console.log(res.data);
        fetchNotes();
      });
  }



  function handleDeleteNote(noteId){
    axios.delete("/api/note/"+noteId)
    .then((res)=>{
      console.log(res.data)
      fetchNotes()
    })
  }

  function handleUpdateNote(noteId,oldTitle,oldDesc){

    const title= window.prompt("Enter your nre title",oldTitle)
    if(title==null) return


    const desc= window.prompt("Enter your Desc",oldDesc)
    if(desc==null) return

    axios.patch("/api/note/"+noteId,{title,desc})
    .then((res)=>{
       console.log(res.data)
       fetchNotes()
    })
  }

  return (
    <>
      <form action="" onSubmit={handleSubmit} className="note-create-from">
        <input name="title" type="text" placeholder=" Enter title" />

        <input name="desc" type="text" placeholder="Enter Desc" />

        <button>Create Note</button>
      </form>

      <div className="notes">
        {note.map((note, idx) => {
          return (
            <div className="card" key={note._id}>
              <h2>{note.title}</h2>
              <p>{note.desc}</p>
              <button onClick={()=>{handleDeleteNote(note._id)}} >delete</button>
              <button onClick={()=>{handleUpdateNote(note._id,note.title,note.desc)}}>Update</button>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default App;
