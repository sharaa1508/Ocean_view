import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { addReservation, generateReservationNumber } from '../utils/storage';
import { toast } from 'sonner';
import { ArrowLeft, Save, RefreshCw } from 'lucide-react';
import { Reservation } from '../types/reservation';

export function AddReservation() {
  const navigate = useNavigate();
  const [reservationNumber, setReservationNumber] = useState(generateReservationNumber());
  const [formData, setFormData] = useState({
    guestName: '',
    address: '',
    contactNumber: '',
    roomType: '',
    checkInDate: '',
    checkOutDate: '',
    numberOfGuests: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.roomType) {
      toast.error('Please select a room type');
      return;
    }

    const checkIn = new Date(formData.checkInDate);
    const checkOut = new Date(formData.checkOutDate);

    if (checkOut <= checkIn) {
      toast.error('Check-out date must be after check-in date');
      return;
    }

    const reservation: Reservation = {
      id: Date.now().toString(),
      reservationNumber,
      guestName: formData.guestName,
      address: formData.address,
      contactNumber: formData.contactNumber,
      roomType: formData.roomType as any,
      checkInDate: formData.checkInDate,
      checkOutDate: formData.checkOutDate,
      numberOfGuests: parseInt(formData.numberOfGuests),
      createdAt: new Date().toISOString(),
    };

    addReservation(reservation);
    toast.success(`Reservation ${reservationNumber} created successfully!`);
    navigate('/view-reservations');
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerateNewNumber = () => {
    setReservationNumber(generateReservationNumber());
    toast.success('New reservation number generated');
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Add New Reservation</CardTitle>
            <CardDescription>
              Register a new guest and create a room reservation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Reservation Number */}
              <div className="space-y-2">
                <Label htmlFor="reservationNumber">Reservation Number</Label>
                <div className="flex gap-2">
                  <Input
                    id="reservationNumber"
                    value={reservationNumber}
                    readOnly
                    className="bg-gray-50"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleGenerateNewNumber}
                  >
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500">
                  Auto-generated unique reservation number
                </p>
              </div>

              {/* Guest Name */}
              <div className="space-y-2">
                <Label htmlFor="guestName">Guest Name *</Label>
                <Input
                  id="guestName"
                  placeholder="Enter guest full name"
                  value={formData.guestName}
                  onChange={(e) => handleChange('guestName', e.target.value)}
                  required
                />
              </div>

              {/* Address */}
              <div className="space-y-2">
                <Label htmlFor="address">Address *</Label>
                <Textarea
                  id="address"
                  placeholder="Enter guest address"
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  required
                  rows={3}
                />
              </div>

              {/* Contact Number */}
              <div className="space-y-2">
                <Label htmlFor="contactNumber">Contact Number *</Label>
                <Input
                  id="contactNumber"
                  type="tel"
                  placeholder="Enter contact number"
                  value={formData.contactNumber}
                  onChange={(e) => handleChange('contactNumber', e.target.value)}
                  required
                />
              </div>

              {/* Room Type */}
              <div className="space-y-2">
                <Label htmlFor="roomType">Room Type *</Label>
                <Select
                  value={formData.roomType}
                  onValueChange={(value) => handleChange('roomType', value)}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select room type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Standard">Standard - LKR 5,000/night</SelectItem>
                    <SelectItem value="Deluxe">Deluxe - LKR 8,000/night</SelectItem>
                    <SelectItem value="Suite">Suite - LKR 12,000/night</SelectItem>
                    <SelectItem value="Ocean View">Ocean View - LKR 15,000/night</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Number of Guests */}
              <div className="space-y-2">
                <Label htmlFor="numberOfGuests">Number of Guests *</Label>
                <Input
                  id="numberOfGuests"
                  type="number"
                  min="1"
                  placeholder="Enter number of guests"
                  value={formData.numberOfGuests}
                  onChange={(e) => handleChange('numberOfGuests', e.target.value)}
                  required
                />
              </div>

              {/* Check-in Date */}
              <div className="space-y-2">
                <Label htmlFor="checkInDate">Check-in Date *</Label>
                <Input
                  id="checkInDate"
                  type="date"
                  value={formData.checkInDate}
                  onChange={(e) => handleChange('checkInDate', e.target.value)}
                  required
                />
              </div>

              {/* Check-out Date */}
              <div className="space-y-2">
                <Label htmlFor="checkOutDate">Check-out Date *</Label>
                <Input
                  id="checkOutDate"
                  type="date"
                  value={formData.checkOutDate}
                  onChange={(e) => handleChange('checkOutDate', e.target.value)}
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  <Save className="w-4 h-4 mr-2" />
                  Create Reservation
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/dashboard')}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
