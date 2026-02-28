import React from 'react';
import styles from './BtnActions.module.css';

interface BtnActionsProps {
  children: React.ReactNode;
  className?: string;
}


const BtnActions: React.FC<BtnActionsProps> = ({ children, className }) => {
  return <div className={`${styles.btnActions}${className ? ' ' + className : ''}`}>{children}</div>;
};

export default BtnActions;
