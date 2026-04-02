import "./CustomerPanel.css";

function CustomerAccount() {
  return (
    <div
      className="customer-page"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1511919884226-fd3cad34687c)"
      }}
    >
      <div className="customer-overlay">
        <h1>My Account</h1>
        <p className="customer-sub">
          Your personal details at Aurora Motors
        </p>

        <table className="customer-table">
          <tbody>
            <tr><th>Name</th><td>Rahul Sharma</td></tr>
            <tr><th>Email</th><td>rahul@gmail.com</td></tr>
            <tr><th>Phone</th><td>9876543210</td></tr>
            <tr><th>Preferred Brand</th><td>Mercedes-Benz</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CustomerAccount;
