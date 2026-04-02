import "./Enquiries.css";
import { useEffect, useState } from "react";
import {
  collection, query, orderBy,
  onSnapshot, doc, updateDoc, serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase";
import toast, { Toaster } from "react-hot-toast";

function Enquiries() {
  const [enquiries,  setEnquiries]  = useState([]);
  const [bookings,   setBookings]   = useState([]);
  const [testDrives, setTestDrives] = useState([]);
  const [replyText,  setReplyText]  = useState({});
  const [replying,   setReplying]   = useState(null);

  /* ── REAL-TIME: ENQUIRIES ── */
  useEffect(() => {
    const q = query(collection(db, "enquiries"), orderBy("createdAt", "desc"));
    return onSnapshot(q, snap =>
      setEnquiries(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );
  }, []);

  /* ── REAL-TIME: BOOKINGS ── */
  useEffect(() => {
    const q = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
    return onSnapshot(q, snap =>
      setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );
  }, []);

  /* ── REAL-TIME: TEST DRIVES ── */
  useEffect(() => {
    const q = query(collection(db, "testDrives"), orderBy("createdAt", "desc"));
    return onSnapshot(q, snap =>
      setTestDrives(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );
  }, []);


  /* ── SEND REPLY ── */
  const sendReply = async (id) => {
    const text = replyText[id]?.trim();
    if (!text) { toast.error("Reply cannot be empty."); return; }
    const tid = toast.loading("Sending reply...");
    try {
      await updateDoc(doc(db, "enquiries", id), {
        reply: text, repliedAt: serverTimestamp(), status: "replied"
      });
      toast.success("Reply sent!", { id: tid });
      setReplyText(p => ({ ...p, [id]: "" }));
      setReplying(null);
    } catch (e) {
      toast.error("Failed to send.", { id: tid });
    }
  };

  /* ── UPDATE BOOKING STATUS ── */
  const updateStatus = async (id, status) => {
    const tid = toast.loading("Updating...");
    try {
      await updateDoc(doc(db, "bookings", id), { status });
      toast.success("Updated!", { id: tid });
    } catch (e) {
      toast.error("Failed.", { id: tid });
    }
  };

  /* ── UPDATE TEST DRIVE STATUS ── */
  const updateTestDriveStatus = async (id, status) => {
    const tid = toast.loading("Updating test drive...");
    try {
      await updateDoc(doc(db, "testDrives", id), { status });
      toast.success("Test Drive Updated!", { id: tid });
    } catch (e) {
      toast.error("Failed to update.", { id: tid });
    }
  };

  const fmtDate = (ts) =>
    ts?.toDate().toLocaleDateString("en-IN", {
      day: "numeric", month: "short", year: "numeric"
    }) ?? "—";

  return (
    <div className="adm-page">
      <Toaster position="top-center" />

      {/* ══════════ ENQUIRIES SECTION ══════════ */}
      <div className="adm-section-header">
        <div className="adm-section-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <div>
          <h2>Customer Enquiries</h2>
          <p>Respond to enquiries submitted by customers. Updates are live.</p>
        </div>
        <span className="adm-count">{enquiries.length}</span>
      </div>

      {enquiries.length === 0 ? (
        <div className="adm-empty">No enquiries yet.</div>
      ) : (
        <div className="adm-cards">
          {enquiries.map(enq => (
            <div key={enq.id} className={`adm-card ${enq.status === "replied" ? "adm-card--replied" : ""}`}>

              {/* Card Top */}
              <div className="adm-card-top">
                <div className="adm-avatar">
                  {(enq.name || "C")[0].toUpperCase()}
                </div>
                <div className="adm-customer-info">
                  <span className="adm-name">{enq.name || "Customer"}</span>
                  <span className="adm-email">{enq.email}</span>
                </div>
                <div className="adm-card-right">
                  <span className={`adm-badge adm-badge--${enq.status || "pending"}`}>
                    {enq.status || "Pending"}
                  </span>
                  <span className="adm-card-date">{fmtDate(enq.createdAt)}</span>
                </div>
              </div>

              {/* Car tag */}
              <div className="adm-car-tag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="13" height="13">
                  <path d="M5 17H3V12L6 4h12l3 8v5h-2M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0z"/>
                </svg>
                {enq.carName || "General Enquiry"}
              </div>

              {/* Message */}
              <div className="adm-msg-box">
                <div className="adm-msg-label">Customer Message</div>
                <p>{enq.message}</p>
              </div>

              {/* Existing Reply */}
              {enq.reply && (
                <div className="adm-reply-box">
                  <div className="adm-msg-label">Your Reply</div>
                  <p>{enq.reply}</p>
                </div>
              )}

              {/* Reply UI */}
              {replying === enq.id ? (
                <div className="adm-reply-form">
                  <textarea
                    rows="3"
                    placeholder="Type your reply to the customer..."
                    value={replyText[enq.id] || ""}
                    onChange={e =>
                      setReplyText(p => ({ ...p, [enq.id]: e.target.value }))
                    }
                  />
                  <div className="adm-reply-actions">
                    <button className="adm-btn-send" onClick={() => sendReply(enq.id)}>
                      Send Reply
                    </button>
                    <button className="adm-btn-cancel" onClick={() => setReplying(null)}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button className="adm-btn-reply" onClick={() => setReplying(enq.id)}>
                  {enq.reply ? "Update Reply" : "Reply to Customer"}
                </button>
              )}

            </div>
          ))}
        </div>
      )}

      {/* ══════════ BOOKINGS SECTION ══════════ */}
      <div className="adm-section-header" style={{ marginTop: "60px" }}>
        <div className="adm-section-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        </div>
        <div>
          <h2>Car Bookings</h2>
          <p>Manage and update booking statuses in real time.</p>
        </div>
        <span className="adm-count">{bookings.length}</span>
      </div>

      {bookings.length === 0 ? (
        <div className="adm-empty">No bookings yet.</div>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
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
                  <td data-label="Customer">{b.name}</td>
                  <td data-label="Email" className="adm-td-muted">{b.email}</td>
                  <td data-label="Vehicle"><strong>{b.carName}</strong></td>
                  <td data-label="Brand" className="adm-td-muted">{b.brand}</td>
                  <td data-label="Price">₹ {Number(b.price || 0).toLocaleString("en-IN")}</td>
                  <td data-label="Date" className="adm-td-muted">{fmtDate(b.createdAt)}</td>
                  <td data-label="Status">
                    <select
                      className={`adm-status-select adm-status--${b.status || "pending"}`}
                      value={b.status || "pending"}
                      onChange={e => updateStatus(b.id, e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ══════════ TEST DRIVES SECTION ══════════ */}
      <div className="adm-section-header" style={{ marginTop: "60px" }}>
        <div className="adm-section-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
        </div>
        <div>
          <h2>Test Drives</h2>
          <p>Manage customer test drive requests.</p>
        </div>
        <span className="adm-count">{testDrives.length}</span>
      </div>

      {testDrives.length === 0 ? (
        <div className="adm-empty">No test drives requested yet.</div>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {testDrives.map(td => (
                <tr key={td.id}>
                  <td data-label="Customer">
                    <div><strong>{td.name || td.email}</strong></div>
                    <div className="adm-td-muted">{td.email}</div>
                  </td>
                  <td data-label="Vehicle">
                    <div><strong>{td.carName}</strong></div>
                    <div className="adm-td-muted">{td.brand}</div>
                  </td>
                  <td data-label="Date">{td.date || "—"}</td>
                  <td data-label="Time">{td.time || "—"}</td>
                  <td data-label="Status">
                     <select
                       className={`adm-status-select adm-status--${td.status || "pending"}`}
                       value={td.status || "pending"}
                       onChange={e => updateTestDriveStatus(td.id, e.target.value)}
                     >
                       <option value="pending">Pending</option>
                       <option value="confirmed">Confirmed</option>
                       <option value="cancelled">Cancelled</option>
                     </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

export default Enquiries;
