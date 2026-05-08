import { useState } from 'react';
import PriorityInbox from '../components/PriorityInbox';
function PriorityPage() {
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
  ]);

  const markAsRead = (id) => {

    const updated = notifications.map((item) => {

      if (item.ID === id) {
        return { ...item, read: true };
      }

      return item;
    });

    setNotifications(updated);
  };

  return (
    <div className="container">

      <h2>Priority Inbox</h2>

      <PriorityInbox
        notifications={notifications}
        markAsRead={markAsRead}
      />

    </div>
  );
}

export default PriorityPage;