export enum EnumNotificationType {
  INVITE = 'invite',
  ACCEPT = 'accept',
}

export interface INotification {
  id: number;
  username: string;
  message: string;
  companyName: string;
  time: string;
  image: string;
  isNew: boolean;
  isRead: boolean;
  type: EnumNotificationType;
}
