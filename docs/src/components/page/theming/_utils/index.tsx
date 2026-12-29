import { Color } from './color';

export const generateSteppedColors = (background = '#ffffff', text = '#000000') => {
  const color = new Color(background);
  return Array.from({ length: 12 }, (_, i) => color.mix(text, i / 11).hex);
};
