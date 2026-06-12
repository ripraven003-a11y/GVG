import React, { useEffect, useState } from 'react';
import { api } from '../mocks/api';
import type { Notice } from '../types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useAuth } from '../contexts/AuthContext';
import { Bell, Plus, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';

export default function NoticesBoard() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    api.notices.getAll().then(data => {
      // Filter notices based on user role
      const filtered = data.filter(n => n.targetRole === 'all' || n.targetRole === user?.role);
      setNotices(filtered);
      setLoading(false);
    });
  }, [user]);

  const canManage = user?.role === 'superadmin' || user?.role === 'principal' || user?.role === 'hod';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notice Board</h1>
          <p className="text-muted-foreground">Official announcements and circulars.</p>
        </div>
        {canManage && (
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Notice
          </Button>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-8">Loading notices...</div>
      ) : notices.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 border-dashed">
          <Bell className="w-12 h-12 text-muted-foreground/50 mb-4" />
          <p className="text-muted-foreground">No notices at the moment.</p>
        </Card>
      ) : (
        <div className="grid gap-4">
          {notices.map((notice) => (
            <Card key={notice.id}>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <CardTitle className="text-lg">{notice.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <CalendarIcon className="w-3 h-3" />
                      {format(new Date(notice.date), 'MMMM d, yyyy')} • By {notice.author}
                    </CardDescription>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary capitalize">
                    {notice.targetRole}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{notice.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
