import { db, auth, storage } from "../config/firebase";
import { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
export function Movies() {
  const [movieList, setMovieList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  //collection reference for get table data
  const moviesCollectionRef = collection(db, "movies");
  //udate title state
  const [updateMovieTitle, setUpdateMovieTitle] = useState({});

  //new movie state
  const [newMovieTitle, setNewMovieTitle] = useState("");
  const [newMovieReleaseDate, setNewMovieReleaseDate] = useState("0");
  const [newMovieReceivedAnOscar, setNewMovieReceivedAnOscar] = useState(false);

  //file upload state
  const [fileUpload, setFileUpload] = useState(null);

  const getMoviesList = async () => {
    try {
      setLoading(true);
      const data = await getDocs(moviesCollectionRef);
      const filteredData = data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      setMovieList(filteredData);
      console.log("Fetched movies:", filteredData);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteMovie = async (id) => {
    const movieDoc = doc(db, "movies", id);
    try {
      await deleteDoc(movieDoc);
      getMoviesList();
    } catch (error) {
      console.error("Error deleting movie:", error);
    }
  };
  const uploadFile = async () => {
    if (!fileUpload) return;
    const fileFolderRef = ref(storage , `profile-pictures/${fileUpload.name}`);
    const fileRef = ref(fileFolderRef, fileUpload.name);
    try {
    await uploadBytes(fileRef, fileUpload);
      const url = await getDownloadURL(fileRef);
      console.log(url);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };
  const updateMovie = async (id) => {
    const movieDoc = doc(db, "movies", id);
    try {
      await updateDoc(movieDoc, { title: updateMovieTitle[id] });
      getMoviesList();
      // Clear the input after update
      setUpdateMovieTitle({
        ...updateMovieTitle,
        [id]: "",
      });
    } catch (error) {
      console.error("Error updating movie:", error);
    }
  };

  useEffect(() => {
    getMoviesList();
  }, []);

  const onSubmitMovie = async () => {
    try {
      await addDoc(moviesCollectionRef, {
        Title: newMovieTitle,
        releaseDate: newMovieReleaseDate,
        receivedAnOscar: newMovieReceivedAnOscar,
        userId: auth?.currentUser?.uid,
      });
      getMoviesList();
      setNewMovieTitle("");
      setNewMovieReleaseDate(0);
      setNewMovieReceivedAnOscar(false);
    } catch (error) {
      console.error("Error adding movie:", error);
    }
  };

  if (loading) return <div>Loading movies...</div>;
  if (error) return <div>Error: {error}</div>;
  

  return (
    <>
      <div>
        <input
          type="text"
          placeholder=" 
        movies title.."
          value={newMovieTitle}
          onChange={(e) => setNewMovieTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder=" 
        movies release date.."
          value={newMovieReleaseDate}
          onChange={(e) => setNewMovieReleaseDate(Number(e.target.value))}
        />

        <label>Received an Oscar</label>
        <input
          type="checkbox"
          value={newMovieReceivedAnOscar}
          onChange={(e) => setNewMovieReceivedAnOscar(e.target.checked)}
        />
        <button onClick={onSubmitMovie}>Submit Movie</button>
      </div>
      <div>
        {movieList.map((movie) => (
          <div key={movie.id}>
            <h1>{movie.Title}</h1>
            <p>Date :{movie.releaseDate}</p>
            <input
              placeholder="Update Movie Title"
              type="text"
              value={updateMovieTitle[movie.id] || ""}
              onChange={(e) =>
                setUpdateMovieTitle({
                  ...updateMovieTitle,
                  [movie.id]: e.target.value,
                })
              }
            />
            <button onClick={() => updateMovie(movie.id)}>Update Movie</button>
            <button onClick={() => deleteMovie(movie.id)}>Delete Movie</button>
          </div>
        ))}
      </div>
      <div>
        <input type="file" onChange={(e) => setFileUpload(e.target.files[0])} />
        <button onClick={uploadFile}>Upload file</button>
      </div>
    </>
  );
}
