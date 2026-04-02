import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot, getDocs } from "firebase/firestore";
import { auth, db } from "../firebase";
import "./CustomerEnquiries.css";

function CustomerEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [testDrives, setTestDrives] = useState([]); // New state
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) { setLoading(false); return; }

    // Enquiries Listener
    const qEnq = query(
      collection(db, "enquiries"),
      where("customerId", "==", user.uid)
    );

    // Test Drives Listener
    const qTd = query(
      collection(db, "testDrives"),
      where("customerId", "==", user.uid)
    );

    const unsubEnq = onSnapshot(qEnq, async (snapEnq) => {
      const enqList = snapEnq.docs.map(d => ({ id: d.id, ...d.data() }));

      // Fetch Latest Cars for Images
      try {
        const carsSnap = await getDocs(collection(db, "cars"));
        const imgMap = {};
        carsSnap.forEach(d => {
           const carD = d.data();
           if (carD.images?.length > 0) imgMap[d.id] = carD.images[0];
        });

        // Enrich Enquiries
        const enrichedEnq = enqList.map(e => ({ ...e, carImage: e.carImage || imgMap[e.carId] }));
        enrichedEnq.sort((a,b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
        setEnquiries(enrichedEnq);

        // Fetch Test Drives (manual subscribe for one-shot join)
        const snapTd = await getDocs(qTd);
        const tdList = snapTd.docs.map(d => ({ id: d.id, ...d.data() }));
        const enrichedTd = tdList.map(t => ({ ...t, carImage: t.carImage || imgMap[t.carId] }));
        enrichedTd.sort((a,b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
        setTestDrives(enrichedTd);
        
      } catch(e) { console.error("Sync Error:", e); }
      setLoading(false);
    });

    return () => unsubEnq();
  }, []);

  const formatDate = (ts) =>
    ts ? ts.toDate().toLocaleDateString("en-IN", {
      day: "numeric", month: "short", year: "numeric"
    }) : "";

  return (
    <div className="ce-page">
      <div className="ce-container">

        {/* ===== PAGE HEADER ===== */}
        <div className="ce-page-header">
          <div className="ce-page-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <div>
            <h1>Communication Center</h1>
            <p>Track your enquiries and test drive schedules</p>
          </div>
        </div>

        {/* ===== STATE ===== */}
        {loading && (
          <div className="ce-state">
            <div className="ce-spinner" />
            <span>Syncing records...</span>
          </div>
        )}

        {/* ===== ENQUIRIES SECTION ===== */}
        <div className="ce-section-title">
           <h2>Vehicle Enquiries</h2>
           <span>{enquiries.length} Threads</span>
        </div>

        {!loading && enquiries.length === 0 && (
          <div className="ce-empty">
            <p>No vehicle enquiries found.</p>
          </div>
        )}

        {/* ===== THREAD LIST ===== */}
        {!loading && enquiries.length > 0 && (
          <div className="ce-list">
            {enquiries.map(enq => (
              <div key={enq.id} className={`ce-card ${enq.status === "replied" ? "ce-card--replied" : ""}`}>

                {/* Card Header */}
                <div className="ce-card-header">
                  <div className="ce-card-meta">
                    <div className="ce-car-icon">
                      {enq.carImage ? (
                        <img src={enq.carImage} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M5 17H3V12L6 4h12l3 8v5h-2M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0z"/>
                        </svg>
                      )}
                    </div>
                    <div>
                      <span className="ce-car-name">{enq.carName || "General Enquiry"}</span>
                      <span className="ce-date">{formatDate(enq.createdAt)}</span>
                    </div>
                  </div>
                  <span className={`ce-badge ce-badge--${enq.status || "pending"}`}>
                    {enq.status || "Pending"}
                  </span>
                </div>

                {/* Divider */}
                <div className="ce-divider" />

                {/* Thread */}
                <div className="ce-thread">
                  {/* Customer bubble */}
                  <div className="ce-bubble ce-bubble--you">
                    <div className="ce-bubble-label">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
                        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                      </svg>
                      You
                    </div>
                    <p>{enq.message}</p>
                  </div>

                  {/* Admin reply */}
                  {enq.reply ? (
                    <div className="ce-bubble ce-bubble--admin">
                      <div className="ce-bubble-label">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                        </svg>
                        TorqueX Team
                      </div>
                      <p>{enq.reply}</p>
                    </div>
                  ) : (
                    <div className="ce-awaiting">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                      </svg>
                      Awaiting response from TorqueX
                    </div>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}

        {/* ===== TEST DRIVES SECTION ===== */}
        <div className="ce-section-title" style={{ marginTop: "60px" }}>
           <h2>Test Drive Requests</h2>
           <span>{testDrives.length} Schedules</span>
        </div>

        {!loading && testDrives.length === 0 && (
          <div className="ce-empty">
             <p>No test drive requests scheduled yet.</p>
          </div>
        )}

        {!loading && testDrives.length > 0 && (
          <div className="ce-testdrive-list">
             {testDrives.map(td => (
               <div key={td.id} className="ce-td-card">
                  <div className="ce-td-visual">
                    {td.carImage ? (
                      <img src={td.carImage} alt="" className="ce-td-img" />
                    ) : (
                      <div className="ce-td-no-img">
                         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M5 17H3V12L6 4h12l3 8v5h-2M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0z"/>
                         </svg>
                      </div>
                    )}
                  </div>
                  <div className="ce-td-info">
                     <div className="ce-td-car">
                        <strong>{td.carName}</strong>
                        <span>{td.brand}</span>
                     </div>
                     <div className="ce-td-time">
                        <div className="ce-td-date-box">
                           <span className="ce-date-lbl">Date</span>
                           <strong>{td.date}</strong>
                        </div>
                        <div className="ce-td-date-box">
                           <span className="ce-date-lbl">Time</span>
                           <strong>{td.time}</strong>
                        </div>
                     </div>
                  </div>
                  <div className={`ce-badge ce-badge--${td.status || 'pending'}`}>
                     {(td.status || 'pending').toUpperCase()}
                  </div>
               </div>
             ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default CustomerEnquiries;
