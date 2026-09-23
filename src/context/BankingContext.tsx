import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, LanguageCode, Translations } from '../utils/translations.js';

export type ScreenType =
  | 'login'
  | 'dashboard'
  | 'check-balance'
  | 'send-money'
  | 'review-payment'
  | 'payment-success'
  | 'transactions'
  | 'electricity-bill'
  | 'mobile-recharge'
  | 'water-bill'
  | 'dth-recharge'
  | 'help-support';

export interface BankingTransaction {
  id: string;
  title: string;
  category: 'transfer' | 'shopping' | 'food' | 'salary' | 'utilities' | 'recharge';
  type: 'sent' | 'received';
  amount: number;
  date: string;
  status: 'Completed';
  referenceId: string;
  purpose?: string;
  recipient?: string;
}

export interface TransferDraft {
  recipient: string;
  amount: string;
  purpose: string;
}

export interface PaymentReceipt {
  type: 'transfer' | 'electricity' | 'mobile' | 'water' | 'dth';
  recipient: string;
  amount: number;
  purpose: string;
  refId: string;
  date: string;
  fee: number;
}

interface BankingContextType {
  balance: number;
  accountNumber: string;
  accountHolder: string;
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: Translations;
  transactions: BankingTransaction[];
  transferDraft: TransferDraft;
  updateTransferDraft: (updates: Partial<TransferDraft>) => void;
  resetTransferDraft: () => void;
  executeTransfer: () => boolean;
  executeBillPayment: (
    type: 'electricity' | 'mobile' | 'water' | 'dth',
    billerName: string,
    consumerNumber: string,
    amount: number
  ) => boolean;
  lastPayment: PaymentReceipt | null;
  isCardFrozen: boolean;
  toggleCardFreeze: () => void;
  login: () => void;
  logout: () => void;
}

const initialTransactions: BankingTransaction[] = [
  {
    id: 'tx-1',
    title: 'Monthly Salary Credit',
    category: 'salary',
    type: 'received',
    amount: 85000.00,
    date: '21 Sep 2026, 09:30 AM',
    status: 'Completed',
    referenceId: 'UTR982347102941',
    purpose: 'Salary NEFT Confirmed',
    recipient: 'Rahul Sharma'
  },
  {
    id: 'tx-2',
    title: 'Amazon Online Shopping',
    category: 'shopping',
    type: 'sent',
    amount: 3499.00,
    date: '20 Sep 2026, 04:15 PM',
    status: 'Completed',
    referenceId: 'UTR847291038291',
    purpose: 'Verified Purchase',
    recipient: 'Amazon Payments India'
  },
  {
    id: 'tx-3',
    title: 'BESCOM Electricity Bill',
    category: 'utilities',
    type: 'sent',
    amount: 1820.00,
    date: '19 Sep 2026, 11:20 AM',
    status: 'Completed',
    referenceId: 'UTR739102849102',
    purpose: 'BBPS Cleared',
    recipient: 'BESCOM Karnataka'
  },
  {
    id: 'tx-4',
    title: 'Swiggy Gourmet Delivery',
    category: 'food',
    type: 'sent',
    amount: 450.00,
    date: '18 Sep 2026, 08:45 PM',
    status: 'Completed',
    referenceId: 'UTR628192048192',
    purpose: 'Instant Settlement',
    recipient: 'Swiggy Food'
  }
];

const BankingContext = createContext<BankingContextType | undefined>(undefined);

export const BankingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [balance, setBalance] = useState<number>(() => {
    const saved = localStorage.getItem('aura_balance');
    return saved ? parseFloat(saved) : 124580.00;
  });

  const [currentScreen, setCurrentScreen] = useState<ScreenType>('login');
  
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    return (localStorage.getItem('aura_lang') as LanguageCode) || 'en';
  });

  const [transactions, setTransactions] = useState<BankingTransaction[]>(() => {
    const saved = localStorage.getItem('aura_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [transferDraft, setTransferDraft] = useState<TransferDraft>({
    recipient: '',
    amount: '',
    purpose: ''
  });

  const [lastPayment, setLastPayment] = useState<PaymentReceipt | null>(() => {
    const saved = localStorage.getItem('aura_last_receipt');
    return saved ? JSON.parse(saved) : null;
  });

  const [isCardFrozen, setIsCardFrozen] = useState<boolean>(() => {
    return localStorage.getItem('aura_card_freeze') === 'true';
  });

  // Save critical local state
  useEffect(() => {
    localStorage.setItem('aura_balance', balance.toString());
  }, [balance]);

  useEffect(() => {
    localStorage.setItem('aura_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('aura_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('aura_card_freeze', isCardFrozen.toString());
  }, [isCardFrozen]);

  useEffect(() => {
    if (lastPayment) {
      localStorage.setItem('aura_last_receipt', JSON.stringify(lastPayment));
    }
  }, [lastPayment]);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
  };

  const updateTransferDraft = (updates: Partial<TransferDraft>) => {
    setTransferDraft(prev => ({ ...prev, ...updates }));
  };

  const resetTransferDraft = () => {
    setTransferDraft({ recipient: '', amount: '', purpose: '' });
  };

  const executeTransfer = (): boolean => {
    const numAmount = parseFloat(transferDraft.amount);
    if (isNaN(numAmount) || numAmount <= 0) return false;
    if (numAmount > balance) return false;
    if (!transferDraft.recipient.trim()) return false;

    const newBalance = balance - numAmount;
    setBalance(newBalance);

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }) + ', ' + now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const ref = 'UTR' + Math.floor(100000000000 + Math.random() * 900000000000);

    const newTx: BankingTransaction = {
      id: 'tx-' + Date.now(),
      title: 'Transfer to ' + transferDraft.recipient,
      category: 'transfer',
      type: 'sent',
      amount: numAmount,
      date: formattedDate,
      status: 'Completed',
      referenceId: ref,
      purpose: transferDraft.purpose || 'Instant Money Transfer',
      recipient: transferDraft.recipient
    };

    setTransactions(prev => [newTx, ...prev]);

    const receipt: PaymentReceipt = {
      type: 'transfer',
      recipient: transferDraft.recipient,
      amount: numAmount,
      purpose: transferDraft.purpose || 'Instant Money Transfer',
      refId: ref,
      date: formattedDate,
      fee: 0
    };

    setLastPayment(receipt);
    setCurrentScreen('payment-success');
    return true;
  };

  const executeBillPayment = (
    type: 'electricity' | 'mobile' | 'water' | 'dth',
    billerName: string,
    consumerNumber: string,
    amount: number
  ): boolean => {
    if (amount <= 0 || amount > balance) return false;

    const newBalance = balance - amount;
    setBalance(newBalance);

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }) + ', ' + now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const ref = 'BBPS' + Math.floor(100000000000 + Math.random() * 900000000000);

    const newTx: BankingTransaction = {
      id: 'tx-' + Date.now(),
      title: billerName + ' Payment',
      category: type === 'mobile' ? 'recharge' : 'utilities',
      type: 'sent',
      amount: amount,
      date: formattedDate,
      status: 'Completed',
      referenceId: ref,
      purpose: 'Bill Ref #' + consumerNumber,
      recipient: billerName
    };

    setTransactions(prev => [newTx, ...prev]);

    const receipt: PaymentReceipt = {
      type,
      recipient: billerName + ' (' + consumerNumber + ')',
      amount,
      purpose: 'Utility & Recharge Settlement',
      refId: ref,
      date: formattedDate,
      fee: 0
    };

    setLastPayment(receipt);
    setCurrentScreen('payment-success');
    return true;
  };

  const toggleCardFreeze = () => {
    setIsCardFrozen(prev => !prev);
  };

  const login = () => {
    setCurrentScreen('dashboard');
  };

  const logout = () => {
    setCurrentScreen('login');
  };

  const t = translations[language] || translations.en;

  return (
    <BankingContext.Provider
      value={{
        balance,
        accountNumber: '•••• •••• 4829',
        accountHolder: 'Rahul Sharma',
        currentScreen,
        setScreen: setCurrentScreen,
        language,
        setLanguage,
        t,
        transactions,
        transferDraft,
        updateTransferDraft,
        resetTransferDraft,
        executeTransfer,
        executeBillPayment,
        lastPayment,
        isCardFrozen,
        toggleCardFreeze,
        login,
        logout
      }}
    >
      {children}
    </BankingContext.Provider>
  );
};

export const useBanking = () => {
  const context = useContext(BankingContext);
  if (!context) {
    throw new Error('useBanking must be used within a BankingProvider');
  }
  return context;
};
