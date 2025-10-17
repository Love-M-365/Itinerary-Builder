export interface Itinerary {
  id?: string;
  trip_title: string;
  traveler_name: string;
  destination: string;
  total_days: number;
  total_nights: number;
  departure_from: string;
  departure_date: string;
  arrival_date: string;
  number_of_travelers: number;
  total_amount: number;
  tcs_collected: boolean;
  visa_type: string;
  visa_validity: string;
  visa_processing_date: string;
}

export interface ItineraryDay {
  id?: string;
  itinerary_id?: string;
  day_number: number;
  date: string;
  title: string;
  description: string;
  image_url: string;
  morning_activities: string[];
  afternoon_activities: string[];
  evening_activities: string[];
}

export interface Flight {
  id?: string;
  itinerary_id?: string;
  flight_date: string;
  airline: string;
  flight_number: string;
  route: string;
}

export interface Hotel {
  id?: string;
  itinerary_id?: string;
  city: string;
  hotel_name: string;
  check_in: string;
  check_out: string;
  nights: number;
}

export interface PaymentInstallment {
  id?: string;
  itinerary_id?: string;
  installment_number: number;
  amount: number;
  due_date: string;
}

export interface Inclusion {
  id?: string;
  itinerary_id?: string;
  category: string;
  count: number;
  details: string;
  status: string;
}

export interface Exclusion {
  id?: string;
  itinerary_id?: string;
  item: string;
}

export interface ImportantNote {
  id?: string;
  itinerary_id?: string;
  point: string;
  details: string;
}

export interface Activity {
  id?: string;
  itinerary_id?: string;
  city: string;
  activity: string;
  type: string;
  time_required: string;
}

export interface FullItinerary {
  itinerary: Itinerary;
  days: ItineraryDay[];
  flights: Flight[];
  hotels: Hotel[];
  installments: PaymentInstallment[];
  inclusions: Inclusion[];
  exclusions: Exclusion[];
  notes: ImportantNote[];
  activities: Activity[];
}
