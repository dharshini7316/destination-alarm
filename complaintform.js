// src/SubmitComplaint.js
import React, { useState } from "react";
import { db, storage, auth } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

function SubmitComplaint() {
  const [category, setCategory] = useState("Classroom");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let photoURL = "";

      if (photo) {
        const storageRef = ref(storage, `complaint_photos/${photo.name}`);
        await uploadBytes(storageRef, photo);
        photoURL = await getDownloadURL(storageRef);
      }

      // Save complaint in Firestore
      await addDoc(collection(db, "complaints"), {
        studentId: auth.currentUser.uid,
        category,
        description,
        photoURL,
        status: "OPEN",
        createdAt: serverTimestamp()
      });

      alert("Complaint submitted successfully!");
    } catch (error) {
      console.error(error);
      alert("Error submitting complaint");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Classroom</option>
        <option>Hostel</option>
        <option>Washroom</option>
        <option>Lab</option>
        <option>Other</option>
      </select>
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />
      <button type="submit">Submit Complaint</button>
    </form>
  );
}

export default SubmitComplaint;