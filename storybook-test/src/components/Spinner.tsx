import './Spinner.css';

export interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  color?: string;
}

export function Spinner({
  size = 'medium',
  color = '#0078D4',
}: SpinnerProps) {
  return (
    <div
      className={`spinner spinner--${size}`}
      style={{ borderTopColor: color }}
      role="status"
      aria-label="Loading"
    />
  );
}