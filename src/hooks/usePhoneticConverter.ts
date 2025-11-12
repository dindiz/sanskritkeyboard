import { useState, useCallback } from 'react';
import { phoneticMappings } from '../data/phoneticMappings';

export const usePhoneticConverter = () => {
  const [latinText, setLatinText] = useState('');
  const [devanagariText, setDevanagariText] = useState('');

  const convertToDevanagari = useCallback((text: string): string => {
    let result = '';
    let i = 0;

    while (i < text.length) {
      let matched = false;

      for (let len = 3; len >= 1; len--) {
        if (i + len <= text.length) {
          const substring = text.substring(i, i + len);
          if (phoneticMappings[substring]) {
            result += phoneticMappings[substring];
            i += len;
            matched = true;
            break;
          }
        }
      }

      if (!matched) {
        result += text[i];
        i++;
      }
    }

    return result;
  }, []);

  const handleLatinChange = useCallback((text: string) => {
    setLatinText(text);
    setDevanagariText(convertToDevanagari(text));
  }, [convertToDevanagari]);

  const insertCharacter = useCallback((char: string) => {
    const newText = latinText + char;
    setLatinText(newText);
    setDevanagariText(convertToDevanagari(newText));
  }, [latinText, convertToDevanagari]);

  const clearText = useCallback(() => {
    setLatinText('');
    setDevanagariText('');
  }, []);

  const copyToClipboard = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(devanagariText);
      return true;
    } catch (err) {
      return false;
    }
  }, [devanagariText]);

  return {
    latinText,
    devanagariText,
    handleLatinChange,
    insertCharacter,
    clearText,
    copyToClipboard,
  };
};
