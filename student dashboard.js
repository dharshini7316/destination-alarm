// src/MyComplaints.js
import React, { useEffect, useState } from "react";
import { db, auth } from "./firebase";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "complaints"),
      where("studentId", "==", auth.currentUser.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setComplaints(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div>
      <h2>My Complaints</h2>
      {complaints.map((c) => (
        <div key={c.id}>
          <p><strong>Category:</strong> {c.category}</p>
          <p><strong>Description:</strong> {c.description}</p>
          <p><strong>Status:</strong> {c.status}</p>
          {c.photoURL && <img src={c.photoURL} width="200" alt="Complaint" />}
          <hr />
        </div>
      ))}
    </div>
  );
}

export default MyComplaints;