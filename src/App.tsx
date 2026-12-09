import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { ScreenExplorerBar } from './components/ScreenExplorerBar';
import {
  DENOMINATIONS,
  getPathFromScreen,
  getScreenFromPath,
  INITIAL_ACTIVE_CARDS,
  INITIAL_USED_CARDS,
} from './data/giftCards';
import { INITIAL_METRICS, type GiftCardMetrics } from './data/metrics';
import type { HowToGuide } from './data/doubleDecember';
import { getProductBySlug, type CNProduct } from './data/products';
import { AdvertiseScreen } from './screens/AdvertiseScreen';
import { ConnectNigeriaLandingScreen } from './screens/ConnectNigeriaLandingScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { DealsDirectoryScreen } from './screens/DealsDirectoryScreen';
import { DoubleDecemberScreen } from './screens/DoubleDecemberScreen';
import { GiftTransferScreens } from './screens/GiftTransferScreens';
import { HowToListGuideScreen } from './screens/HowToListGuideScreen';
import { ManageCardsScreens } from './screens/ManageCardsScreens';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { PurchaseFlowScreens } from './screens/PurchaseFlowScreens';
import { ServiceCheckoutScreens } from './screens/ServiceCheckoutScreens';
import type {
  CheckoutOrder,
  Denomination,
  GiftCardItem,
  PurchaseRecipientType,
  ScreenId,
  TransferDetails,
} from './types/giftCard';

export function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>(() =>
    typeof window !== 'undefined'
      ? getScreenFromPath(window.location.pathname)
      : '23-cn-landing'
  );

  const navigate = (screen: ScreenId) => {
    setCurrentScreen(screen);
    if (typeof window !== 'undefined') {
      const nextPath = getPathFromScreen(screen);
      if (window.location.pathname !== nextPath) {
        window.history.pushState({ screen }, '', nextPath);
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentScreen(getScreenFromPath(window.location.pathname));
      const params = new URLSearchParams(window.location.search);
      const slug = params.get('slug');
      if (slug) {
        setSelectedProduct(getProductBySlug(slug));
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  const [selectedProduct, setSelectedProduct] = useState<CNProduct>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return getProductBySlug(params.get('slug'));
    }
    return getProductBySlug();
  });
  const [checkoutOrder, setCheckoutOrder] = useState<CheckoutOrder | undefined>(undefined);
  const [guideCategory, setGuideCategory] = useState<HowToGuide['id']>('deals');
  const [selectedDenom, setSelectedDenom] = useState<Denomination>(DENOMINATIONS[3]); // ₦25,000
  const [activeCards, setActiveCards] = useState<GiftCardItem[]>(INITIAL_ACTIVE_CARDS);
  const [usedCards, setUsedCards] = useState<GiftCardItem[]>(INITIAL_USED_CARDS);
  const [selectedCard, setSelectedCard] = useState<GiftCardItem>(INITIAL_ACTIVE_CARDS[1]);
  const [lastPurchasedCard, setLastPurchasedCard] = useState<GiftCardItem>(
    INITIAL_ACTIVE_CARDS[1]
  );
  const [lastTransferSummary, setLastTransferSummary] = useState<{
    card: GiftCardItem;
    transfer: TransferDetails;
  } | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [, setMetrics] = useState<GiftCardMetrics>(INITIAL_METRICS);

  const handleCopyCode = (code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 2500);
  };

  const handleCompletePurchase = (details: {
    name: string;
    last4: string;
    email: string;
    purchasedFor: PurchaseRecipientType;
    recipientEmail?: string;
    giftNote?: string;
  }) => {
    const randomPart = () =>
      Math.random().toString(36).substring(2, 6).toUpperCase();
    const generatedCode =
      selectedDenom.amount === 25000 &&
      !activeCards.some((c) => c.code === 'CN-8R3D-6T5W')
        ? 'CN-8R3D-6T5W'
        : `CN-${randomPart()}-${randomPart()}`;
    const origin =
      typeof window !== 'undefined'
        ? window.location.origin
        : 'https://giftcard-three-ivory.vercel.app';
    const newCard: GiftCardItem = {
      id: generatedCode,
      code: generatedCode,
      initialValue: selectedDenom.amount,
      currentBalance: selectedDenom.amount,
      purchasedDate: '08 Dec 2026',
      status: 'unredeemed',
      theme: selectedDenom.theme,
      artStyle: selectedDenom.artStyle,
      colorVariant: selectedDenom.colorVariant,
      purchasedFor: details.purchasedFor,
      recipientEmail: details.recipientEmail,
      giftNote: details.giftNote,
      shareableLink:
        details.purchasedFor === 'other'
          ? `${origin}/gift-cards/share?code=${generatedCode}`
          : undefined,
      history: [],
    };
    setActiveCards((prev) => [newCard, ...prev]);
    setLastPurchasedCard(newCard);
    setSelectedCard(newCard);
    setMetrics((m) => ({
      ...m,
      cardsPurchased: m.cardsPurchased + 1,
      purchaseRevenue: m.purchaseRevenue + newCard.initialValue,
    }));
    navigate('04-purchase-success');
  };

  const handleShareCard = (card: GiftCardItem) => {
    setSelectedCard(card);
    navigate('08-share');
  };

  const handleSelectCard = (card: GiftCardItem, targetScreen: ScreenId) => {
    setSelectedCard(card);
    navigate(targetScreen);
  };

  const handleSelectProduct = (product: CNProduct) => {
    setSelectedProduct(product);
    setCurrentScreen('24-product-detail');
    if (typeof window !== 'undefined') {
      const nextUrl = `/product?slug=${encodeURIComponent(product.slug)}`;
      window.history.pushState({ screen: '24-product-detail', slug: product.slug }, '', nextUrl);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleOpenGuide = (category: HowToGuide['id']) => {
    setGuideCategory(category);
    setCurrentScreen('28-how-to-list');
    if (typeof window !== 'undefined') {
      window.history.pushState(
        { screen: '28-how-to-list', category },
        '',
        `/guides/how-to-list?category=${category}`
      );
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleStartProductCheckout = (order: CheckoutOrder) => {
    setCheckoutOrder(order);
    navigate('12-checkout-enter');
  };

  const handleBuyGiftCardForProduct = (denom: Denomination) => {
    setSelectedDenom(denom);
    navigate('02-buy');
  };

  const handleConfirmServicePayment = (code: string, deductionAmount: number) => {
    const target = activeCards.find((c) => c.code.toUpperCase() === code.toUpperCase());
    if (!target) return;

    const newBalance = Math.max(0, target.currentBalance - deductionAmount);
    const newEntry = {
      date: '08 Dec 2026',
      service: checkoutOrder?.title || 'Quote Request service',
      deduction: deductionAmount,
      balanceAfter: newBalance,
    };

    if (newBalance === 0) {
      const movedCard: GiftCardItem = {
        ...target,
        currentBalance: 0,
        status: 'used',
        lastUsedDate: '02 Dec 2026',
        history: [newEntry, ...target.history],
      };
      setActiveCards((prev) => prev.filter((c) => c.id !== target.id));
      setUsedCards((prev) => [movedCard, ...prev]);
      setSelectedCard(movedCard);
    } else {
      const updatedCard: GiftCardItem = {
        ...target,
        currentBalance: newBalance,
        status: 'linked',
        firstRedeemedDate: target.firstRedeemedDate || '02 Dec 2026',
        history: [newEntry, ...target.history],
      };
      setActiveCards((prev) =>
        prev.map((c) => (c.id === target.id ? updatedCard : c))
      );
      setSelectedCard(updatedCard);
    }

    setMetrics((m) => ({
      ...m,
      totalValueRedeemed: m.totalValueRedeemed + deductionAmount,
    }));
  };

  const handleRecordFailedRedemption = () => {
    setMetrics((m) => ({
      ...m,
      failedRedemptionAttempts: m.failedRedemptionAttempts + 1,
    }));
  };

  const handleViewHistoryForCard = (code: string) => {
    const active = activeCards.find((c) => c.code.toUpperCase() === code.toUpperCase());
    if (active) {
      setSelectedCard(active);
      navigate(active.status === 'linked' ? '09-linked-recipient' : '07-active-details');
      return;
    }
    const used = usedCards.find((c) => c.code.toUpperCase() === code.toUpperCase());
    if (used) {
      setSelectedCard(used);
      navigate('11-used-details');
      return;
    }
    navigate('09-linked-recipient');
  };

  const handleCompleteTransfer = (
    cardCode: string,
    input: {
      recipientEmail: string;
      recipientName?: string;
      message?: string;
      amount: number;
    }
  ) => {
    const target = activeCards.find((c) => c.code.toUpperCase() === cardCode.toUpperCase());
    if (!target || target.currentBalance <= 0) return;

    const transferredAmount = Math.min(input.amount, target.currentBalance);
    const remainingSenderBalance = Math.max(0, target.currentBalance - transferredAmount);
    const isPartialSplit = remainingSenderBalance > 0;
    const transferredDate = '02 Dec 2026';

    const randomPart = () =>
      Math.random().toString(36).substring(2, 6).toUpperCase();
    const generatedCode = isPartialSplit
      ? `CN-${randomPart()}-${randomPart()}`
      : undefined;

    const transfer: TransferDetails = {
      recipientEmail: input.recipientEmail,
      recipientName: input.recipientName,
      message: input.message,
      transferredAmount,
      remainingSenderBalance,
      generatedCode,
      isPartialSplit,
      reference: `TRF-021226-${Math.floor(1000 + Math.random() * 9000)}`,
      transferredDate,
    };

    const newEntry = {
      date: transferredDate,
      service: isPartialSplit
        ? `Shared gift value with ${transfer.recipientEmail} (${generatedCode})`
        : `Ownership transferred to ${transfer.recipientEmail}`,
      deduction: transferredAmount,
      balanceAfter: remainingSenderBalance,
    };

    if (isPartialSplit) {
      const updatedCard: GiftCardItem = {
        ...target,
        currentBalance: remainingSenderBalance,
        history: [newEntry, ...target.history],
      };
      setActiveCards((prev) =>
        prev.map((c) => (c.id === target.id ? updatedCard : c))
      );
      setSelectedCard(updatedCard);
      setLastTransferSummary({ card: updatedCard, transfer });
      setMetrics((m) => ({
        ...m,
        partialSharesCompleted: m.partialSharesCompleted + 1,
      }));
    } else {
      const movedCard: GiftCardItem = {
        ...target,
        currentBalance: 0,
        status: 'used',
        lastUsedDate: transferredDate,
        history: [newEntry, ...target.history],
        transferDetails: transfer,
      };
      setActiveCards((prev) => prev.filter((c) => c.id !== target.id));
      setUsedCards((prev) => [movedCard, ...prev]);
      setSelectedCard(movedCard);
      setLastTransferSummary({ card: movedCard, transfer });
    }

    navigate('21-gift-success');
  };

  const isDashboard = currentScreen === '00-dashboard';
  const isCNLanding = currentScreen === '23-cn-landing';
  const isProductDetail = currentScreen === '24-product-detail';
  const isDoubleDecember = currentScreen === '25-double-december';
  const isDealsDirectory = currentScreen === '26-deals-directory';
  const isAdvertise = currentScreen === '27-advertise';
  const isHowToList = currentScreen === '28-how-to-list';

  const isPurchaseScreen =
    currentScreen === '01-available' ||
    currentScreen === '02-buy' ||
    currentScreen === '03-purchase-checkout' ||
    currentScreen === '04-purchase-success' ||
    currentScreen === '05-payment-failed';

  const isManageScreen =
    currentScreen === '06-active' ||
    currentScreen === '07-active-details' ||
    currentScreen === '08-share' ||
    currentScreen === '09-linked-recipient' ||
    currentScreen === '10-inactive-used' ||
    currentScreen === '11-used-details' ||
    currentScreen === '18-empty-active';

  const isGiftTransferScreen =
    currentScreen === '19-gift-select' ||
    currentScreen === '20-gift-transfer' ||
    currentScreen === '21-gift-success' ||
    currentScreen === '22-gift-failed';

  return (
    <div className="min-h-screen bg-[#f4f4f4] flex flex-col">
      {!isDashboard && !isCNLanding && !isDoubleDecember && (
        <Header
          onNavigate={navigate}
          activeGiftCardCount={activeCards.length}
          onSelectProduct={handleSelectProduct}
        />
      )}

      <main className="flex-1 w-full">
        {isDashboard && (
          <DashboardScreen
            activeGiftCardCount={activeCards.length}
            onNavigate={navigate}
          />
        )}

        {isCNLanding && (
          <ConnectNigeriaLandingScreen
            activeGiftCardCount={activeCards.length}
            onNavigate={navigate}
            onSelectProduct={handleSelectProduct}
            onOpenGuide={handleOpenGuide}
          />
        )}

        {isProductDetail && (
          <ProductDetailScreen
            product={selectedProduct}
            onSelectProduct={handleSelectProduct}
            onStartProductCheckout={handleStartProductCheckout}
            onBuyGiftCardForProduct={handleBuyGiftCardForProduct}
            onNavigate={navigate}
          />
        )}

        {isDoubleDecember && (
          <DoubleDecemberScreen
            onNavigate={navigate}
            onStartCheckout={handleStartProductCheckout}
            onSelectGiftCardDenom={handleBuyGiftCardForProduct}
          />
        )}

        {isDealsDirectory && (
          <DealsDirectoryScreen
            onSelectProduct={handleSelectProduct}
            onNavigate={navigate}
          />
        )}

        {isAdvertise && (
          <AdvertiseScreen
            onStartCheckout={handleStartProductCheckout}
            onNavigate={navigate}
          />
        )}

        {isHowToList && (
          <HowToListGuideScreen
            initialCategory={guideCategory}
            onNavigate={navigate}
          />
        )}

        {isPurchaseScreen && (
          <PurchaseFlowScreens
            screen={currentScreen}
            selectedDenom={selectedDenom}
            onSelectDenom={setSelectedDenom}
            onNavigate={navigate}
            activeCount={activeCards.length}
            usedCount={usedCards.length}
            lastPurchasedCard={lastPurchasedCard}
            onCompletePurchase={handleCompletePurchase}
            onShareCard={handleShareCard}
            onCopyCode={handleCopyCode}
            copiedCode={copiedCode}
          />
        )}

        {isManageScreen && (
          <ManageCardsScreens
            screen={currentScreen}
            activeCards={activeCards}
            usedCards={usedCards}
            selectedCard={selectedCard}
            onSelectCard={handleSelectCard}
            onNavigate={navigate}
            onCopyCode={handleCopyCode}
            copiedCode={copiedCode}
          />
        )}

        {isGiftTransferScreen && (
          <GiftTransferScreens
            screen={currentScreen}
            activeCards={activeCards}
            usedCards={usedCards}
            selectedCard={selectedCard}
            lastTransferSummary={lastTransferSummary}
            onSelectCardToGift={setSelectedCard}
            onCompleteTransfer={handleCompleteTransfer}
            onCopyCode={handleCopyCode}
            copiedCode={copiedCode}
            onNavigate={navigate}
          />
        )}

        {!isDashboard &&
          !isCNLanding &&
          !isProductDetail &&
          !isDoubleDecember &&
          !isDealsDirectory &&
          !isAdvertise &&
          !isHowToList &&
          !isPurchaseScreen &&
          !isManageScreen &&
          !isGiftTransferScreen && (
            <ServiceCheckoutScreens
              screen={currentScreen}
              activeCards={activeCards}
              usedCards={usedCards}
              onNavigate={navigate}
              onConfirmServicePayment={handleConfirmServicePayment}
              onRecordFailedRedemption={handleRecordFailedRedemption}
              onViewHistoryForCard={handleViewHistoryForCard}
              checkoutOrder={checkoutOrder}
              onCopyCode={handleCopyCode}
              copiedCode={copiedCode}
            />
          )}
      </main>

      <ScreenExplorerBar
        currentScreen={currentScreen}
        onSelectScreen={navigate}
      />
    </div>
  );
}

export default App;
