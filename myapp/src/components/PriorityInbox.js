import NotificationCard from './NotificationCard';

function PriorityInbox({ notifications, markAsRead }) {
  const weights = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  const sortedData = [...notifications].sort((a, b) => {
    const scoreA =
      weights[a.Type] * 1000000000 +
      new Date(a.Timestamp).getTime();

    const scoreB =
      weights[b.Type] * 1000000000 +
      new Date(b.Timestamp).getTime();

    return scoreB - scoreA;
  });
  const topNotifications = sortedData.slice(0, 10);

  return (
    <div>
      {topNotifications.map((item) => (
        <NotificationCard
          key={item.ID}
          item={item}
          markAsRead={markAsRead}
        />
      ))}
    </div>
  );
}

export default PriorityInbox;