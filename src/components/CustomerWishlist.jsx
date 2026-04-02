import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp
} from "firebase/firestore";
import "./CustomerPanel.css";

function CustomerWishlist() {
  const [wishlist, setWishlist] = useState([]);

  const user = auth.currentUser;

  // 🔹 FETCH WISHLIST FROM FIREBASE
  const fetchWishlist = async () => {
    if (!user) return;

    const ref = collection(db, "wishlists", user.uid, "items");
    const snapshot = await getDocs(ref);

    const list = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    setWishlist(list);
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <div
      className="customer-page"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1503376780353-7e6692767b70)"
      }}
    >
      <div className="customer-overlay">
        <h1>Wishlist</h1>
        <p className="customer-sub">
          Cars you love and saved
        </p>

        <div className="customer-cards">
          {wishlist.length === 0 && (
            <p style={{ color: "#fff" }}>No cars in wishlist</p>
          )}

          {wishlist.map(car => (
            <div className="customer-card" key={car.id}>
              <img src={car.image} alt={car.name} />
              <div>
                <h3>{car.name}</h3>
                <p>{car.price} • {car.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CustomerWishlist;
