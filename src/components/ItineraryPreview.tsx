import { ArrowLeft, Download, Plane, Hotel, Car, Calendar, Users } from 'lucide-react';
import { FullItinerary } from '../types/itinerary';
import logo from "../images/Frame 206.png";

interface Props {
  data: FullItinerary;
  onBack: () => void;
}

export default function ItineraryPreview({ data, onBack }: Props) {
  const handleDownloadPDF = () => {
    window.print();
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 no-print">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Edit
        </button>
        <button
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg hover:from-blue-700 hover:to-violet-700 transition-all shadow-lg"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden print-full-width">
        <div className="text-center py-8 bg-white border-b border-slate-200">
          <div className="flex items-center justify-center gap-3 mb-2">
           <img src={logo} ></img>
          </div>
        </div>

       <div
  className="text-white py-12 px-8 text-center"
  style={{ background: "linear-gradient(90deg, #4BA1EB 0%, #936FE0 100%)" }}
>
          <h2 className="text-4xl font-bold mb-2">Hi, {data.itinerary.traveler_name}!</h2>
          <h3 className="text-3xl font-semibold mb-4">{data.itinerary.trip_title}</h3>
          <p className="text-2xl font-medium mb-6">
            {data.itinerary.total_days} Days {data.itinerary.total_nights} Nights
          </p>
          <div className="flex items-center justify-center gap-8 text-lg">
            <div className="flex items-center gap-2">
              <Plane className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2">
              <Hotel className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2">
              <Car className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 mb-8">
            <div className="grid grid-cols-5 gap-4 text-center">
              <div>
                <p className="text-sm font-semibold text-slate-700 mb-1">Departure From:</p>
                <p className="text-slate-900">{data.itinerary.departure_from}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700 mb-1">Departure:</p>
                <p className="text-slate-900">{data.itinerary.departure_date}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700 mb-1">Arrival:</p>
                <p className="text-slate-900">{data.itinerary.arrival_date}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700 mb-1">Destination:</p>
                <p className="text-slate-900">{data.itinerary.destination}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700 mb-1">No. Of Travellers:</p>
                <p className="text-slate-900">{data.itinerary.number_of_travelers}</p>
              </div>
            </div>
          </div>

          <div className="space-y-8 mb-12">
            {data.days.map((day, index) => (
              <div key={index} className="flex gap-6 pb-8 border-b border-slate-200 last:border-0">
                <div className="flex-shrink-0 w-24 bg-gradient-to-b from-violet-700 to-violet-900 text-white rounded-full flex items-center justify-center">
                  <p className="text-lg font-bold writing-mode-vertical">Day {day.day_number}</p>
                </div>

                <div className="flex-shrink-0">
                  {day.image_url ? (
                    <img
                      src={day.image_url}
                      alt={day.title}
                      className="w-48 h-48 object-cover rounded-full border-4 border-slate-200"
                    />
                  ) : (
                    <div className="w-48 h-48 bg-slate-200 rounded-full flex items-center justify-center">
                      <Plane className="w-12 h-12 text-slate-400" />
                    </div>
                  )}
                  <p className="text-center font-bold text-slate-900 mt-3">{formatDate(day.date)}</p>
                  <p className="text-center text-sm text-slate-600 mt-1">{day.title}</p>
                </div>

                <div className="flex-1">
                  <div className="relative pl-8 space-y-6">
                    <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-blue-300"></div>

                    {day.morning_activities.length > 0 && (
                      <div className="relative">
                        <div className="absolute -left-5 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                        <h4 className="font-bold text-slate-900 mb-2">Morning</h4>
                        <ul className="space-y-1 text-slate-700">
                          {day.morning_activities.map((activity, i) => (
                            <li key={i} className="text-sm">• {activity}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {day.afternoon_activities.length > 0 && (
                      <div className="relative">
                        <div className="absolute -left-5 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                        <h4 className="font-bold text-slate-900 mb-2">Afternoon</h4>
                        <ul className="space-y-1 text-slate-700">
                          {day.afternoon_activities.map((activity, i) => (
                            <li key={i} className="text-sm">• {activity}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {day.evening_activities.length > 0 && (
                      <div className="relative">
                        <div className="absolute -left-5 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                        <h4 className="font-bold text-slate-900 mb-2">Evening</h4>
                        <ul className="space-y-1 text-slate-700">
                          {day.evening_activities.map((activity, i) => (
                            <li key={i} className="text-sm">• {activity}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {data.flights.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Flight <span className="text-violet-600">Summary</span>
              </h3>
              <div className="space-y-3">
                {data.flights.map((flight, index) => (
                  <div key={index} className="flex items-center bg-violet-50 border border-violet-200 rounded-lg p-4">
                    <div className="bg-violet-100 px-4 py-2 rounded-lg mr-4 min-w-32">
                      <p className="font-semibold text-slate-900">{flight.flight_date}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-900">
                        <span className="font-bold">{flight.airline} ({flight.flight_number})</span> {flight.route}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.hotels.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Hotel <span className="text-violet-600">Bookings</span>
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-violet-700 text-white">
                      <th className="px-6 py-3 text-left font-semibold rounded-tl-lg">City</th>
                      <th className="px-6 py-3 text-left font-semibold">Check In</th>
                      <th className="px-6 py-3 text-left font-semibold">Check Out</th>
                      <th className="px-6 py-3 text-left font-semibold">Nights</th>
                      <th className="px-6 py-3 text-left font-semibold rounded-tr-lg">Hotel Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.hotels.map((hotel, index) => (
                      <tr key={index} className="bg-violet-50 border-b border-violet-100 last:border-0">
                        <td className="px-6 py-4 text-slate-900">{hotel.city}</td>
                        <td className="px-6 py-4 text-slate-900">{formatDate(hotel.check_in)}</td>
                        <td className="px-6 py-4 text-slate-900">{formatDate(hotel.check_out)}</td>
                        <td className="px-6 py-4 text-slate-900">{hotel.nights}</td>
                        <td className="px-6 py-4 text-slate-900">{hotel.hotel_name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {data.installments.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Payment <span className="text-violet-600">Plan</span>
              </h3>
              <div className="mb-4">
                <div className="flex items-center bg-violet-50 border border-violet-200 rounded-lg p-4 mb-2">
                  <div className="bg-violet-100 px-4 py-2 rounded-lg mr-4 min-w-32">
                    <p className="font-semibold text-slate-900">Total Amount</p>
                  </div>
                  <p className="text-slate-900">
                    ₹ {data.itinerary.total_amount.toLocaleString()} For {data.installments.length} Pax (Inclusive Of GST)
                  </p>
                </div>
                <div className="flex items-center bg-violet-50 border border-violet-200 rounded-lg p-4">
                  <div className="bg-violet-100 px-4 py-2 rounded-lg mr-4 min-w-32">
                    <p className="font-semibold text-slate-900">TCS</p>
                  </div>
                  <p className="text-slate-900">{data.itinerary.tcs_collected ? 'Collected' : 'Not Collected'}</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-violet-700 text-white">
                      <th className="px-6 py-3 text-left font-semibold rounded-tl-lg">Installment</th>
                      <th className="px-6 py-3 text-left font-semibold">Amount</th>
                      <th className="px-6 py-3 text-left font-semibold rounded-tr-lg">Due Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.installments.map((installment, index) => (
                      <tr key={index} className="bg-violet-50 border-b border-violet-100 last:border-0">
                        <td className="px-6 py-4 text-slate-900">Installment {installment.installment_number}</td>
                        <td className="px-6 py-4 text-slate-900">₹{installment.amount.toLocaleString()}</td>
                        <td className="px-6 py-4 text-slate-900">{installment.due_date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {data.itinerary.visa_type && (
            <div className="mb-8 bg-slate-50 border border-slate-200 rounded-lg p-6">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Visa <span className="text-violet-600">Details</span>
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-1">Visa Type:</p>
                  <p className="text-slate-900">{data.itinerary.visa_type}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-1">Validity:</p>
                  <p className="text-slate-900">{data.itinerary.visa_validity}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-1">Processing Date:</p>
                  <p className="text-slate-900">{data.itinerary.visa_processing_date}</p>
                </div>
              </div>
            </div>
          )}

          {data.activities.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Activity <span className="text-violet-600">Table</span>
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-violet-700 text-white">
                      <th className="px-6 py-3 text-left font-semibold rounded-tl-lg">City</th>
                      <th className="px-6 py-3 text-left font-semibold">Activity</th>
                      <th className="px-6 py-3 text-left font-semibold">Type</th>
                      <th className="px-6 py-3 text-left font-semibold rounded-tr-lg">Time Required</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.activities.map((activity, index) => (
                      <tr key={index} className="bg-violet-50 border-b border-violet-100 last:border-0">
                        <td className="px-6 py-4 text-slate-900">{activity.city}</td>
                        <td className="px-6 py-4 text-slate-900">{activity.activity}</td>
                        <td className="px-6 py-4 text-slate-900">{activity.type}</td>
                        <td className="px-6 py-4 text-slate-900">{activity.time_required}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {data.notes.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Important <span className="text-violet-600">Notes</span>
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-violet-700 text-white">
                      <th className="px-6 py-3 text-left font-semibold rounded-tl-lg">Point</th>
                      <th className="px-6 py-3 text-left font-semibold rounded-tr-lg">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.notes.map((note, index) => (
                      <tr key={index} className="bg-violet-50 border-b border-violet-100 last:border-0">
                        <td className="px-6 py-4 text-slate-900">{note.point}</td>
                        <td className="px-6 py-4 text-slate-900">{note.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {data.inclusions.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Inclusion <span className="text-violet-600">Summary</span>
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-violet-700 text-white">
                      <th className="px-6 py-3 text-left font-semibold rounded-tl-lg">Category</th>
                      <th className="px-6 py-3 text-left font-semibold">Count</th>
                      <th className="px-6 py-3 text-left font-semibold">Details</th>
                      <th className="px-6 py-3 text-left font-semibold rounded-tr-lg">Status / Comments</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.inclusions.map((inclusion, index) => (
                      <tr key={index} className="bg-violet-50 border-b border-violet-100 last:border-0">
                        <td className="px-6 py-4 text-slate-900">{inclusion.category}</td>
                        <td className="px-6 py-4 text-slate-900">{inclusion.count}</td>
                        <td className="px-6 py-4 text-slate-900">{inclusion.details}</td>
                        <td className="px-6 py-4 text-slate-900">{inclusion.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="text-center py-12 border-t border-slate-200">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">PLAN.PACK.GO!</h2>
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-lg font-semibold rounded-full hover:from-blue-700 hover:to-violet-700 transition-all shadow-lg">
              Book Now
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          .print-full-width {
            box-shadow: none !important;
            border: none !important;
          }
          body {
            margin: 0;
            padding: 0;
          }
          @page {
            margin: 0.5cm;
          }
        }
        .writing-mode-vertical {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
      `}</style>
    </div>
  );
}
