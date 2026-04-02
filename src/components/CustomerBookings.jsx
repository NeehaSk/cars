import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot, getDocs } from "firebase/firestore";
import { auth, db } from "../firebase";
import "./CustomerBookings.css";

function CustomerBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) { setLoading(false); return; }

    const q = query(
      collection(db, "bookings"),
      where("customerId", "==", user.uid)
    );

    // Real-time listener
    const unsub = onSnapshot(q, async (snap) => {
      const bookingsList = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      
      // Secondary enrichment: Fetch current car images for ANY booking missing one
      try {
        const carsSnap = await getDocs(collection(db, "cars"));
        const carsMap = {};
        carsSnap.forEach(d => {
          const data = d.data();
          if (data.images && data.images.length > 0) {
            carsMap[d.id] = data.images[0];
          }
        });

        const enrichedList = bookingsList.map(b => ({
          ...b,
          // If booking has no image, try to grab the latest one from the cars map
          carImage: b.carImage || carsMap[b.carId] || ""
        }));

        enrichedList.sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
        setBookings(enrichedList);
      } catch (err) {
        console.error("Enrichment Error:", err);
        bookingsList.sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
        setBookings(bookingsList);
      }
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const formatDate = (ts) =>
    ts ? ts.toDate().toLocaleDateString("en-IN", {
      day: "numeric", month: "short", year: "numeric"
    }) : "—";

  const statusClass = (s) => {
    if (s === "confirmed") return "cb-status cb-status--confirmed";
    if (s === "cancelled") return "cb-status cb-status--cancelled";
    return "cb-status cb-status--pending";
  };

  return (
    <div className="cb-page">
      <div className="cb-container">

        {/* ── PAGE HEADER ── */}
        <div className="cb-page-header">
          <div className="cb-page-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div>
            <h1>My Bookings</h1>
            <p>Track all your vehicle booking requests and their current status</p>
          </div>
        </div>

        {/* ── LOADING ── */}
        {loading && (
          <div className="cb-state">
            <div className="cb-spinner" />
            <span>Loading bookings...</span>
          </div>
        )}

        {/* ── EMPTY ── */}
        {!loading && bookings.length === 0 && (
          <div className="cb-empty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M5 17H3V12L6 4h12l3 8v5h-2M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0z"/>
            </svg>
            <h3>No bookings found</h3>
            <p>Browse our Cars page and click "Book Now" to reserve a vehicle.</p>
          </div>
        )}

        {/* ── TABLE ── */}
        {!loading && bookings.length > 0 && (
          <div className="cb-table-wrap">
            <table className="cb-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Vehicle</th>
                  <th>Brand</th>
                  <th>Price</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.id}>
                    <td>
                      <div className="cb-table-img-wrap">
                        {b.carImage ? (
                          <img src={b.carImage} alt={b.carName} className="cb-table-img" />
                        ) : (
                          <div className="cb-table-no-img">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                              <path d="M5 17H3V12L6 4h12l3 8v5h-2M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0z"/>
                            </svg>
                            <span>IMAGE PENDING</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td data-label="Vehicle">
                      <div className="cb-car-cell">
                        <span>{b.carName || "—"}</span>
                      </div>
                    </td>
                    <td data-label="Brand" className="cb-brand">{b.brand || "—"}</td>
                    <td data-label="Price" className="cb-price">
                      ₹ {Number(b.price || 0).toLocaleString("en-IN")}
                    </td>
                    <td data-label="Date" className="cb-date">{formatDate(b.createdAt)}</td>
                    <td data-label="Status">
                      <span className={statusClass(b.status)}>
                        {b.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default CustomerBookings;
