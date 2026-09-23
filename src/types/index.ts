export type TechComfort = 'low' | 'medium' | 'high';
export type UiMode = 'simplified_3tap' | 'standard';
export type ThemeMode = 'dark' | 'light' | 'high-contrast';
export type FontScale = 'normal' | 'large' | 'xlarge';

export interface User {
  id: string;
  phone: string;
  email: string;
  fullName: string;
  techComfort: TechComfort;
  preferredUiMode: UiMode;
  accessibilityPreferences: {
    large_font: boolean;
    high_contrast: boolean;
    voice_guidance: boolean;
    screen_reader_friendly: boolean;
  };
}

export interface Account {
  id: string;
  user_id: string;
  account_number: string;
  account_type: 'savings' | 'current' | 'wallet';
  currency: string;
  balance: number;
  available_balance: number;
  daily_transfer_limit: number;
  status: 'active' | 'frozen' | 'dormant';
}

export interface Beneficiary {
  id: string;
  user_id: string;
  name: string;
  nickname?: string;
  identifier_type: 'internal_account' | 'upi_id' | 'ifsc_account' | 'phone';
  identifier_value: string;
  avatar_url?: string;
  is_favorite: boolean;
}

export interface Biller {
  id: string;
  name: string;
  category: 'electricity' | 'mobile_recharge' | 'water' | 'gas' | 'broadband' | 'dth';
  icon: string;
  biller_code: string;
  sample_amount: number;
}

export interface Transaction {
  id: string;
  reference_id: string;
  from_account_id: string | null;
  to_account_id: string | null;
  to_external_identifier: string | null;
  type: string;
  category: string;
  amount: number;
  fee: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed' | 'queued_offline';
  description: string;
  beneficiary_name?: string;
  created_at: string;
}

export interface OfflineQueuedTransfer {
  clientReferenceId: string;
  fromAccountId: string;
  toIdentifier: string;
  transferType: 'transfer_internal' | 'transfer_external' | 'bill_payment';
  amount: number;
  description: string;
  beneficiaryName: string;
  queuedAt: string;
  status: 'pending' | 'synced' | 'failed';
}