import React from 'react';
import { BankingProvider, useBanking } from './context/BankingContext.js';
import { MobileShell } from './components/layout/MobileShell.js';

// Views
import { AuraPinLoginView } from './views/auth/AuraPinLoginView.js';
import { AuraDashboardView } from './views/dashboard/AuraDashboardView.js';
import { SendMoneyView } from './views/transfer/SendMoneyView.js';
import { ReviewPaymentView } from './views/transfer/ReviewPaymentView.js';
import { PaymentSuccessView } from './views/transfer/PaymentSuccessView.js';
import { CheckBalanceView } from './views/balance/CheckBalanceView.js';
import { TransactionsView } from './views/transactions/TransactionsView.js';
import { BillsAndRechargeView } from './views/bills/BillsAndRechargeView.js';
import { HelpSupportView } from './views/support/HelpSupportView.js';

const MainScreenRouter: React.FC = () => {
  const { currentScreen, setScreen } = useBanking();

  // Determine active bottom tab based on current screen
  const getActiveTab = () => {
    switch (currentScreen) {
      case 'dashboard':
      case 'check-balance':
        return 'home';
      case 'send-money':
      case 'review-payment':
      case 'electricity-bill':
      case 'mobile-recharge':
      case 'water-bill':
      case 'dth-recharge':
        return 'pay';
      case 'transactions':
        return 'history';
      case 'help-support':
        return 'admin';
      default:
        return 'home';
    }
  };

  const handleTabChange = (tab: string) => {
    switch (tab) {
      case 'home':
        setScreen('dashboard');
        break;
      case 'pay':
        setScreen('send-money');
        break;
      case 'history':
        setScreen('transactions');
        break;
      case 'admin':
        setScreen('help-support');
        break;
      default:
        setScreen('dashboard');
    }
  };

  const renderCurrentView = () => {
    switch (currentScreen) {
      case 'login':
        return <AuraPinLoginView />;
      case 'dashboard':
        return <AuraDashboardView />;
      case 'send-money':
        return <SendMoneyView />;
      case 'review-payment':
        return <ReviewPaymentView />;
      case 'payment-success':
        return <PaymentSuccessView />;
      case 'check-balance':
        return <CheckBalanceView />;
      case 'transactions':
        return <TransactionsView />;
      case 'electricity-bill':
        return <BillsAndRechargeView type="electricity" />;
      case 'mobile-recharge':
        return <BillsAndRechargeView type="mobile" />;
      case 'water-bill':
        return <BillsAndRechargeView type="water" />;
      case 'dth-recharge':
        return <BillsAndRechargeView type="dth" />;
      case 'help-support':
        return <HelpSupportView />;
      default:
        return <AuraDashboardView />;
    }
  };

  return (
    <MobileShell activeTab={getActiveTab()} onTabChange={handleTabChange}>
      {renderCurrentView()}
    </MobileShell>
  );
};

export const App: React.FC = () => {
  return (
    <BankingProvider>
      <MainScreenRouter />
    </BankingProvider>
  );
};

export default App;
