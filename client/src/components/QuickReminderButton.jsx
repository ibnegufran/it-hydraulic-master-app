import { useNavigate } from "react-router-dom";
import { MdNotificationsActive } from "react-icons/md";

export default function QuickReminderButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/daily-reminder")}
      className="fixed bottom-6 right-6 bg-yellow-400 text-black 
                 p-4 rounded-full shadow-lg 
                 hover:scale-105 transition-transform"
    >
      <MdNotificationsActive size={26} />
    </button>
  );
}