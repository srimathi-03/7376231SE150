function NotificationCard({ item, markAsRead }) {

  return (

    <div
      className={item.read ? 'card read' : 'card'}
      onClick={() => markAsRead(item.ID)}
    >

      <h3>{item.Type}</h3>

      <p>{item.Message}</p>

      <small>{item.Timestamp}</small>

      {!item.read && (
        <span className="new">
          New
        </span>
      )}

    </div>
  );
}

export default NotificationCard;