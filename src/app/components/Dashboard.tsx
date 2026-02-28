import { useNavigate } from 'react-router';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import {
  Plus,
  Search,
  Calculator,
  HelpCircle,
  BarChart3,
  Users,
  Calendar,
  DollarSign,
} from 'lucide-react';
import { getReservations } from '../utils/storage';
import { useMemo } from 'react';
import { ROOM_RATES } from '../types/reservation';

export function Dashboard() {
  const navigate = useNavigate();
  const reservations = getReservations();

  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const currentGuests = reservations.filter(
      r => r.checkInDate <= today && r.checkOutDate >= today
    ).length;

    const totalRevenue = reservations.reduce((sum, r) => {
      const checkIn = new Date(r.checkInDate);
      const checkOut = new Date(r.checkOutDate);
      const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
      return sum + (nights * ROOM_RATES[r.roomType]);
    }, 0);

    const upcomingReservations = reservations.filter(
      r => r.checkInDate > today
    ).length;

    return {
      totalReservations: reservations.length,
      currentGuests,
      totalRevenue,
      upcomingReservations,
    };
  }, [reservations]);

  const menuItems = [
    {
      title: 'Add New Reservation',
      description: 'Register a new guest and create a booking',
      icon: Plus,
      path: '/add-reservation',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'View Reservations',
      description: 'Search and view all reservation details',
      icon: Search,
      path: '/view-reservations',
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Calculate Bill',
      description: 'Generate and print guest billing information',
      icon: Calculator,
      path: '/calculate-bill',
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Help & Guide',
      description: 'System usage instructions for staff members',
      icon: HelpCircle,
      path: '/help',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600 mt-1">
            Welcome to Ocean View Resort Management System
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Reservations
              </CardTitle>
              <Calendar className="w-4 h-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {stats.totalReservations}
              </div>
              <p className="text-xs text-gray-500 mt-1">All time bookings</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Current Guests
              </CardTitle>
              <Users className="w-4 h-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {stats.currentGuests}
              </div>
              <p className="text-xs text-gray-500 mt-1">Checked in today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Revenue
              </CardTitle>
              <DollarSign className="w-4 h-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                LKR {stats.totalRevenue.toLocaleString()}
              </div>
              <p className="text-xs text-gray-500 mt-1">All bookings</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Upcoming Bookings
              </CardTitle>
              <BarChart3 className="w-4 h-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {stats.upcomingReservations}
              </div>
              <p className="text-xs text-gray-500 mt-1">Future check-ins</p>
            </CardContent>
          </Card>
        </div>

        {/* Menu Cards */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {menuItems.map((item) => (
              <Card
                key={item.path}
                className="hover:shadow-lg transition-shadow cursor-pointer group"
                onClick={() => navigate(item.path)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </CardTitle>
                      <CardDescription className="mt-2">
                        {item.description}
                      </CardDescription>
                    </div>
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${item.color}`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full justify-start">
                    Open →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
