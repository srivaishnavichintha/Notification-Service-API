import { NotificationRepository } from '../repositories/NotificationRepository';
import { INotificationPayload, INotification } from '../models/Notification';

export class NotificationService {
  constructor(private repo = new NotificationRepository()) {}

  async createAndSendNotification(payload: INotificationPayload): Promise<INotification> {
    // Logic: Simulate external API call
    console.log(`[SIMULATION] Sending ${payload.type} to ${payload.recipient}`);

    return await this.repo.create({
      ...payload,
      status: 'sent',
      timestamp: new Date()
    });
  }

  async getNotifications(page: number, limit: number) {
    return await this.repo.findPaginated(page, limit);
  }
}