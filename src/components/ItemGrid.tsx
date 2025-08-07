import React from 'react';
import { ItemCard } from './ItemCard';
import { Item, User } from '../App';

interface ItemGridProps {
  items: Item[];
  user: User | null;
  onRequestItem: (itemId: string, message: string) => void;
  onAuth: (mode: 'login' | 'signup', type?: 'donor' | 'recipient') => void;
}

export const ItemGrid: React.FC<ItemGridProps> = ({ 
  items, 
  user, 
  onRequestItem, 
  onAuth 
}) => {
  const availableItems = items.filter(item => item.status === 'available');

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {availableItems.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          user={user}
          onRequestItem={onRequestItem}
          onAuth={onAuth}
        />
      ))}
      
      {availableItems.length === 0 && (
        <div className="col-span-full text-center py-12">
          <div className="text-gray-400 text-lg mb-4">No items available at the moment</div>
          <p className="text-gray-600">Check back soon for new donations!</p>
        </div>
      )}
    </div>
  );
};