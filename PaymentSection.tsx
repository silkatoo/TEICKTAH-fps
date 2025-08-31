import { useState } from 'react';
import { CreditCard, Smartphone, Shield, CheckCircle, X, ArrowLeft, Ticket, MapPin, Gift } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';

const paymentMethods = [
  {
    id: 'visa',
    name: 'Visa / Mastercard',
    description: 'Credit & Debit Cards',
    icon: CreditCard,
    color: 'text-blue-600'
  },
  {
    id: 'touchngo',
    name: 'Touch n Go eWallet',
    description: 'Digital Payment',
    icon: Smartphone,
    color: 'text-green-600'
  }
];

const securityFeatures = [
  'SSL Encrypted Transactions',
  'PCI DSS Compliant',
  'Fraud Protection',
  'Instant Confirmation'
];

interface PaymentSectionProps {
  selectedItem: any;
  selectedOffer?: any;
  onBack: () => void;
  onPaymentSuccess?: (booking: any) => any;
}

export function PaymentSection({ selectedItem, selectedOffer, onBack, onPaymentSuccess }: PaymentSectionProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  // Calculate final price with offer discount
  const calculateFinalPrice = () => {
    const originalPrice = selectedItem.totalPrice;
    if (!selectedOffer || selectedOffer.isUsed) return originalPrice;

    switch (selectedOffer.type) {
      case 'discount':
        const maxDiscount = selectedOffer.type === 'discount' && selectedOffer.category === 'movie' ? 15 : Infinity;
        const discountAmount = Math.min(originalPrice * selectedOffer.value / 100, maxDiscount);
        return originalPrice - discountAmount;
      case 'free_credit':
        return Math.max(0, originalPrice - selectedOffer.value);
      case 'cashback':
        return originalPrice; // Cashback is credited later
      default:
        return originalPrice;
    }
  };

  const finalPrice = calculateFinalPrice();
  const discount = selectedItem.totalPrice - finalPrice;

  const handlePaymentMethodSelect = (methodId: string) => {
    setSelectedPaymentMethod(methodId);
  };

  const handleProcessPayment = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      
      // Save booking if onPaymentSuccess callback is provided
      if (onPaymentSuccess) {
        const savedBooking = onPaymentSuccess({
          type: selectedItem.type,
          ...(selectedItem.type === 'movie' ? {
            movie: selectedItem.movie,
            details: selectedItem.details
          } : {
            place: selectedItem.place,
            category: selectedItem.category
          }),
          totalPrice: finalPrice // Use final price after discount
        });
        
        // Update the selected item with the saved booking reference
        selectedItem.referenceId = savedBooking.referenceId;
      }
      
      setPaymentComplete(true);
    }, 3000);
  };

  const renderBookingDetails = () => {
    if (selectedItem.type === 'movie') {
      return (
        <div className="space-y-4">
          <div className="flex items-center text-blue-600 mb-3">
            <Ticket className="w-5 h-5 mr-2" />
            <span className="font-semibold">Movie Booking</span>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Movie:</span>
              <div className="font-semibold">{selectedItem.movie.title}</div>
            </div>
            <div>
              <span className="text-gray-600">Cinema:</span>
              <div className="font-semibold">{selectedItem.details.cinema}</div>
            </div>
            <div>
              <span className="text-gray-600">Date & Time:</span>
              <div className="font-semibold">{selectedItem.details.date} at {selectedItem.details.time}</div>
            </div>
            <div>
              <span className="text-gray-600">Seats:</span>
              <div className="font-semibold">{selectedItem.details.seats} seats</div>
            </div>
            <div>
              <span className="text-gray-600">Ticket Type:</span>
              <div className="font-semibold">{selectedItem.details.ticketType}</div>
            </div>
          </div>
          
          {/* Offer Details */}
          {selectedOffer && !selectedOffer.isUsed && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-4">
              <div className="flex items-center text-green-700 mb-2">
                <Gift className="w-4 h-4 mr-2" />
                <span className="font-semibold text-sm">Applied Offer</span>
              </div>
              <div className="text-sm text-green-600">{selectedOffer.title}</div>
            </div>
          )}

          {/* Price Breakdown */}
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal:</span>
              <span>RM {selectedItem.totalPrice.toFixed(2)}</span>
            </div>
            {selectedOffer && !selectedOffer.isUsed && discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>{selectedOffer.title}:</span>
                <span>-RM {discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total Amount:</span>
              <span className="text-[#ffc107]">RM {finalPrice.toFixed(2)}</span>
            </div>
            {selectedOffer && selectedOffer.type === 'cashback' && !selectedOffer.isUsed && (
              <div className="text-xs text-blue-600">
                *RM {selectedOffer.value} cashback will be credited within 24 hours
              </div>
            )}
          </div>
        </div>
      );
    } else {
      return (
        <div className="space-y-4">
          <div className="flex items-center text-green-600 mb-3">
            <MapPin className="w-5 h-5 mr-2" />
            <span className="font-semibold">Trip Booking</span>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Destination:</span>
              <div className="font-semibold">{selectedItem.place.name}</div>
            </div>
            <div>
              <span className="text-gray-600">Location:</span>
              <div className="font-semibold">{selectedItem.place.location}</div>
            </div>
            <div>
              <span className="text-gray-600">Category:</span>
              <div className="font-semibold">{selectedItem.category.title}</div>
            </div>
            <div>
              <span className="text-gray-600">Duration:</span>
              <div className="font-semibold">{selectedItem.place.duration}</div>
            </div>
            <div>
              <span className="text-gray-600">Group Size:</span>
              <div className="font-semibold">{selectedItem.place.groupSize}</div>
            </div>
          </div>

          {/* Offer Details */}
          {selectedOffer && !selectedOffer.isUsed && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-4">
              <div className="flex items-center text-green-700 mb-2">
                <Gift className="w-4 h-4 mr-2" />
                <span className="font-semibold text-sm">Applied Offer</span>
              </div>
              <div className="text-sm text-green-600">{selectedOffer.title}</div>
            </div>
          )}

          {/* Price Breakdown */}
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal:</span>
              <span>RM {selectedItem.totalPrice.toFixed(2)}</span>
            </div>
            {selectedOffer && !selectedOffer.isUsed && discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>{selectedOffer.title}:</span>
                <span>-RM {discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total Amount:</span>
              <span className="text-[#ffc107]">RM {finalPrice.toFixed(2)}</span>
            </div>
            {selectedOffer && selectedOffer.type === 'cashback' && !selectedOffer.isUsed && (
              <div className="text-xs text-blue-600">
                *RM {selectedOffer.value} cashback will be credited within 24 hours
              </div>
            )}
          </div>
        </div>
      );
    }
  };

  if (paymentComplete) {
    return (
      <section className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="bg-white max-w-lg w-full">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Payment Successful!</h3>
            <p className="text-gray-600 mb-6">
              Your {selectedItem.type === 'movie' ? 'movie tickets' : 'trip'} has been booked successfully. 
              You'll receive a confirmation email shortly.
            </p>
            {selectedOffer && selectedOffer.type === 'cashback' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-center text-blue-700 mb-2">
                  <Gift className="w-5 h-5 mr-2" />
                  <span className="font-semibold">Cashback Applied!</span>
                </div>
                <p className="text-sm text-blue-600">
                  RM {selectedOffer.value} will be credited to your account within 24 hours
                </p>
              </div>
            )}
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <p className="text-sm text-gray-600">Booking Reference</p>
              <p className="font-bold text-lg">{selectedItem.referenceId || `TICKTAH-${Math.random().toString(36).substr(2, 9).toUpperCase()}`}</p>
            </div>
            <div className="bg-[#ffc107]/10 p-4 rounded-lg mb-6">
              <p className="text-sm text-gray-700">
                <strong>Total Paid:</strong> RM {finalPrice.toFixed(2)}
              </p>
              {discount > 0 && (
                <p className="text-sm text-green-600">
                  <strong>You Saved:</strong> RM {discount.toFixed(2)}
                </p>
              )}
            </div>
            <Button 
              onClick={() => window.location.reload()}
              className="w-full bg-gradient-to-r from-[#ffc107] to-[#ff9800] text-black font-semibold"
            >
              Book Another Experience
            </Button>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-[#0f2027] to-[#2c5364] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <Button 
              onClick={onBack}
              variant="ghost" 
              className="text-white hover:text-[#ffc107] mr-4 p-1"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h2 className="text-2xl font-bold">Secure Payment - TICKTAH</h2>
          </div>
          <Button 
            onClick={onBack}
            variant="ghost" 
            className="text-white hover:text-[#ffc107] p-1"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Booking Summary */}
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-6">Booking Summary</h3>
              <Card className="bg-gray-50 border">
                <CardContent className="p-6">
                  {renderBookingDetails()}
                </CardContent>
              </Card>
            </div>

            {/* Payment Methods */}
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-6">Payment Method</h3>
              
              <div className="space-y-4 mb-6">
                {paymentMethods.map((method) => {
                  const IconComponent = method.icon;
                  return (
                    <div
                      key={method.id}
                      onClick={() => handlePaymentMethodSelect(method.id)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                        selectedPaymentMethod === method.id 
                          ? 'border-[#ffc107] bg-[#ffc107]/10' 
                          : 'border-gray-200 hover:border-[#ffc107]'
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 ${method.color} bg-gray-100 rounded-lg flex items-center justify-center`}>
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">{method.name}</h4>
                          <p className="text-gray-600 text-sm">{method.description}</p>
                        </div>
                        {selectedPaymentMethod === method.id && (
                          <CheckCircle className="w-6 h-6 text-[#ffc107] ml-auto" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Payment Form */}
              {selectedPaymentMethod && (
                <Card className="border-2 border-[#ffc107]/20">
                  <CardContent className="p-6">
                    {selectedPaymentMethod === 'visa' ? (
                      <div className="space-y-4">
                        <h4 className="font-semibold text-gray-800 mb-4">Card Details</h4>
                        <div>
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="expiry">Expiry Date</Label>
                            <Input id="expiry" placeholder="MM/YY" />
                          </div>
                          <div>
                            <Label htmlFor="cvv">CVV</Label>
                            <Input id="cvv" placeholder="123" />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="cardName">Cardholder Name</Label>
                          <Input id="cardName" placeholder="John Doe" />
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Smartphone className="w-16 h-16 text-green-600 mx-auto mb-4" />
                        <h4 className="font-semibold text-gray-800 mb-2">Touch 'n Go eWallet</h4>
                        <p className="text-gray-600 text-sm mb-4">
                          You'll be redirected to the Touch 'n Go app to complete your payment
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Security Features */}
              <div className="bg-gray-50 rounded-lg p-4 mt-6">
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center text-sm">
                  <Shield className="w-4 h-4 mr-2 text-green-600" />
                  Security Features
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {securityFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                      <span className="text-gray-700 text-xs">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Button */}
              <Button 
                onClick={handleProcessPayment}
                disabled={!selectedPaymentMethod || isProcessing}
                className="w-full bg-gradient-to-r from-[#ffc107] to-[#ff9800] text-black font-semibold py-4 mt-6 disabled:opacity-50"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                    Processing Payment...
                  </div>
                ) : (
                  `Pay RM ${finalPrice.toFixed(2)} Securely`
                )}
              </Button>

              <p className="text-xs text-gray-500 text-center mt-4">
                Protected by 256-bit SSL encryption • Your data is safe with us
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}