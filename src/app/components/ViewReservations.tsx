import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { getReservations, deleteReservation } from '../utils/storage';
import { toast } from 'sonner';
import { ArrowLeft, Search, Trash2, Eye, Calendar } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Reservation, ROOM_RATES } from '../types/reservation';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

export function ViewReservations() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [reservationToDelete, setReservationToDelete] = useState<string | null>(null);
  const [reservations, setReservations] = useState(getReservations());

  const filteredReservations = useMemo(() => {
    if (!searchQuery) return reservations;

    const query = searchQuery.toLowerCase();
    return reservations.filter(
      (r) =>
        r.reservationNumber.toLowerCase().includes(query) ||
        r.guestName.toLowerCase().includes(query) ||
        r.contactNumber.includes(query)
    );
  }, [reservations, searchQuery]);

  const handleDelete = (reservationNumber: string) => {
    setReservationToDelete(reservationNumber);
  };

  const confirmDelete = () => {
    if (reservationToDelete) {
      deleteReservation(reservationToDelete);
      setReservations(getReservations());
      toast.success('Reservation deleted successfully');
      setReservationToDelete(null);
      setSelectedReservation(null);
    }
  };

  const calculateNights = (checkIn: string, checkOut: string) => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  };

  const getStatusBadge = (checkIn: string, checkOut: string) => {
    const today = new Date().toISOString().split('T')[0];
    
    if (checkOut < today) {
      return <Badge variant="secondary">Completed</Badge>;
    } else if (checkIn <= today && checkOut >= today) {
      return <Badge className="bg-green-500">Active</Badge>;
    } else {
      return <Badge className="bg-blue-500">Upcoming</Badge>;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>View Reservations</CardTitle>
            <CardDescription>
              Search and view all reservation details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by reservation number, guest name, or contact..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Results Count */}
            <div className="text-sm text-gray-600">
              Showing {filteredReservations.length} of {reservations.length} reservations
            </div>

            {/* Table */}
            {filteredReservations.length > 0 ? (
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reservation #</TableHead>
                      <TableHead>Guest Name</TableHead>
                      <TableHead>Room Type</TableHead>
                      <TableHead>Check-in</TableHead>
                      <TableHead>Check-out</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReservations.map((reservation) => (
                      <TableRow key={reservation.id}>
                        <TableCell className="font-medium">
                          {reservation.reservationNumber}
                        </TableCell>
                        <TableCell>{reservation.guestName}</TableCell>
                        <TableCell>{reservation.roomType}</TableCell>
                        <TableCell>
                          {new Date(reservation.checkInDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          {new Date(reservation.checkOutDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(reservation.checkInDate, reservation.checkOutDate)}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedReservation(reservation)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(reservation.reservationNumber)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p>No reservations found</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => navigate('/add-reservation')}
                >
                  Add New Reservation
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Reservation Details Dialog */}
      <Dialog open={!!selectedReservation} onOpenChange={() => setSelectedReservation(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Reservation Details</DialogTitle>
            <DialogDescription>
              Complete information for reservation {selectedReservation?.reservationNumber}
            </DialogDescription>
          </DialogHeader>
          {selectedReservation && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Reservation Number</p>
                  <p className="mt-1 font-semibold">{selectedReservation.reservationNumber}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <div className="mt-1">
                    {getStatusBadge(selectedReservation.checkInDate, selectedReservation.checkOutDate)}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Guest Name</p>
                  <p className="mt-1">{selectedReservation.guestName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Contact Number</p>
                  <p className="mt-1">{selectedReservation.contactNumber}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-gray-500">Address</p>
                  <p className="mt-1">{selectedReservation.address}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Room Type</p>
                  <p className="mt-1">{selectedReservation.roomType}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Number of Guests</p>
                  <p className="mt-1">{selectedReservation.numberOfGuests}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Check-in Date</p>
                  <p className="mt-1">
                    {new Date(selectedReservation.checkInDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Check-out Date</p>
                  <p className="mt-1">
                    {new Date(selectedReservation.checkOutDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Nights</p>
                  <p className="mt-1">
                    {calculateNights(selectedReservation.checkInDate, selectedReservation.checkOutDate)} nights
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Rate per Night</p>
                  <p className="mt-1">LKR {ROOM_RATES[selectedReservation.roomType].toLocaleString()}</p>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-500">Total Amount</p>
                  <p className="text-2xl font-bold text-blue-600">
                    LKR{' '}
                    {(
                      calculateNights(selectedReservation.checkInDate, selectedReservation.checkOutDate) *
                      ROOM_RATES[selectedReservation.roomType]
                    ).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    navigate('/calculate-bill');
                    setSelectedReservation(null);
                  }}
                >
                  View Bill
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handleDelete(selectedReservation.reservationNumber)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!reservationToDelete} onOpenChange={() => setReservationToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Reservation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this reservation? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Layout>
  );
}
