function Navbar({ setPage }) {
  return (
    <div className="navbar">
      <h2>Notification System</h2>

      <div>
        <button onClick={() => setPage('home')}>
          All Notifications
        </button>

        <button onClick={() => setPage('priority')}>
          Priority Inbox
        </button>
      </div>
    </div>
  );
}
export default Navbar;