import { LoadingStateProps } from "../types";
import { LOADING_STRINGS } from "../constant";

const LoadingState = ({ label = LOADING_STRINGS.DEFAULT }: LoadingStateProps) => {
  return (
    <div className="loading-overlay" role="dialog" aria-modal="true" aria-label={label}>
      <div className="loading-modal">
        <span className="loading-spinner" aria-hidden="true" />
        <span className="loading-label" role="status" aria-live="polite">
          {label}
        </span>
      </div>
    </div>
  );
};

export default LoadingState;