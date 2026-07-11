import { useEffect, useState } from 'react'
import axios from "axios"

function App() {

  const [notes, setnotes] = useState([
    {
      title: "test title 1",
      description: "test descripton"
    },
    {
      title: "test title 2",
      description: "test descripton"
    },
    {
      title: "test title 3",
      description: "test descripton"
    },
    {
      title: "test title 4",
      description: "test descripton"
    },
  ])

  useEffect(() => {
    axios.get("http://localhost:3000/api/notes")
      .then((res) => {
        console.log(res.data);
        setnotes(res.data.notes);
      });
  }, []);

  axios.post("http://localhost:3000/api/notes", {
    title: "My First Note",
    description: "This is my first note"
  })
    .then((res) => {
      console.log(res.data);
    })
    .catch((err) => {
      console.log(err);
    });

  return (
    <>
      <div className="notes">
        {
          notes.map((note) => (
            <div className='note' key={note._id}>
              <h1>{note.title}</h1>
              <p>{note.description}</p>
            </div>
          ))
        }
      </div>
    </>
  )
}

export default App
