import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { getReservationByNumber } from '../utils/storage';
import { toast } from 'sonner';
import { ArrowLeft, Search, Printer, Download } from 'lucide-react';
import { Reservation, ROOM_RATES } from '../types/reservation';
import { Separator } from './ui/separator';

export function CalculateBill() {
  const navigate = useNavigate();
  const [reservationNumber, setReservationNumber] = useState('');
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const billRef = useRef<HTMLDivElement>(null);

  const handleSearch = () => {
    if (!reservationNumber.trim()) {
      toast.error('Please enter a reservation number');
      return;
    }

    const found = getReservationByNumber(reservationNumber.trim());
    if (found) {
      setReservation(found);
      toast.success('Reservation found');
    } else {
      toast.error('Reservation not found');
      setReservation(null);
    }
  };

  const calculateNights = () => {
    if (!reservation) return 0;
    const checkIn = new Date(reservation.checkInDate);
    const checkOut = new Date(reservation.checkOutDate);
    return Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = () => {
    if (!reservation) return 0;
    const nights = calculateNights();
    const roomRate = ROOM_RATES[reservation.roomType];
    return nights * roomRate;
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (!reservation) return;
    
    const billContent = `
OCEAN VIEW RESORT - GALLE, SRI LANKA
=======================================
              INVOICE
=======================================

Reservation Number: ${reservation.reservationNumber}
Date: ${new Date().toLocaleDateString()}

GUEST INFORMATION
-----------------
Name: ${reservation.guestName}
Address: ${reservation.address}
Contact: ${reservation.contactNumber}

RESERVATION DETAILS
-------------------
Room Type: ${reservation.roomType}
Number of Guests: ${reservation.numberOfGuests}
Check-in Date: ${new Date(reservation.checkInDate).toLocaleDateString()}
Check-out Date: ${new Date(reservation.checkOutDate).toLocaleDateString()}

BILLING DETAILS
---------------
Number of Nights: ${calculateNights()}
Rate per Night: LKR ${ROOM_RATES[reservation.roomType].toLocaleString()}

Subtotal: LKR ${calculateTotal().toLocaleString()}
Tax (0%): LKR 0
Service Charge (0%): LKR 0
---------------------------------------
TOTAL AMOUNT: LKR ${calculateTotal().toLocaleString()}

=======================================
Thank you for choosing Ocean View Resort!
    `;

    const blob = new Blob([billContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${reservation.reservationNumber}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Bill downloaded successfully');
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Calculate & Print Bill</CardTitle>
            <CardDescription>
              Generate billing information for a reservation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Search Section */}
            <div className="flex gap-3">
              <div className="flex-1">
                <Label htmlFor="reservationSearch">Reservation Number</Label>
                <Input
                  id="reservationSearch"
                  placeholder="Enter reservation number (e.g., OVR12345678901)"
                  value={reservationNumber}
                  onChange={(e) => setReservationNumber(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <div className="flex items-end">
                <Button onClick={handleSearch}>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>
            </div>

            {/* Bill Display */}
            {reservation && (
              <div className="space-y-6">
                <Separator />

                <div ref={billRef} className="space-y-6 print:p-8">
                  {/* Header */}
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900">Ocean View Resort</h2>
                    <p className="text-gray-600">Galle, Sri Lanka</p>
                    <p className="text-sm text-gray-500 mt-1">+94 91 234 5678 | info@oceanviewresort.lk</p>
                    <div className="mt-4 pt-4 border-t">
                      <h3 className="text-xl font-semibold">INVOICE</h3>
                    </div>
                  </div>

                  {/* Bill Info */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Invoice Number</p>
                      <p className="mt-1 font-semibold">{reservation.reservationNumber}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-500">Date</p>
                      <p className="mt-1">{new Date().toLocaleDateString()}</p>
                    </div>
                  </div>

                  <Separator />

                  {/* Guest Information */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Guest Information</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Name:</span> {reservation.guestName}</p>
                      <p><span className="font-medium">Address:</span> {reservation.address}</p>
                      <p><span className="font-medium">Contact:</span> {reservation.contactNumber}</p>
                    </div>
                  </div>

                  <Separator />

                  {/* Reservation Details */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Reservation Details</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Room Type:</span> {reservation.roomType}</p>
                      <p><span className="font-medium">Number of Guests:</span> {reservation.numberOfGuests}</p>
                      <p>
                        <span className="font-medium">Check-in:</span>{' '}
                        {new Date(reservation.checkInDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                      <p>
                        <span className="font-medium">Check-out:</span>{' '}
                        {new Date(reservation.checkOutDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>

                  <Separator />

                  {/* Billing Details */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Billing Details</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Number of Nights</span>
                        <span className="font-medium">{calculateNights()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Rate per Night</span>
                        <span className="font-medium">LKR {ROOM_RATES[reservation.roomType].toLocaleString()}</span>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="font-medium">LKR {calculateTotal().toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Tax (0%)</span>
                        <span>LKR 0</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Service Charge (0%)</span>
                        <span>LKR 0</span>
                      </div>
                      
                      <Separator className="my-4" />
                      
                      <div className="flex justify-between text-lg font-bold">
                        <span>TOTAL AMOUNT</span>
                        <span className="text-blue-600">LKR {calculateTotal().toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="pt-8 border-t text-center text-sm text-gray-600">
                    <p>Thank you for choosing Ocean View Resort!</p>
                    <p className="mt-1">We hope to see you again soon.</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 print:hidden">
                  <Button onClick={handlePrint} className="flex-1">
                    <Printer className="w-4 h-4 mr-2" />
                    Print Bill
                  </Button>
                  <Button onClick={handleDownload} variant="outline" className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          ${billRef.current ? '#bill-content' : ''}, ${billRef.current ? '#bill-content *' : ''} {
            visibility: visible;
          }
        }
      `}</style>
    </Layout>
  );
}
