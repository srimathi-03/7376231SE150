import { useState } from 'react';
import NotificationCard from '../components/NotificationCard';

function Home() {

  const [notifications, setNotifications] = useState([
    {
      ID: 1,
      Type: 'Placement',
      Message: 'TCS placement drive starts tomorrow',
      Timestamp: '2026-05-08 10:00 AM',
      read: false,
    },

    {
      ID: 2,
      Type: 'Result',
      Message: 'Semester results published',
      Timestamp: '2026-05-08 09:00 AM',
      read: false,
    },

    {
      ID: 3,
      Type: 'Event',
      Message: 'Hackathon registration open',
      Timestamp: '2026-05-07 06:00 PM',
      read: false,
    },

    {
      ID: 4,
      Type: 'Placement',
      Message: 'Important update about placement rules',
      Timestamp: '2026-05-09 10:00 AM',
      read: false,
    }
  ]);

  const [filter, setFilter] = useState('All');

  const markAsRead = (id) => {

    const updated = notifications.map((item) => {

      if (item.ID === id) {
        return { ...item, read: true };
      }

      return item;
    });

    setNotifications(updated);
  };

  const filteredData =
    filter === 'All'
      ? notifications
      : notifications.filter((item) => item.Type === filter);

  return (

    <div className="container">

      <h2>All Notifications</h2>

      <select onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Placement</option>
        <option>Result</option>
        <option>Event</option>
      </select>

      {[...filteredData].reverse().map((item) => (
        <NotificationCard
          key={item.ID}
          item={item}
          markAsRead={markAsRead}
        />
      ))}

    </div>
  );
}

export default Home;