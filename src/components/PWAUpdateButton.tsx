import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  WifiOff,
  X,
} from 'lucide-react';
import { usePWAUpdate } from '../utils/pwaUpdater';

interface PWAUpdateButtonProps {
  variant?: 'header' | 'mobile-menu' | 'sidebar' | 'action' | 'modal';
  onActionTaken?: () => void;
}

export function PWAUpdateButton({
  variant = 'header',
  onActionTaken,
}: PWAUpdateButtonProps) {
  const {
    needRefresh,
    checking,
    updating,
    status,
    checkOrApplyUpdate,
  } = usePWAUpdate();

  const busy = checking || updating;

  const handleClick = () => {
    onActionTaken?.();
    void checkOrApplyUpdate();
  };

  if (variant === 'mobile-menu') {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={busy}
        className={`touch-target w-full text-left px-[0.75rem] py-[0.625rem] text-[0.875rem] font-semibold rounded-sm border transition-colors flex items-center justify-between gap-2 cursor-pointer disabled:opacity-65 ${
          needRefresh
            ? 'bg-[#2F5D50] text-white border-[#2F5D50] hover:bg-[#23483E]'
            : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:bg-[#F2EEE6]'
        }`}
      >
        <span className="inline-flex items-center gap-[0.5rem]">
          <RefreshCw
            className={`w-[1rem] h-[1rem] shrink-0 ${busy ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span>
            {updating
              ? 'Aggiornamento in corso…'
              : checking
                ? 'Verifica aggiornamenti…'
                : needRefresh
                  ? 'Aggiorna app ora (nuova versione)'
                  : 'Aggiorna app'}
          </span>
        </span>
        {needRefresh && !busy && (
          <span className="px-1.5 py-0.5 text-[10px] rounded-sm bg-white/20 uppercase tracking-wider">
            Pronto
          </span>
        )}
      </button>
    );
  }

  if (variant === 'sidebar') {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={busy}
        className={`w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-sm transition-colors text-[11px] xl:text-xs font-semibold cursor-pointer disabled:opacity-65 ${
          needRefresh
            ? 'bg-[#EAF3EF] text-[#1F4D36] hover:bg-[#D8EAE2]'
            : 'text-[#292524] hover:bg-[#F2EEE6] hover:text-[#8B1E2B]'
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <RefreshCw
            className={`w-3.5 h-3.5 shrink-0 ${
              needRefresh ? 'text-[#1F4D36]' : 'text-[#8B1E2B]'
            } ${busy ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span className="truncate">
            {updating
              ? 'Aggiornamento…'
              : checking
                ? 'Controllo…'
                : needRefresh
                  ? 'Aggiorna ora'
                  : 'Aggiorna app'}
          </span>
        </span>
        {needRefresh && !busy && (
          <span
            className="w-2 h-2 rounded-full bg-[#1F4D36] shrink-0"
            aria-hidden="true"
          />
        )}
      </button>
    );
  }

  if (variant === 'action' || variant === 'modal') {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={busy}
        className={`touch-target lg:min-h-[2.25rem] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-sm border transition-colors cursor-pointer disabled:opacity-65 ${
          needRefresh
            ? 'bg-[#2F5D50] border-[#2F5D50] text-white hover:bg-[#23483E]'
            : 'bg-white border-[#D8D0C3] text-[#1C1917] hover:border-[#8B1E2B] hover:text-[#8B1E2B]'
        }`}
      >
        <RefreshCw
          className={`w-3.5 h-3.5 shrink-0 ${busy ? 'animate-spin' : ''}`}
          aria-hidden="true"
        />
        <span>
          {updating
            ? 'Aggiornamento…'
            : checking
              ? 'Controllo…'
              : needRefresh
                ? 'Applica aggiornamento'
                : status === 'up-to-date'
                  ? 'Aggiornata'
                  : 'Aggiorna'}
        </span>
      </button>
    );
  }

  // Default: 'header' — sempre visibile sia da browser sia da app installata su tablet/desktop
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className={`touch-target lg:min-h-[2.25rem] relative inline-flex items-center justify-center px-[0.625rem] text-[0.75rem] font-semibold rounded-sm border transition-colors cursor-pointer shrink-0 disabled:opacity-65 ${
        needRefresh
          ? 'bg-[#2F5D50] border-[#2F5D50] text-white hover:bg-[#23483E]'
          : 'bg-white border-[#E2DBD0] text-[#433E39] hover:text-[#1C1917] hover:bg-[#F2EEE6]'
      }`}
      aria-label={
        needRefresh
          ? 'Aggiorna Mivoka alla nuova versione'
          : 'Controlla e aggiorna contenuti e app offline'
      }
      title={
        needRefresh
          ? 'Nuova versione disponibile — tocca per aggiornare'
          : 'Aggiorna app e cache offline'
      }
    >
      <RefreshCw
        className={`w-[1rem] h-[1rem] shrink-0 ${busy ? 'animate-spin' : ''}`}
        aria-hidden="true"
      />
      <span className="hidden sm:inline ml-[0.375rem] whitespace-nowrap">
        {updating
          ? 'Aggiorno…'
          : checking
            ? 'Controllo…'
            : needRefresh
              ? 'Aggiorna!'
              : 'Aggiorna'}
      </span>
      {needRefresh && !busy && (
        <span
          className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#D6B15C] border border-white"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

export function UpdateStatusToast() {
  const {
    needRefresh,
    updating,
    status,
    statusMessage,
    toastVisible,
    applyUpdate,
    dismissToast,
  } = usePWAUpdate();

  if (!toastVisible || !statusMessage) return null;

  const isUpdatePrompt = needRefresh && status === 'available';

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-[4.75rem] sm:bottom-4 right-3 sm:right-4 z-50 max-w-[calc(100vw-1.5rem)] sm:max-w-sm rounded-sm bg-[#1C1917] border border-[#3D3631] px-3.5 py-2.5 text-xs text-[#FAF8F4] shadow-xl flex items-center gap-2.5"
    >
      {status === 'offline' ? (
        <WifiOff className="w-4 h-4 text-[#E6CE91] shrink-0" aria-hidden="true" />
      ) : status === 'up-to-date' ? (
        <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] shrink-0" aria-hidden="true" />
      ) : status === 'error' ? (
        <AlertCircle className="w-4 h-4 text-[#FCA5A5] shrink-0" aria-hidden="true" />
      ) : (
        <RefreshCw
          className={`w-4 h-4 text-[#E6CE91] shrink-0 ${updating ? 'animate-spin' : ''}`}
          aria-hidden="true"
        />
      )}

      <span className="flex-1 leading-snug">{statusMessage}</span>

      {isUpdatePrompt && (
        <button
          type="button"
          onClick={() => void applyUpdate()}
          className="px-2.5 py-1 rounded-sm bg-[#8B1E2B] hover:bg-[#6D1520] text-white font-semibold whitespace-nowrap cursor-pointer shrink-0"
        >
          Aggiorna ora
        </button>
      )}

      <button
        type="button"
        onClick={dismissToast}
        className="p-1 text-[#D6CEC2] hover:text-white rounded-sm cursor-pointer shrink-0"
        aria-label="Chiudi notifica aggiornamento"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
