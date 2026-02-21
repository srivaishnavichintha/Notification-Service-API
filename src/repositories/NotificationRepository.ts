import { NotificationModel, INotification } from '../models/Notification';

export class NotificationRepository {
  async create(data: Partial<INotification>): Promise<INotification> {
    return await NotificationModel.create(data);
  }

  async findPaginated(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [notifications, totalItems] = await Promise.all([
      NotificationModel.find().sort({ timestamp: -1 }).skip(skip).limit(limit),
      NotificationModel.countDocuments()
    ]);
    return { notifications, totalItems, totalPages: Math.ceil(totalItems / limit), page, limit };
  }
}