import React from 'react';
import styles from './CustomBtn.module.css';

export type CustomBtnVariant = 'primary' | 'secondary';

interface CustomBtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: CustomBtnVariant;
  width?: string | number;
  height?: string | number;
  gray?: boolean;
}

const CustomBtn: React.FC<CustomBtnProps> = ({ label, variant = 'primary', width, height = 33, gray, className = '', style, ...props }) => {
  const btnStyle = {
    ...style,
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };
  return (
    <button
      className={`${styles.btn} ${styles[variant]}${gray ? ' ' + styles.gray : ''}${className ? ' ' + className : ''}`}
      style={btnStyle}
      {...props}
    >
      {label}
    </button>
  );
};

export default CustomBtn;
