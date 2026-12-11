import React, { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  getSpeakingNativeKey,
  isNativeSpeechSupported,
  normalizeSpeechText,
  subscribeNativeSpeech,
  toggleNativeSpeech,
} from '../utils/polishSpeech';
import { useOptionalGuide } from '../state/guideStore';

export function usePolishSpeech(text: string, langOverride?: string) {
  const guideCtx = useOptionalGuide();
  const lang = langOverride || guideCtx?.activeCountry.speechLang || 'pl-PL';
  const normalized = normalizeSpeechText(text);
  const expectedKey = normalized ? `${lang.toLowerCase()}::${normalized}` : '';

  const [speakingKey, setSpeakingKey] = useState<string | null>(() =>
    getSpeakingNativeKey()
  );
  const supported = isNativeSpeechSupported();

  useEffect(() => {
    return subscribeNativeSpeech((nextKey) => {
      setSpeakingKey(nextKey);
    });
  }, []);

  const isSpeaking = Boolean(expectedKey) && speakingKey === expectedKey;

  const speak = () => {
    toggleNativeSpeech(text, lang);
  };

  return { isSpeaking, isSupported: supported, speak, lang };
}

interface PolishSpeakerButtonProps {
  text: string;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
  lang?: string;
  speechLabel?: string;
}

export function PolishSpeakerButton({
  text,
  size = 'sm',
  className = '',
  lang,
  speechLabel,
}: PolishSpeakerButtonProps) {
  const guideCtx = useOptionalGuide();
  const effectiveLabel = speechLabel || guideCtx?.activeCountry.speechLabel || 'polacca';
  const { isSpeaking, isSupported, speak } = usePolishSpeech(text, lang);

  if (!text.trim()) return null;

  const sizeClasses =
    size === 'xs'
      ? 'w-[1.25rem] h-[1.25rem]'
      : size === 'md'
      ? 'w-[1.75rem] h-[1.75rem]'
      : 'w-[1.4375rem] h-[1.4375rem]';

  const iconClasses =
    size === 'xs'
      ? 'w-[0.75rem] h-[0.75rem]'
      : size === 'md'
      ? 'w-[1rem] h-[1rem]'
      : 'w-[0.875rem] h-[0.875rem]';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speak();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.stopPropagation();
        }
      }}
      aria-pressed={isSpeaking}
      aria-label={`Ascolta la pronuncia ${effectiveLabel} di ${text}`}
      title={
        isSupported
          ? isSpeaking
            ? `Ferma pronuncia: ${text}`
            : `Ascolta pronuncia ${effectiveLabel}: ${text}`
          : 'Sintesi vocale non supportata su questo dispositivo'
      }
      className={`no-print inline-flex items-center justify-center rounded-sm border align-middle shrink-0 transition-colors cursor-pointer ${sizeClasses} ${
        isSpeaking
          ? 'bg-[#8B1E2B] border-[#8B1E2B] text-white animate-pulse'
          : isSupported
          ? 'bg-[#FAF8F4] border-[#D8D0C3] text-[#8B1E2B] hover:bg-[#F8EAEB] hover:border-[#8B1E2B]'
          : 'bg-[#F2EEE6] border-[#E2DBD0] text-[#8A8175] cursor-not-allowed'
      } ${className}`}
    >
      <Volume2 className={iconClasses} aria-hidden="true" />
    </button>
  );
}

interface PolishNameInlineProps {
  namePl: string;
  nameIt?: string;
  size?: 'xs' | 'sm' | 'md';
  textClassName?: string;
  className?: string;
  hideParens?: boolean;
  lang?: string;
  localLabelShort?: string;
  speechLabel?: string;
}

export function PolishNameInline({
  namePl,
  nameIt,
  size = 'sm',
  textClassName = '',
  className = '',
  hideParens = false,
  lang,
  localLabelShort,
  speechLabel,
}: PolishNameInlineProps) {
  const guideCtx = useOptionalGuide();
  const shortPrefix = localLabelShort || guideCtx?.activeCountry.localLabelShort || 'pl';

  if (!namePl.trim()) return null;

  const sameSpelling =
    Boolean(nameIt) &&
    nameIt!.trim().toLowerCase() === namePl.trim().toLowerCase();

  const displayLabel = sameSpelling
    ? hideParens
      ? `${shortPrefix}: ${namePl}`
      : `(${shortPrefix}: ${namePl})`
    : hideParens
    ? namePl
    : `(${namePl})`;

  const defaultTextStyle =
    size === 'xs'
      ? 'text-[0.6875rem] text-[#5C554E] italic font-normal'
      : size === 'md'
      ? 'text-[0.875rem] sm:text-[1rem] text-[#5C554E] italic font-normal'
      : 'text-[0.75rem] sm:text-[0.8125rem] text-[#5C554E] italic font-normal';

  return (
    <span
      className={`inline-flex items-center gap-[0.3125rem] align-baseline ${className}`}
    >
      <span className={textClassName || defaultTextStyle}>{displayLabel}</span>
      <PolishSpeakerButton
        text={namePl}
        size={size}
        lang={lang}
        speechLabel={speechLabel}
      />
    </span>
  );
}
