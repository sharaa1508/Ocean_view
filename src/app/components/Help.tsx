import { useNavigate } from 'react-router';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import {
  ArrowLeft,
  Plus,
  Search,
  Calculator,
  Lock,
  CheckCircle,
  AlertCircle,
  Info,
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export function Help() {
  const navigate = useNavigate();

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
            <CardTitle>Help & User Guide</CardTitle>
            <CardDescription>
              System usage instructions for staff members
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Overview */}
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Welcome to Ocean View Resort Management System</AlertTitle>
              <AlertDescription>
                This system helps you manage room reservations efficiently. Follow the instructions
                below to learn how to use each feature.
              </AlertDescription>
            </Alert>

            {/* Getting Started */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-600" />
                Getting Started
              </h3>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3 text-sm">
                <div>
                  <p className="font-medium">1. Login to the System</p>
                  <p className="text-gray-600 mt-1">
                    Use your assigned username and password to access the system. Default credentials
                    are provided for demo purposes.
                  </p>
                  <ul className="mt-2 ml-4 space-y-1 text-gray-600">
                    <li>• <strong>Admin:</strong> username: admin, password: admin123</li>
                    <li>• <strong>Staff:</strong> username: staff, password: staff123</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium">2. Navigate to Dashboard</p>
                  <p className="text-gray-600 mt-1">
                    After successful login, you'll be redirected to the main dashboard where you can
                    access all features and view statistics.
                  </p>
                </div>
              </div>
            </div>

            {/* Features Guide */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Feature Guides</h3>
              <Accordion type="single" collapsible className="w-full">
                {/* Add Reservation */}
                <AccordionItem value="add-reservation">
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      <Plus className="w-4 h-4 text-blue-600" />
                      <span>Add New Reservation</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 text-sm">
                      <p className="font-medium">How to create a new reservation:</p>
                      <ol className="ml-4 space-y-2">
                        <li>1. Click on "Add New Reservation" from the dashboard</li>
                        <li>2. The system will auto-generate a unique reservation number</li>
                        <li>3. Fill in all required guest details:
                          <ul className="ml-4 mt-1 space-y-1">
                            <li>• Guest full name</li>
                            <li>• Complete address</li>
                            <li>• Contact number</li>
                            <li>• Number of guests</li>
                          </ul>
                        </li>
                        <li>4. Select the room type from the dropdown menu:
                          <ul className="ml-4 mt-1 space-y-1">
                            <li>• Standard - LKR 5,000/night</li>
                            <li>• Deluxe - LKR 8,000/night</li>
                            <li>• Suite - LKR 12,000/night</li>
                            <li>• Ocean View - LKR 15,000/night</li>
                          </ul>
                        </li>
                        <li>5. Select check-in and check-out dates</li>
                        <li>6. Click "Create Reservation" to save</li>
                      </ol>
                      <Alert className="mt-4">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          <strong>Note:</strong> Make sure check-out date is after check-in date. The
                          system will validate this automatically.
                        </AlertDescription>
                      </Alert>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* View Reservations */}
                <AccordionItem value="view-reservations">
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-green-600" />
                      <span>View & Search Reservations</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 text-sm">
                      <p className="font-medium">How to view and manage reservations:</p>
                      <ol className="ml-4 space-y-2">
                        <li>1. Click on "View Reservations" from the dashboard</li>
                        <li>2. All reservations will be displayed in a table format</li>
                        <li>3. Use the search bar to find specific reservations by:
                          <ul className="ml-4 mt-1 space-y-1">
                            <li>• Reservation number</li>
                            <li>• Guest name</li>
                            <li>• Contact number</li>
                          </ul>
                        </li>
                        <li>4. View reservation status badges:
                          <ul className="ml-4 mt-1 space-y-1">
                            <li>• <strong>Active:</strong> Guest is currently staying</li>
                            <li>• <strong>Upcoming:</strong> Reservation is in the future</li>
                            <li>• <strong>Completed:</strong> Guest has checked out</li>
                          </ul>
                        </li>
                        <li>5. Click the eye icon to view complete reservation details</li>
                        <li>6. Click the trash icon to delete a reservation</li>
                      </ol>
                      <Alert className="mt-4">
                        <CheckCircle className="h-4 w-4" />
                        <AlertDescription>
                          <strong>Tip:</strong> You can view detailed billing information directly from
                          the reservation details dialog.
                        </AlertDescription>
                      </Alert>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Calculate Bill */}
                <AccordionItem value="calculate-bill">
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-purple-600" />
                      <span>Calculate & Print Bill</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 text-sm">
                      <p className="font-medium">How to generate guest bills:</p>
                      <ol className="ml-4 space-y-2">
                        <li>1. Click on "Calculate Bill" from the dashboard</li>
                        <li>2. Enter the reservation number in the search field</li>
                        <li>3. Click "Search" or press Enter</li>
                        <li>4. The complete bill will be displayed with:
                          <ul className="ml-4 mt-1 space-y-1">
                            <li>• Guest information</li>
                            <li>• Reservation details</li>
                            <li>• Number of nights stayed</li>
                            <li>• Room rate per night</li>
                            <li>• Total amount calculation</li>
                          </ul>
                        </li>
                        <li>5. Click "Print Bill" to print the invoice</li>
                        <li>6. Click "Download" to save the bill as a text file</li>
                      </ol>
                      <Alert className="mt-4">
                        <Info className="h-4 w-4" />
                        <AlertDescription>
                          <strong>Calculation:</strong> Total Amount = Number of Nights × Room Rate per Night
                        </AlertDescription>
                      </Alert>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Room Rates Reference */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Room Rates Reference</h3>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left p-3 font-semibold">Room Type</th>
                      <th className="text-right p-3 font-semibold">Rate (per night)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="p-3">Standard Room</td>
                      <td className="p-3 text-right font-medium">LKR 5,000</td>
                    </tr>
                    <tr>
                      <td className="p-3">Deluxe Room</td>
                      <td className="p-3 text-right font-medium">LKR 8,000</td>
                    </tr>
                    <tr>
                      <td className="p-3">Suite</td>
                      <td className="p-3 text-right font-medium">LKR 12,000</td>
                    </tr>
                    <tr>
                      <td className="p-3">Ocean View Suite</td>
                      <td className="p-3 text-right font-medium">LKR 15,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Best Practices */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Best Practices</h3>
              <div className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Double-check guest information</p>
                    <p className="text-gray-600">
                      Verify all contact details and dates before creating a reservation
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Keep reservation numbers safe</p>
                    <p className="text-gray-600">
                      Share the reservation number with guests for future reference
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Regular system checks</p>
                    <p className="text-gray-600">
                      Review the dashboard regularly to track current and upcoming reservations
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Print bills for records</p>
                    <p className="text-gray-600">
                      Keep physical or digital copies of invoices for accounting purposes
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Support */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Need Additional Help?</h4>
              <p className="text-sm text-gray-600">
                For technical support or questions about the system, please contact the IT department
                at: <strong>support@oceanviewresort.lk</strong>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
