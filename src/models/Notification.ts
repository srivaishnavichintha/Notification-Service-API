import { Schema, model, Document } from 'mongoose';

export enum NotificationType {
  EMAIL = 'email',
  SMS = 'sms',
}

export interface INotificationPayload {
  recipient: string;
  type: NotificationType;
  subject?: string;
  body: string;
}

export interface INotification extends INotificationPayload, Document {
  status: 'pending' | 'sent' | 'failed';
  timestamp: Date;
}

const NotificationSchema = new Schema<INotification>({
  recipient: { type: String, required: true },
  type: { type: String, enum: Object.values(NotificationType), required: true },
  subject: { type: String, required: false },
  body: { type: String, required: true },
  status: { type: String, enum: ['pending', 'sent', 'failed'], default: 'pending' },
  timestamp: { type: Date, default: Date.now }
});

export const NotificationModel = model<INotification>('Notification', NotificationSchema);