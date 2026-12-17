interface LoadingScreenProps {
  isExiting: boolean;
}

import { assetUrl } from '../utils/urls';

export function LoadingScreen({ isExiting }: LoadingScreenProps) {
  return (
    <div
      className={`rex-loader${isExiting ? ' is-exiting' : ''}`}
      role="status"
      aria-label="Loading rex.ai"
      aria-hidden={isExiting}
    >
      <div className="rex-loader-inner">
        <img
          src={assetUrl('assets/rex-logo.jpg')}
          alt="rex.ai"
          className="rex-loader-logo"
          width={112}
          height={112}
        />
        <div className="rex-loader-bar" aria-hidden="true">
          <div className="rex-loader-bar-fill" />
        </div>
      </div>
    </div>
  );
}
