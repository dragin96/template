// Базовые типы для Chrome расширения

export interface ChromeMessage {
  type: string;
  data?: any;
}

export interface MessageResponse {
  success: boolean;
  message?: string;
  data?: any;
}
