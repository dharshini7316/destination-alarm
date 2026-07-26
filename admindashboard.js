// src/AdminDashboard.js
import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, onSnapshot, updateDoc, doc } from "firebase/firestore";

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "complaints"), (snapshot) => {
      setComplaints(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsubscribe();
  }, []);

  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "complaints", id), { status });
  };

  return (
    <div>
      <h2>All Complaints</h2>
      {complaints.map((c) => (
        <div key={c.id}>
          <p><strong>Category:</strong> {c.category}</p>
          <p><strong>Description:</strong> {c.description}</p>
          <p><strong>Status:</strong> {c.status}</p>
          {c.photoURL && <img src={c.photoURL} width="200" alt="Complaint" />}
          <button onClick={() => updateStatus(c.id, "IN_PROGRESS")}>Mark In Progress</button>
          <button onClick={() => updateStatus(c.id, "SOLVED")}>Mark Solved</button>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;