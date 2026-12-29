import React, { RefObject, forwardRef, useEffect, useMemo, useRef, useState } from 'react';

import useBaseUrl from '@docusaurus/useBaseUrl';
import './playground.css';
import { useColorMode } from '@docusaurus/theme-common';
import { UsageTarget } from './playground.types';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import PlaygroundTabs from '../PlaygroundTabs';
import TabItem from '@theme/TabItem';

import { IconHtml, IconTs, IconVue, IconDefault, IconCss, IconDots } from './icons';

import { useScrollPositionBlocker } from '@docusaurus/theme-common/internal';

const ControlButton = forwardRef(
  (
    {
      isSelected,
      handleClick,
      title,
      label,
      disabled,
    }: {
      isSelected: boolean;
      handleClick: () => void;
      title: string;
      label: string;
      disabled?: boolean;
    },
    ref: RefObject<HTMLButtonElement>
  ) => {
    const controlButton = (
      <button
        title={disabled ? undefined : title}
        aria-pressed={isSelected}
        disabled={disabled}
        className={`playground__control-button ${isSelected ? 'playground__control-button--selected' : ''}`}
        onClick={handleClick}
        data-text={label}
        ref={ref}
      >
        {label}
      </button>
    );
    if (disabled) {
      return (
        <Tippy theme="playground" arrow={false} placement="bottom" content={`Unavailable for ${label}`}>
          {/* Tippy requires a wrapper element for disabled elements: https://atomiks.github.io/tippyjs/v5/creating-tooltips/#disabled-elements */}
          <div>{controlButton}</div>
        </Tippy>
      );
    }
    return controlButton;
  }
);

const CodeBlockButton = ({ language, usageTarget, setAndSaveUsageTarget, disabled }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const langValue = UsageTarget[language];

  return (
    <ControlButton
      isSelected={usageTarget === langValue}
      handleClick={() => {
        setAndSaveUsageTarget(langValue, buttonRef.current);
      }}
      title={`Show ${language} code`}
      label={language}
      disabled={disabled}
      ref={buttonRef}
    />
  );
};

type Snippet = React.ComponentType;
type Example = Snippet | { files: Record<string, Snippet> };

/** Show one lazy WJ Elements preview with optional file tabs for each framework. */
export default function Playground({
  code,
  src,
  size = 'small',
  devicePreview,
}: {
  code: Partial<Record<UsageTarget, Example>>;
  src: string;
  size?: string;
  devicePreview?: boolean;
}) {
  const { colorMode } = useColorMode();
  const { blockElementScrollPositionUntilNextRender } = useScrollPositionBlocker();
  const source = useBaseUrl(src);
  const hostRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [usageTarget, setUsageTarget] = useState(Object.keys(code)[0] as UsageTarget);
  const [renderFrame, setRenderFrame] = useState(false);
  const [frameLoaded, setFrameLoaded] = useState(false);
  const example = code[usageTarget];
  const hasUsageTargetOptions = typeof example === 'object';

  /** Share the active framework while preserving the page's scroll position. */
  const setAndSaveUsageTarget = (target: UsageTarget, tab: HTMLElement) => {
    blockElementScrollPositionUntilNextRender(tab);
    setUsageTarget(target);
    localStorage.setItem(USAGE_TARGET_STORAGE_KEY, target);
    window.dispatchEvent(new CustomEvent(USAGE_TARGET_UPDATED_EVENT, { detail: target }));
  };

  useEffect(() => {
    if (devicePreview) {
      import('./device-preview.js').then((comp) => comp.defineCustomElement());
    }
  }, [devicePreview]);

  useEffect(() => {
    if (frameLoaded) {
      frameRef.current?.contentWindow?.postMessage({ darkMode: colorMode === 'dark' }, window.location.origin);
    }
  }, [colorMode, frameLoaded]);

  useEffect(() => {
    /** Ignore framework changes when the corresponding code is unavailable in this example. */
    const syncTarget = () => {
      const target = localStorage.getItem(USAGE_TARGET_STORAGE_KEY) as UsageTarget;
      if (target && Object.hasOwn(code, target)) setUsageTarget(target);
    };

    // Load each preview once. Only visible playgrounds need to sync their selected tab.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRenderFrame(true);
        syncTarget();
        window.addEventListener(USAGE_TARGET_UPDATED_EVENT, syncTarget);
      } else {
        window.removeEventListener(USAGE_TARGET_UPDATED_EVENT, syncTarget);
      }
    });
    observer.observe(hostRef.current!);

    return () => {
      observer.disconnect();
      window.removeEventListener(USAGE_TARGET_UPDATED_EVENT, syncTarget);
    };
  }, [code]);

  /** Delegate copying to Docusaurus. Multi-file examples have their own copy buttons. */
  function copySourceCode() {
    if (!hasUsageTargetOptions) {
      codeRef.current?.querySelector('button')?.click();
    }
  }

  /** Recreate the demo document and reapply the current theme once it loads. */
  function resetDemo() {
    setFrameLoaded(false);
    frameRef.current?.contentWindow?.location.reload();
  }

  /** Select the icon for a code tab based on the displayed filename. */
  function getFileIcon(fileName: string) {
    const extension = fileName.slice(fileName.lastIndexOf('.') + 1);
    switch (extension) {
      case 'ts':
      case 'tsx':
        return <IconTs />;
      case 'html':
        return <IconHtml />;
      case 'vue':
        return <IconVue />;
      case 'css':
        return <IconCss />;
      default:
        return <IconDefault />;
    }
  }

  /** Render the current framework's MDX example or its individual files. */
  function renderCodeSnippets() {
    if (!example) return null;
    if (typeof example === 'function') {
      const Component = example;
      return <Component />;
    }
    return (
      <PlaygroundTabs groupId={usageTarget} className="playground__tabs">
        {Object.entries(example.files).map(([fileName, Component]) => (
          <TabItem
            className="playground__tab-item"
            value={fileName}
            label={fileName}
            key={fileName}
            {...{ icon: getFileIcon(fileName) }}
          >
            <Component />
          </TabItem>
        ))}
      </PlaygroundTabs>
    );
  }

  const preview = renderFrame && (
    <iframe
      title={src}
      height={FRAME_SIZES[size] || size}
      ref={frameRef}
      src={source}
      onLoad={() => setFrameLoaded(true)}
    />
  );

  const sortedUsageTargets = useMemo(() => Object.keys(UsageTarget).sort(), []);

  return (
    <div className="playground" ref={hostRef}>
      <div className="playground__container">
        <div className="playground__control-toolbar">
          <div className="playground__control-group">
            {sortedUsageTargets.map((lang) => {
              /**
               * If code was not passed for this target
               * then we should disable the button.
               */
              const langValue = UsageTarget[lang];
              const hasCode = code[langValue] !== undefined;
              return (
                <CodeBlockButton
                  key={`code-block-${lang}`}
                  language={lang}
                  usageTarget={usageTarget}
                  setAndSaveUsageTarget={setAndSaveUsageTarget}
                  disabled={!hasCode}
                />
              );
            })}
          </div>
          <div className="playground__control-group playground__control-group--end">
            <Tippy
              theme="playground"
              arrow={false}
              placement="bottom"
              content={
                hasUsageTargetOptions
                  ? 'For multi-file examples, use the copy buttons on the code blocks'
                  : 'Copy source code'
              }
            >
              <button
                className={`playground__icon-button playground__icon-button--primary ${
                  hasUsageTargetOptions ? 'playground__icon-button--disabled' : ''
                }`}
                aria-disabled={hasUsageTargetOptions}
                aria-label="Copy source code"
                onClick={copySourceCode}
              >
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                >
                  <path
                    d="M2.06667 9V9C1.47756 9 1 8.52244 1 7.93333V3C1 1.89543 1.89543 1 3 1H7.93333C8.52244 1 9 1.47756 9 2.06667V2.06667"
                    stroke="current"
                  />
                  <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="current" />
                </svg>
              </button>
            </Tippy>
            <Tippy theme="playground" arrow={false} placement="bottom" content="Reset demo">
              <button className="playground__icon-button" aria-label="Reset demo" onClick={resetDemo}>
                <svg
                  aria-hidden="true"
                  width="10"
                  height="12"
                  viewBox="0 0 10 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M2.22215 2.96247C3.0444 2.42025 4.01109 2.13084 5 2.13084C5.63538 2.13084 6.08146 2.15202 6.39321 2.18615C6.68142 2.2177 6.92148 2.26571 7.08584 2.36392C7.17445 2.41686 7.31584 2.52988 7.35221 2.73039C7.38869 2.93151 7.29402 3.07964 7.24155 3.14415C7.18678 3.21149 7.126 3.25445 7.09468 3.275C7.07632 3.28704 7.06001 3.29656 7.04754 3.30345C7.0412 3.30696 7.03557 3.30995 7.03082 3.3124C7.02933 3.31317 7.02792 3.31389 7.0266 3.31456C7.0258 3.31496 7.02503 3.31535 7.02429 3.31572C7.02331 3.31621 7.02238 3.31667 7.0215 3.3171L7.02023 3.31773C7.01994 3.31787 7.01905 3.31831 6.81818 2.91589L7.01905 3.31831C6.79385 3.42779 6.52136 3.33637 6.41043 3.11412C6.40662 3.1065 6.40305 3.09881 6.39972 3.09108C6.36829 3.08669 6.33284 3.08224 6.29298 3.07787C6.02849 3.04892 5.61974 3.02804 5 3.02804C4.1909 3.02804 3.39996 3.26482 2.72721 3.70846C2.05447 4.15209 1.53013 4.78264 1.22049 5.52038C0.910864 6.25812 0.82985 7.0699 0.987699 7.85307C1.14555 8.63625 1.53517 9.35564 2.10729 9.92028C2.67942 10.4849 3.40835 10.8694 4.2019 11.0252C4.99546 11.181 5.81801 11.1011 6.56552 10.7955C7.31304 10.4899 7.95195 9.97241 8.40147 9.30847C8.85098 8.64452 9.09091 7.86394 9.09091 7.06542C9.09091 6.81767 9.29442 6.61682 9.54545 6.61682C9.79649 6.61682 10 6.81767 10 7.06542C10 8.04139 9.70675 8.99544 9.15735 9.80692C8.60794 10.6184 7.82705 11.2509 6.91342 11.6244C5.99979 11.9979 4.99445 12.0956 4.02455 11.9052C3.05464 11.7148 2.16373 11.2448 1.46447 10.5547C0.765206 9.86458 0.289002 8.98532 0.0960758 8.02811C-0.0968502 7.07089 0.00216639 6.07871 0.380605 5.17704C0.759043 4.27536 1.3999 3.50469 2.22215 2.96247Z"
                    fill="#73849A"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M4.67859 0.131391C4.8561 -0.0437971 5.1439 -0.0437971 5.32141 0.131391L7.59414 2.37438C7.77165 2.54957 7.77165 2.83361 7.59414 3.00879L5.32141 5.25178C5.1439 5.42697 4.8561 5.42697 4.67859 5.25178C4.50108 5.0766 4.50108 4.79256 4.67859 4.61737L6.6299 2.69159L4.67859 0.765805C4.50108 0.590616 4.50108 0.30658 4.67859 0.131391Z"
                    fill="#73849A"
                  />
                </svg>
              </button>
            </Tippy>
            <Tippy theme="playground" arrow={false} placement="bottom" content="Report an issue">
              <a
                className="playground__icon-button"
                href="https://github.com/lencys/wj-elements/issues/new/choose"
                aria-label="Report an issue"
                target="_blank"
                rel="noreferrer"
              >
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 0C2.68661 0 0 2.75625 0 6.15268C0 8.87143 1.71964 11.175 4.10357 11.9893C4.14107 11.9973 4.17321 12 4.20536 12C4.42768 12 4.51339 11.8366 4.51339 11.6946C4.51339 11.5473 4.50804 11.1616 4.50536 10.6473C4.28036 10.6982 4.07946 10.7196 3.9 10.7196C2.74554 10.7196 2.48304 9.82232 2.48304 9.82232C2.20982 9.1125 1.81607 8.92232 1.81607 8.92232C1.29375 8.55536 1.81339 8.54464 1.85357 8.54464H1.85625C2.45893 8.59821 2.775 9.18214 2.775 9.18214C3.075 9.70714 3.47679 9.85446 3.83571 9.85446C4.11696 9.85446 4.37143 9.76339 4.52143 9.69375C4.575 9.29732 4.73036 9.02679 4.90179 8.87143C3.57054 8.71607 2.16964 8.18839 2.16964 5.83125C2.16964 5.15893 2.40268 4.60982 2.78571 4.18125C2.72411 4.02589 2.51786 3.39911 2.84464 2.55268C2.84464 2.55268 2.8875 2.53929 2.97857 2.53929C3.19554 2.53929 3.68571 2.62232 4.49464 3.18482C4.97411 3.04821 5.48571 2.98125 5.99732 2.97857C6.50625 2.98125 7.02054 3.04821 7.5 3.18482C8.30893 2.62232 8.79911 2.53929 9.01607 2.53929C9.10714 2.53929 9.15 2.55268 9.15 2.55268C9.47679 3.39911 9.27054 4.02589 9.20893 4.18125C9.59196 4.6125 9.825 5.16161 9.825 5.83125C9.825 8.19375 8.42143 8.71339 7.08482 8.86607C7.29911 9.05625 7.49196 9.43125 7.49196 10.0045C7.49196 10.8268 7.48393 11.4911 7.48393 11.692C7.48393 11.8366 7.56696 12 7.78929 12C7.82143 12 7.85893 11.9973 7.89643 11.9893C10.283 11.175 12 8.86875 12 6.15268C12 2.75625 9.31339 0 6 0Z"
                    fill="#73849A"
                  />
                </svg>
              </a>
            </Tippy>
          </div>
        </div>
        {renderFrame && (
          <div className="playground__preview">
            {!frameLoaded && <div className="playground__loading"><IconDots /></div>}
            {devicePreview ? (
              <div className="frame-visible">
                <device-preview mode="ios">{preview}</device-preview>
              </div>
            ) : preview}
          </div>
        )}
      </div>
      <div ref={codeRef} className="playground__code-block">
        {renderCodeSnippets()}
      </div>
    </div>
  );
}

const FRAME_SIZES = {
  xsmall: '100px',
  small: '200px',
  medium: '400px',
  large: '600px',
  xlarge: '800px',
};

const USAGE_TARGET_STORAGE_KEY = 'playground_usage_target';
const USAGE_TARGET_UPDATED_EVENT = 'playground-usage-target-updated';
