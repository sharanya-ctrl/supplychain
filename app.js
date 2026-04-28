import { db } from "./firebase.js";
import { collection, getDocs } from "firebase/firestore";

async function getOrders() {
  const querySnapshot = await getDocs(collection(db, "orders"));

  querySnapshot.forEach((doc) => {
    console.log(doc.data());
  });
}

window.getOrders = getOrders;