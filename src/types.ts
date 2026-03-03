export interface Tournament {
  id: string;
  title: string;
  type: 'SOLO' | 'DUO' | 'SQUAD';
  map: 'BERMUDA' | 'PURGATORY' | 'KALAHARI' | 'ALPINE';
  entryFee: number;
  prizePool: number;
  perKill: number;
  startTime: string;
  slots: number;
  filledSlots: number;
  status: 'UPCOMING' | 'ONGOING' | 'COMPLETED';
  image: string;
}

export interface User {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  balance: number;
  matchesPlayed: number;
  totalKills: number;
  totalEarnings: number;
  avatar: string;
  gameId?: string;
  referrer?: string;
  twoFactorEnabled: boolean;
}

export interface Transaction {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAW' | 'ENTRY_FEE' | 'WINNING';
  amount: number;
  date: string;
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
}
