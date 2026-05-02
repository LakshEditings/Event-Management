import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";

export const seedSampleData = async () => {
  try {
    // Sample Events
    const events = [
      {
        name: "Kabaddi Tournament 2026",
        date: "2026-05-10",
        city: "Chennai",
        location: "Nehru Stadium",
        organizerId: "sample-organizer-id",
        createdAt: new Date()
      },
      {
        name: "Basketball League",
        date: "2026-05-15",
        city: "Chennai",
        location: "YMCA Grounds",
        organizerId: "sample-organizer-id",
        createdAt: new Date()
      },
      {
        name: "Football Match",
        date: "2026-05-20",
        city: "Bangalore",
        location: "Sree Kanteerava Stadium",
        organizerId: "sample-organizer-id",
        createdAt: new Date()
      }
    ];

    for (const event of events) {
      await addDoc(collection(db, "events"), event);
    }

    console.log("✅ Sample Events Added Successfully!");
    alert("Sample data pushed to Firestore!");

  } catch (error) {
    console.error("Error adding sample data:", error);
  }
};