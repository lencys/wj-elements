import React, { useState } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import CodeColor from '../CodeColor';

import ColorDot from '../ColorDot';
import ColorInput from '../ColorInput';

import { generateSteppedColors } from '../_utils';
import clsx from 'clsx';
import styles from './index.module.scss';

export default function ColorGenerator(props) {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [textColor, setTextColor] = useState('#000000');

  const { i18n } = useDocusaurusContext();
  const steppedColors = generateSteppedColors(backgroundColor, textColor);

  return (
    <div className={clsx(props.className, 'stepped-color-generator')}>
      <div className={clsx(styles.inputRows)}>
        <ColorDot color={backgroundColor} />
        <h3>{i18n.currentLocale === 'en' ? 'Background' : 'Pozadie'}</h3>
        <ColorInput color={backgroundColor} setColor={setBackgroundColor} />
        <ColorDot color={textColor} />
        <h3>Text</h3>
        <ColorInput color={textColor} setColor={setTextColor} />
      </div>
      <pre className={clsx(styles.codePre)}>
        <code>
          :root {'{'}
          {'\n'}
          {steppedColors.map((color, i) => (
            <React.Fragment key={i}>
              {'\t'}--wje-color-contrast-{i}: <CodeColor color={color}>{color}</CodeColor>;{'\n'}
            </React.Fragment>
          ))}
          {'\t'}--wje-background: var(--wje-color-contrast-0);{'\n'}
          {'\t'}--wje-color: var(--wje-color-contrast-11);{'\n'}
          {'}'}
          {'\n'}
        </code>
      </pre>
    </div>
  );
}
