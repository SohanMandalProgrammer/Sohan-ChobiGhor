import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', ...props }) => {
  const baseClasses = "px-6 py-2.5 font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg disabled:opacity-50 disabled:cursor-not-allowed text-sm";
  const variantClasses = variant === 'primary'
    ? "bg-brand-gold text-black hover:bg-brand-gold-light focus:ring-brand-gold-light"
    : "bg-dark-surface text-white border border-dark-border hover:bg-gray-800 focus:ring-gray-500";
  
  return (
    <button className={`${baseClasses} ${variantClasses}`} {...props}>
      {children}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input: React.FC<InputProps> = (props) => {
  return (
    <input {...props} className="w-full bg-dark-surface border border-dark-border text-white rounded-md p-2.5 focus:ring-brand-gold focus:border-brand-gold text-sm placeholder-gray-500" />
  );
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    children: React.ReactNode;
}

export const Select: React.FC<SelectProps> = ({ children, ...props }) => {
  return (
    <select {...props} className="w-full bg-dark-surface border border-dark-border text-white rounded-md p-2.5 focus:ring-brand-gold focus:border-brand-gold text-sm">
      {children}
    </select>
  );
};

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = ''}) => {
    return (
        <div className={`bg-dark-surface p-6 rounded-lg border border-dark-border ${className}`}>
            {children}
        </div>
    )
}

export const Loader: React.FC = () => (
  <div className="flex flex-col items-center justify-center gap-4">
    <div className="w-12 h-12 border-4 border-dark-border border-t-brand-gold rounded-full animate-spin"></div>
    <p className="text-gray-400">AI is thinking...</p>
  </div>
);

interface ModalProps {
    children: React.ReactNode;
    onClose: () => void;
    title: string;
}

export const Modal: React.FC<ModalProps> = ({ children, onClose, title }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center" onClick={onClose}>
            <div className="bg-dark-surface p-6 rounded-lg border border-dark-border w-full max-w-md mx-4" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-white">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl font-bold">&times;</button>
                </div>
                {children}
            </div>
        </div>
    )
};