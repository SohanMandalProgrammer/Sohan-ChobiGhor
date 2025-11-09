
import React from 'react';
import { Button, Card, Modal } from './ui';

interface BuyCreditsModalProps {
  onPurchase: (amount: number) => void;
  onClose: () => void;
}

const CREDIT_PACKAGES = [
  { credits: 50, price: 4.99, bestValue: false },
  { credits: 120, price: 9.99, bestValue: true },
  { credits: 300, price: 19.99, bestValue: false },
];

const BuyCreditsModal: React.FC<BuyCreditsModalProps> = ({ onPurchase, onClose }) => {
  return (
    <Modal title="Get More Credits" onClose={onClose}>
      <div className="space-y-4">
        <p className="text-gray-400 text-sm">
          Unlock your creativity. Purchase credits to continue generating images.
        </p>
        <div className="space-y-3">
          {CREDIT_PACKAGES.map((pkg) => (
            <Card key={pkg.credits} className={`p-4 flex justify-between items-center transition-all border-2 ${pkg.bestValue ? 'border-brand-gold' : 'border-dark-border'} hover:border-brand-gold-light`}>
              <div>
                <p className="font-bold text-white">{pkg.credits} Credits</p>
                <p className="text-sm text-gray-400">${pkg.price}</p>
              </div>
              <Button onClick={() => onPurchase(pkg.credits)}>
                Purchase
              </Button>
            </Card>
          ))}
        </div>
        <p className="text-xs text-gray-600 text-center pt-2">
            This is a mock transaction. No real payment will be processed.
        </p>
      </div>
    </Modal>
  );
};

export default BuyCreditsModal;
