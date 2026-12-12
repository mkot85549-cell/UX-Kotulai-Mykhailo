import { useCallback, useEffect, useRef, useState } from 'react';
import TextScaleSheet from './components/TextScaleSheet';
import TopAppBar from './components/TopAppBar';
import ConnectionErrorPage from './pages/ConnectionErrorPage';
import DetailPage from './pages/DetailPage';
import HistoryPage from './pages/HistoryPage';
import HomePage from './pages/HomePage';
import InvalidNumberPage from './pages/InvalidNumberPage';
import {
  PARCELS,
  SAMPLE_INVALID_NUMBER,
  SAMPLE_TRACKING_NUMBER,
  findOrCreateParcel,
  formatTrackingNumber,
  isValidTrackingNumber,
  type ParcelRecord,
  type ScreenId,
  type TextScale,
} from './data/parcels';

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [trackingInput, setTrackingInput] = useState<string>('');
  const [invalidValue, setInvalidValue] = useState<string>(SAMPLE_INVALID_NUMBER);
  const [activeParcel, setActiveParcel] = useState<ParcelRecord>(PARCELS[0]);
  const [textScale, setTextScale] = useState<TextScale>(100);
  const [isTextScaleOpen, setIsTextScaleOpen] = useState<boolean>(false);

  // Live regions for screen readers (VoiceOver / TalkBack)
  const [politeAnnouncement, setPoliteAnnouncement] = useState<string>('');
  const [assertiveAnnouncement, setAssertiveAnnouncement] = useState<string>('');

  const homeInputRef = useRef<HTMLInputElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const pendingFocusTargetRef = useRef<'heading' | 'input' | null>(null);

  const announcePolite = useCallback((message: string) => {
    setPoliteAnnouncement('');
    window.setTimeout(() => setPoliteAnnouncement(message), 20);
  }, []);

  const announceAssertive = useCallback((message: string) => {
    setAssertiveAnnouncement('');
    window.setTimeout(() => setAssertiveAnnouncement(message), 20);
  }, []);

  // Manage focus cleanly on screen transitions for keyboard and screen-reader users
  useEffect(() => {
    const target = pendingFocusTargetRef.current;
    pendingFocusTargetRef.current = null;

    if (target === 'input' && screen === 'home') {
      homeInputRef.current?.focus();
    } else if (target === 'heading') {
      headingRef.current?.focus();
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen]);

  // Update document title on screen transitions (WCAG 2.4.2)
  useEffect(() => {
    const pageTitleMap: Record<ScreenId, string> = {
      home: 'Domov | Sledovanie zásielky',
      detail: `Detail zásielky ${activeParcel.trackingNumber} | Sledovanie zásielky`,
      history: 'História zásielok | Sledovanie zásielky',
      'error-connection': 'Chyba pripojenia | Sledovanie zásielky',
      'error-invalid': 'Neplatné číslo zásielky | Sledovanie zásielky',
    };
    document.title = pageTitleMap[screen];
  }, [screen, activeParcel.trackingNumber]);

  const handleSelectTextScale = useCallback(
    (scale: TextScale) => {
      setTextScale(scale);
      announcePolite(`Veľkosť písma nastavená na ${scale} %.`);
    },
    [announcePolite]
  );

  const handlePasteSampleOrClipboard = useCallback(async () => {
    let pastedValue = SAMPLE_TRACKING_NUMBER;
    let usedClipboard = false;

    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.readText === 'function'
    ) {
      try {
        const clipText = (await navigator.clipboard.readText()).trim();
        if (
          clipText.length > 0 &&
          clipText.length <= 24 &&
          /^[A-Za-z0-9\s-]+$/.test(clipText)
        ) {
          pastedValue = isValidTrackingNumber(clipText)
            ? formatTrackingNumber(clipText)
            : clipText;
          usedClipboard = true;
        }
      } catch {
        // Clipboard read may be blocked by browser permissions; fall back to sample code
      }
    }

    setTrackingInput(pastedValue);
    announcePolite(
      usedClipboard
        ? `Vložené číslo zo schránky: ${pastedValue}. Potvrďte tlačidlom Vložiť číslo.`
        : `Predvyplnené ukážkové číslo zásielky ${pastedValue}. Potvrďte tlačidlom Vložiť číslo.`
    );
  }, [announcePolite]);

  const handleClearInput = useCallback(() => {
    setTrackingInput('');
    homeInputRef.current?.focus();
    announcePolite('Pole pre číslo zásielky bolo vymazané.');
  }, [announcePolite]);

  const submitCode = useCallback(
    (rawCode: string) => {
      const trimmed = rawCode.trim();
      if (!isValidTrackingNumber(trimmed)) {
        setInvalidValue(trimmed);
        pendingFocusTargetRef.current = 'heading';
        setScreen('error-invalid');
        announceAssertive(
          trimmed.length === 0
            ? 'Chyba: Pole pre číslo zásielky je prázdne. Očakáva sa písmeno Z a 10 číslic.'
            : `Chyba: Neplatný formát čísla ${trimmed}. Skontrolujte číslo zásielky, očakáva sa písmeno Z a 10 číslic.`
        );
        return;
      }

      const formatted = formatTrackingNumber(trimmed);
      const parcel = findOrCreateParcel(formatted);
      setTrackingInput(formatted);
      setActiveParcel(parcel);
      pendingFocusTargetRef.current = 'heading';
      setScreen('detail');
      announcePolite(
        `Zásielka ${parcel.trackingNumber}. ${parcel.headline} ${parcel.nextStep}`
      );
    },
    [announceAssertive, announcePolite]
  );

  const handleSubmitTracking = useCallback(() => {
    submitCode(trackingInput);
  }, [submitCode, trackingInput]);

  const handleRetryWithEditedInvalid = useCallback(() => {
    setTrackingInput(invalidValue);
    submitCode(invalidValue);
  }, [invalidValue, submitCode]);

  const handleSimulateConnectionError = useCallback(() => {
    pendingFocusTargetRef.current = 'heading';
    setScreen('error-connection');
    announceAssertive(
      'Ups! Niečo sa pokazilo. Nepodarilo sa načítať zásielku. Skontrolujte pripojenie a skúste to znova.'
    );
  }, [announceAssertive]);

  const handleSimulateInvalidNumber = useCallback(() => {
    setInvalidValue(SAMPLE_INVALID_NUMBER);
    pendingFocusTargetRef.current = 'heading';
    setScreen('error-invalid');
    announceAssertive(
      'Skontrolujte číslo zásielky. Neplatný formát, očakáva sa písmeno Z a 10 číslic.'
    );
  }, [announceAssertive]);

  const handleOpenHistory = useCallback(() => {
    pendingFocusTargetRef.current = 'heading';
    setScreen('history');
    announcePolite(
      'Otvorená História zásielok. Stav každej zásielky je vyjadrený slovom aj ikonou.'
    );
  }, [announcePolite]);

  const handleSelectHistoryParcel = useCallback(
    (parcel: ParcelRecord) => {
      setActiveParcel(parcel);
      setTrackingInput(parcel.trackingNumber);
      pendingFocusTargetRef.current = 'heading';
      setScreen('detail');
      announcePolite(
        `Zásielka ${parcel.trackingNumber}. ${parcel.headline} ${parcel.nextStep}`
      );
    },
    [announcePolite]
  );

  const handleBackToDetail = useCallback(() => {
    pendingFocusTargetRef.current = 'heading';
    setScreen('detail');
    announcePolite(`Detail zásielky ${activeParcel.trackingNumber}.`);
  }, [activeParcel.trackingNumber, announcePolite]);

  const handleBackToHome = useCallback(
    (clearField = false) => {
      if (clearField) {
        setTrackingInput('');
        pendingFocusTargetRef.current = 'input';
        announcePolite(
          'Pole bolo vymazané. Nachádzate sa na obrazovke Domov.'
        );
      } else {
        pendingFocusTargetRef.current = 'heading';
        announcePolite('Návrat na obrazovku Domov.');
      }
      setScreen('home');
    },
    [announcePolite]
  );

  const handleInsertSampleFromError = useCallback(() => {
    setTrackingInput(SAMPLE_TRACKING_NUMBER);
    pendingFocusTargetRef.current = 'heading';
    setScreen('home');
    announcePolite(
      `Vložené ukážkové číslo ${SAMPLE_TRACKING_NUMBER}. Potvrďte ho tlačidlom Vložiť číslo.`
    );
  }, [announcePolite]);

  const getTopBarConfig = () => {
    switch (screen) {
      case 'home':
        return {
          title: 'Domov',
          showBack: false,
          showHistory: true,
          onBack: undefined,
          backLabel: undefined,
        };
      case 'detail':
        return {
          title: 'Detail',
          showBack: true,
          showHistory: true,
          onBack: () => handleBackToHome(false),
          backLabel: 'Späť na Domov',
        };
      case 'history':
        return {
          title: 'História',
          showBack: true,
          showHistory: false,
          onBack: handleBackToDetail,
          backLabel: 'Späť na Detail zásielky',
        };
      case 'error-connection':
        return {
          title: 'Chyba',
          showBack: true,
          showHistory: false,
          onBack: () => handleBackToHome(false),
          backLabel: 'Späť na Domov',
        };
      case 'error-invalid':
        return {
          title: 'Domov',
          showBack: true,
          showHistory: false,
          onBack: () => handleBackToHome(false),
          backLabel: 'Späť na Domov',
        };
    }
  };

  const topBar = getTopBarConfig();

  return (
    <div
      data-text-scale={String(textScale)}
      className="app-viewport-stage text-[var(--md-sys-color-on-surface)]"
    >
      <div className="app-shell flex flex-col">
        <a href="#main-content" className="skip-link">
          Preskočiť na hlavný obsah
        </a>

        {/* Screen-reader live announcements */}
        <div aria-live="polite" aria-atomic="true" className="sr-only">
          {politeAnnouncement}
        </div>
        <div aria-live="assertive" aria-atomic="true" className="sr-only">
          {assertiveAnnouncement}
        </div>

        <TopAppBar
          title={topBar.title}
          showBack={topBar.showBack}
          backLabel={topBar.backLabel}
          onBack={topBar.onBack}
          showHistory={topBar.showHistory}
          onOpenHistory={handleOpenHistory}
          textScale={textScale}
          isTextScaleOpen={isTextScaleOpen}
          onOpenTextScale={() => setIsTextScaleOpen(true)}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="flex w-full flex-1 flex-col px-4 py-4 outline-none sm:px-6 sm:py-6"
          style={{
            paddingBottom: 'max(24px, env(safe-area-inset-bottom))',
          }}
        >
          {screen === 'home' && (
            <HomePage
              trackingInput={trackingInput}
              onChangeInput={setTrackingInput}
              onPasteSampleOrClipboard={handlePasteSampleOrClipboard}
              onClearInput={handleClearInput}
              onSubmitTracking={handleSubmitTracking}
              onSimulateConnectionError={handleSimulateConnectionError}
              onSimulateInvalidNumber={handleSimulateInvalidNumber}
              textScale={textScale}
              inputRef={homeInputRef}
              headingRef={headingRef}
            />
          )}

          {screen === 'detail' && (
            <DetailPage
              parcel={activeParcel}
              textScale={textScale}
              onOpenHistory={handleOpenHistory}
              onOpenTextScale={() => setIsTextScaleOpen(true)}
              headingRef={headingRef}
            />
          )}

          {screen === 'history' && (
            <HistoryPage
              parcels={PARCELS}
              activeParcelId={activeParcel.id}
              textScale={textScale}
              onSelectParcel={handleSelectHistoryParcel}
              onBackToDetail={handleBackToDetail}
              headingRef={headingRef}
            />
          )}

          {screen === 'error-connection' && (
            <ConnectionErrorPage
              onRetry={() => handleBackToHome(false)}
              headingRef={headingRef}
            />
          )}

          {screen === 'error-invalid' && (
            <InvalidNumberPage
              invalidValue={invalidValue}
              onChangeInvalidValue={setInvalidValue}
              onRetryWithEditedValue={handleRetryWithEditedInvalid}
              onClearAndRestart={() => handleBackToHome(true)}
              onInsertSampleNumber={handleInsertSampleFromError}
              headingRef={headingRef}
            />
          )}
        </main>

        <TextScaleSheet
          isOpen={isTextScaleOpen}
          textScale={textScale}
          onSelectScale={handleSelectTextScale}
          onClose={() => setIsTextScaleOpen(false)}
        />
      </div>
    </div>
  );
}
