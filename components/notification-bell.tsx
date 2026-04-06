'use client';

import { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import { listenNotifications } from '@/lib/firestore-service';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { markNotificationAsRead } from '@/lib/firestore-service';


export default function NotificationBell() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = listenNotifications(user.uid, setNotifications);
    return () => unsubscribe();
  }, [user]);

  const unread = notifications.filter(n => !n.isRead).length;

  const router = useRouter();
  
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative text-white"
      >
        <Bell className="w-6 h-6" />

        {unread > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-xs px-1 rounded-full">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-80 bg-slate-800 border border-slate-700 rounded-lg shadow-lg z-50">
          <div className="p-3 border-b border-slate-700 text-white font-semibold">
            Notifikasi
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 && (
              <div className="p-4 text-slate-400 text-sm">
                Belum ada notifikasi
              </div>
            )}

            {notifications.map((notif) => (
            <div
                key={notif.id}
                onClick={async () => {
                await markNotificationAsRead(notif.id);
                setOpen(false);
                router.push(`/laporan/${notif.reportId}`);
                }}
                className={`p-3 border-b cursor-pointer hover:bg-slate-100 ${
                !notif.isRead ? 'bg-blue-900/40' : ''
                }`}
            >
                <p className="font-semibold">{notif.title}</p>
                <p className="text-sm">{notif.message}</p>
            </div>
            ))}

          </div>
        </div>
      )}
    </div>
  );
}
