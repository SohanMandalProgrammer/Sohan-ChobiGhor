
import React from 'react';
import { HistoryItem, User } from '../types';
import { Button, Card } from './ui';

interface HistoryProps {
  history: HistoryItem[];
  user: User;
  onRemoveItem: (id: number) => void;
  onClearHistory: () => void;
}

const History: React.FC<HistoryProps> = ({ history, user, onRemoveItem, onClearHistory }) => {

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this image from your history?")) {
      onRemoveItem(id);
    }
  }

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear your entire history? This cannot be undone.")) {
      onClearHistory();
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Welcome back, {user.name}!</h2>
            <p className="text-gray-400">
              View and manage your previously generated images.
            </p>
          </div>
          <div className="flex items-center">
            {history.length > 0 && (
                <Button variant="secondary" onClick={handleClear}>Clear All History</Button>
            )}
          </div>
        </div>
      </Card>

      {history.length === 0 ? (
        <Card className="text-center">
          <p className="text-gray-400">Your gallery is empty. Generate some images to see them here!</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item) => (
            <Card key={item.id} className="flex flex-col p-0">
              <img src={item.imageUrl} alt={item.prompt} className="w-full h-auto object-cover rounded-t-lg aspect-square" />
              <div className="p-4 flex flex-col flex-grow">
                <p className="text-xs text-gray-400 mb-2 flex-grow">
                  <span className="font-bold text-gray-300">Prompt:</span> {item.prompt}
                </p>
                <p className="text-xs text-gray-500 mb-4">
                  <span className="font-bold text-gray-400">Style:</span> {item.styleName}
                </p>
                 <p className="text-xs text-gray-600 mb-4">
                  {new Date(item.timestamp).toLocaleString()}
                </p>
                <Button variant="secondary" onClick={() => handleDelete(item.id)} className="w-full mt-auto">
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
