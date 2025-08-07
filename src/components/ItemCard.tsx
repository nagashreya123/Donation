import React, { useState } from 'react';
import { MapPin, Clock, Heart, User as UserIcon } from 'lucide-react';
import { Item, User } from '../App';
import { RequestModal } from './RequestModal';

interface ItemCardProps {
  item: Item;
  user: User | null;
  onRequestItem: (itemId: string, message: string) => void;
  onAuth: (mode: 'login' | 'signup', type?: 'donor' | 'recipient') => void;
}

export const ItemCard: React.FC<ItemCardProps> = ({ 
  item, 
  user, 
  onRequestItem, 
  onAuth 
}) => {
  const [showRequestModal, setShowRequestModal] = useState(false);

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'new': return 'bg-green-100 text-green-800';
      case 'like-new': return 'bg-blue-100 text-blue-800';
      case 'good': return 'bg-yellow-100 text-yellow-800';
      case 'fair': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const canRequestItem = user && user.type === 'recipient' && 
                         item.donorId !== user.id && 
                         !item.requestedBy?.includes(user.id);

  const handleRequestClick = () => {
    if (!user) {
      onAuth('signup', 'recipient');
      return;
    }
    setShowRequestModal(true);
  };

  const handleSubmitRequest = (message: string) => {
    onRequestItem(item.id, message);
    setShowRequestModal(false);
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group">
        <div className="aspect-w-16 aspect-h-12 overflow-hidden">
          <img
            src={item.images[0]}
            alt={item.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-lg text-gray-900 group-hover:text-emerald-600 transition-colors">
              {item.title}
            </h3>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getConditionColor(item.condition)}`}>
              {item.condition}
            </span>
          </div>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {item.description}
          </p>
          
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-gray-500 text-sm">
              <UserIcon className="h-4 w-4 mr-2" />
              <span>{item.donorName}</span>
            </div>
            <div className="flex items-center text-gray-500 text-sm">
              <MapPin className="h-4 w-4 mr-2" />
              <span>{item.location}</span>
            </div>
            <div className="flex items-center text-gray-500 text-sm">
              <Clock className="h-4 w-4 mr-2" />
              <span>Listed {formatDate(item.createdAt)}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
              {item.category}
            </span>
            
            {user?.id === item.donorId ? (
              <span className="text-sm text-gray-500">Your item</span>
            ) : item.requestedBy?.includes(user?.id || '') ? (
              <span className="text-sm text-blue-600 font-medium">Requested</span>
            ) : (
              <button
                onClick={handleRequestClick}
                className="flex items-center space-x-1 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
              >
                <Heart className="h-4 w-4" />
                <span>{canRequestItem ? 'Request Item' : 'Request'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {showRequestModal && (
        <RequestModal
          item={item}
          onClose={() => setShowRequestModal(false)}
          onSubmit={handleSubmitRequest}
        />
      )}
    </>
  );
};