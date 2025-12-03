export interface INotificationService {
  notifyUserCreated(email: string, name: String) : Promise<void>
}

export const NOTIFICATION_SERVICE = 'NOTIFICATION_SERVICE';