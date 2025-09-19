import { Typography } from '@mui/material';

export default function NotificationsPage() {
    return (
        <div>
            <Typography variant="h5" gutterBottom>Уведомления</Typography>
            <div className="space-y-4 mt-4">
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    Push-уведомления
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    Уведомления по электронной почте
                </div>
            </div>
        </div>
    );
}
