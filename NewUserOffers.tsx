import { useState, useEffect } from 'react';
import { X, Gift, Star, Clock, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { dataService, NewUserOffer } from '../services/dataService';
import { authService } from '../services/authService';

interface NewUserOffersProps {
  isOpen: boolean;
  onClose: () => void;
  onOfferSelect?: (offer: NewUserOffer) => void;
}

export function NewUserOffers({ isOpen, onClose, onOfferSelect }: NewUserOffersProps) {
  const [offers, setOffers] = useState<NewUserOffer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      loadOffers();
    }
  }, [isOpen]);

  const loadOffers = async () => {
    setLoading(true);
    try {
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
        // Check if user already has offers initialized
        let userOffers = dataService.getUserOffers();
        
        // If no offers exist, initialize new user offers
        if (userOffers.welcome.length === 0 && userOffers.firstBooking.length === 0) {
          userOffers = dataService.initializeNewUserOffers(currentUser.id);
        }
        
        const validOffers = dataService.getValidOffers();
        setOffers(validOffers);
      }
    } catch (error) {
      console.error('Error loading offers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUseOffer = (offer: NewUserOffer) => {
    if (onOfferSelect) {
      onOfferSelect(offer);
    }
    onClose();
  };

  const getOfferIcon = (type: string) => {
    switch (type) {
      case 'free_credit':
        return <Gift className="w-5 h-5 text-green-600" />;
      case 'discount':
        return <Star className="w-5 h-5 text-yellow-600" />;
      case 'cashback':
        return <CheckCircle className="w-5 h-5 text-blue-600" />;
      default:
        return <Gift className="w-5 h-5 text-gray-600" />;
    }
  };

  const getOfferColor = (type: string) => {
    switch (type) {
      case 'free_credit':
        return 'bg-green-50 border-green-200';
      case 'discount':
        return 'bg-yellow-50 border-yellow-200';
      case 'cashback':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const formatExpiryDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 0) return 'Expired';
    if (diffDays === 1) return '1 day left';
    if (diffDays <= 7) return `${diffDays} days left`;
    
    return date.toLocaleDateString('en-MY', { 
      day: 'numeric', 
      month: 'short',
      year: 'numeric'
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#ffc107] to-[#ff9800] rounded-lg flex items-center justify-center">
              <Gift className="w-4 h-4 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Welcome Offers</h2>
              <p className="text-sm text-gray-600">Exclusive deals just for you!</p>
            </div>
          </div>
          <Button
            onClick={onClose}
            variant="ghost"
            size="sm"
            className="p-1"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#ffc107]"></div>
              <span className="ml-3 text-gray-600">Loading your offers...</span>
            </div>
          ) : offers.length === 0 ? (
            <div className="text-center py-12">
              <Gift className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Offers</h3>
              <p className="text-gray-600">Check back later for new exciting offers!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {offers.map((offer) => (
                <Card key={offer.id} className={`border-2 ${getOfferColor(offer.type)} hover:shadow-lg transition-shadow`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        {getOfferIcon(offer.type)}
                        <Badge 
                          variant="secondary" 
                          className="text-xs font-medium capitalize"
                        >
                          {offer.category}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-[#ffc107]">
                          {offer.type === 'discount' ? `${offer.value}% OFF` : 
                           offer.type === 'free_credit' ? `RM ${offer.value}` :
                           `RM ${offer.value} Back`}
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-lg">{offer.title}</CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <CardDescription className="text-sm text-gray-600">
                      {offer.description}
                    </CardDescription>

                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>Valid until: {formatExpiryDate(offer.validUntil)}</span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-gray-900">Terms & Conditions:</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {offer.termsAndConditions.map((term, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <span className="text-gray-400 mt-1">•</span>
                            <span>{term}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button
                      onClick={() => handleUseOffer(offer)}
                      className="w-full bg-[#ffc107] text-black hover:bg-[#ffca28] font-medium"
                      disabled={offer.isUsed}
                    >
                      {offer.isUsed ? 'Already Used' : 'Use This Offer'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {offers.length > 0 && (
            <div className="mt-8 text-center">
              <div className="bg-gradient-to-r from-[#ffc107]/10 to-[#ff9800]/10 rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">🎉 Welcome to TICKTAH!</h3>
                <p className="text-gray-600 mb-4">
                  You're eligible for these exclusive new user offers. Don't miss out on these amazing deals!
                </p>
                <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>No hidden fees</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Easy to redeem</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Valid for 30 days</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}