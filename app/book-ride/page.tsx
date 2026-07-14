'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight, MapPin, Calendar, Clock, User, Search, MapPinned, LocateFixed, Home, Briefcase, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatCurrency, calculateETA, getVehiclePrice, formatDistanceInKm, formatTime } from '@/lib/utils';

// Dynamically import the Map component to avoid SSR issues
const Map = dynamic(() => import('@/components/book-ride/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-xl bg-swiggy-lightgray dark:bg-swiggy-dark/40 animate-pulse flex items-center justify-center">
      <p className="text-swiggy-dark/50 dark:text-white/50">Loading map...</p>
    </div>
  ),
});

// Sample data for ride options
const vehicleOptions = [
  {
    id: 'bike',
    name: 'Bike',
    description: 'Fastest',
    image: '/images/bike.png',
    icon: '🏍️',
    capacity: 1,
    basePrice: 20,
  },
  {
    id: 'auto',
    name: 'Auto',
    description: 'Economic',
    image: '/images/auto.png',
    icon: '🛺',
    capacity: 3,
    basePrice: 30,
  },
  {
    id: 'mini',
    name: 'Mini',
    description: 'Compact',
    image: '/images/mini.png',
    icon: '🚗',
    capacity: 4,
    basePrice: 40,
  },
  {
    id: 'sedan',
    name: 'Sedan',
    description: 'Comfort',
    image: '/images/sedan.png',
    icon: '🚘',
    capacity: 4,
    basePrice: 60,
  },
  {
    id: 'suv',
    name: 'SUV',
    description: 'Spacious',
    image: '/images/suv.png',
    icon: '🚙',
    capacity: 6,
    basePrice: 80,
  }
];

// Sample data for saved locations
const savedLocations = [
  { id: 'home', name: 'Home', address: '123 Whitefield Main Road, Bangalore', icon: <Home className="h-4 w-4" /> },
  { id: 'work', name: 'Work', address: 'Manyata Tech Park, Outer Ring Road, Bangalore', icon: <Briefcase className="h-4 w-4" /> },
  { id: 'gym', name: 'Gym', address: 'Fitness First, Forum Mall, Koramangala', icon: <MapPin className="h-4 w-4" /> },
];

// Sample data for recent locations
const recentLocations = [
  { id: 'recent1', name: 'Phoenix Marketcity', address: 'Whitefield Road, Mahadevpura, Bangalore' },
  { id: 'recent2', name: 'Indiranagar Metro Station', address: 'CMH Road, Indiranagar, Bangalore' },
  { id: 'recent3', name: 'Cubbon Park', address: 'MG Road, Bangalore' },
];

export default function BookRide() {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [showPickupOptions, setShowPickupOptions] = useState(false);
  const [showDestinationOptions, setShowDestinationOptions] = useState(false);
  const [activeVehicle, setActiveVehicle] = useState<string>('mini');
  const [bookingStep, setBookingStep] = useState<number>(1);
  const [distance, setDistance] = useState<number>(5.7); // Sample distance in km
  const [paymentMethod, setPaymentMethod] = useState<string>('cash');

  useEffect(() => {
    // Set initial values
    setPickup(savedLocations[0].address);
    
    // If URL has a vehicle param, set it as active
    const params = new URLSearchParams(window.location.search);
    const vehicleParam = params.get('vehicle');
    if (vehicleParam && vehicleOptions.some(v => v.id === vehicleParam)) {
      setActiveVehicle(vehicleParam);
    }
  }, []);

  // Calculate price based on distance and vehicle type
  const calculatePrice = (vehicleId: string) => {
    return getVehiclePrice(vehicleId, distance);
  };

  const handleContinue = () => {
    if (bookingStep < 3) {
      setBookingStep(bookingStep + 1);
    } else {
      // Final booking confirmation
      alert('Your ride has been booked! A driver will be assigned shortly.');
      setBookingStep(1);
    }
  };

  const renderStepContent = () => {
    switch (bookingStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-swiggy-dark dark:text-white">Pick-up & Drop-off</h2>
            
            <div className="space-y-4">
              <div className="relative">
                <label className="block text-sm font-medium text-swiggy-dark/70 dark:text-white/70 mb-1">Pick-up Location</label>
                <div className="relative">
                  <input
                    type="text"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    onFocus={() => setShowPickupOptions(true)}
                    className="location-input pl-10"
                    placeholder="Enter pick-up location"
                  />
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-swiggy-orange" />
                  <button 
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 h-8 w-8 flex items-center justify-center bg-swiggy-lightgray dark:bg-muted rounded-full"
                    onClick={() => setShowPickupOptions(!showPickupOptions)}
                  >
                    <LocateFixed className="h-4 w-4 text-swiggy-dark dark:text-white" />
                  </button>
                </div>
                
                <AnimatePresence>
                  {showPickupOptions && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute z-10 mt-1 w-full bg-white dark:bg-card border border-swiggy-gray dark:border-muted rounded-lg shadow-lg"
                    >
                      <div className="p-3">
                        <div className="font-medium text-sm text-swiggy-dark/70 dark:text-white/70 mb-2">Saved Locations</div>
                        {savedLocations.map(location => (
                          <div 
                            key={location.id}
                            className="flex items-center p-2 hover:bg-swiggy-lightgray hover:dark:bg-muted rounded-lg cursor-pointer"
                            onClick={() => {
                              setPickup(location.address);
                              setShowPickupOptions(false);
                            }}
                          >
                            <div className="h-8 w-8 rounded-full bg-swiggy-lightgray dark:bg-muted flex items-center justify-center mr-3">
                              {location.icon}
                            </div>
                            <div>
                              <div className="font-medium text-swiggy-dark dark:text-white">{location.name}</div>
                              <div className="text-xs text-swiggy-dark/70 dark:text-white/70">{location.address}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="px-3 pb-3">
                        <div className="font-medium text-sm text-swiggy-dark/70 dark:text-white/70 mb-2">Recent Locations</div>
                        {recentLocations.map(location => (
                          <div 
                            key={location.id}
                            className="flex items-center p-2 hover:bg-swiggy-lightgray hover:dark:bg-muted rounded-lg cursor-pointer"
                            onClick={() => {
                              setPickup(location.address);
                              setShowPickupOptions(false);
                            }}
                          >
                            <div className="h-8 w-8 rounded-full bg-swiggy-lightgray dark:bg-muted flex items-center justify-center mr-3">
                              <MapPinned className="h-4 w-4 text-swiggy-dark dark:text-white" />
                            </div>
                            <div>
                              <div className="font-medium text-swiggy-dark dark:text-white">{location.name}</div>
                              <div className="text-xs text-swiggy-dark/70 dark:text-white/70">{location.address}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-swiggy-dark/70 dark:text-white/70 mb-1">Drop-off Location</label>
                <div className="relative">
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    onFocus={() => setShowDestinationOptions(true)}
                    className="location-input pl-10"
                    placeholder="Enter destination"
                  />
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-swiggy-orange" />
                  <button 
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 h-8 w-8 flex items-center justify-center bg-swiggy-lightgray dark:bg-muted rounded-full"
                    onClick={() => setShowDestinationOptions(!showDestinationOptions)}
                  >
                    <Search className="h-4 w-4 text-swiggy-dark dark:text-white" />
                  </button>
                </div>
                
                <AnimatePresence>
                  {showDestinationOptions && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute z-10 mt-1 w-full bg-white dark:bg-card border border-swiggy-gray dark:border-muted rounded-lg shadow-lg"
                    >
                      <div className="p-3">
                        <div className="font-medium text-sm text-swiggy-dark/70 dark:text-white/70 mb-2">Saved Locations</div>
                        {savedLocations.map(location => (
                          <div 
                            key={location.id}
                            className="flex items-center p-2 hover:bg-swiggy-lightgray hover:dark:bg-muted rounded-lg cursor-pointer"
                            onClick={() => {
                              setDestination(location.address);
                              setShowDestinationOptions(false);
                            }}
                          >
                            <div className="h-8 w-8 rounded-full bg-swiggy-lightgray dark:bg-muted flex items-center justify-center mr-3">
                              {location.icon}
                            </div>
                            <div>
                              <div className="font-medium text-swiggy-dark dark:text-white">{location.name}</div>
                              <div className="text-xs text-swiggy-dark/70 dark:text-white/70">{location.address}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="px-3 pb-3">
                        <div className="font-medium text-sm text-swiggy-dark/70 dark:text-white/70 mb-2">Recent Locations</div>
                        {recentLocations.map(location => (
                          <div 
                            key={location.id}
                            className="flex items-center p-2 hover:bg-swiggy-lightgray hover:dark:bg-muted rounded-lg cursor-pointer"
                            onClick={() => {
                              setDestination(location.address);
                              setShowDestinationOptions(false);
                            }}
                          >
                            <div className="h-8 w-8 rounded-full bg-swiggy-lightgray dark:bg-muted flex items-center justify-center mr-3">
                              <MapPinned className="h-4 w-4 text-swiggy-dark dark:text-white" />
                            </div>
                            <div>
                              <div className="font-medium text-swiggy-dark dark:text-white">{location.name}</div>
                              <div className="text-xs text-swiggy-dark/70 dark:text-white/70">{location.address}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center space-x-4 pt-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-swiggy-orange" />
                <span className="text-sm text-swiggy-dark dark:text-white">Today</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-swiggy-orange" />
                <span className="text-sm text-swiggy-dark dark:text-white">Now</span>
              </div>
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-swiggy-dark dark:text-white">Choose Your Ride</h2>
            
            <div className="grid grid-cols-1 gap-4">
              {vehicleOptions.map((vehicle) => (
                <div 
                  key={vehicle.id}
                  className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all ${
                    activeVehicle === vehicle.id 
                      ? 'border-swiggy-orange bg-swiggy-orange/5 dark:bg-swiggy-orange/10 selected' 
                      : 'border-swiggy-gray dark:border-muted bg-white dark:bg-card'
                  }`}
                  onClick={() => setActiveVehicle(vehicle.id)}
                >
                  <div className="flex items-center">
                    <div className="h-12 w-12 rounded-full bg-swiggy-lightgray dark:bg-muted flex items-center justify-center mr-4">
                      <span className="text-2xl">{vehicle.icon}</span>
                    </div>
                    <div>
                      <div className="font-medium text-swiggy-dark dark:text-white">{vehicle.name}</div>
                      <div className="text-xs text-swiggy-dark/70 dark:text-white/70 flex items-center">
                        <User className="h-3 w-3 mr-1" />
                        {vehicle.capacity} seater • {vehicle.description}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-swiggy-dark dark:text-white">{formatCurrency(calculatePrice(vehicle.id))}</div>
                    <div className="text-xs text-swiggy-dark/70 dark:text-white/70">
                      {formatTime(calculateETA(distance))} • {formatDistanceInKm(distance)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-swiggy-dark dark:text-white">Confirm & Pay</h2>
            
            <div className="space-y-4">
              <div className="border border-swiggy-gray dark:border-muted rounded-xl p-4">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-medium text-swiggy-dark dark:text-white">Ride Summary</h3>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-swiggy-lightgray dark:bg-muted flex items-center justify-center">
                    <span className="text-lg">
                      {vehicleOptions.find(v => v.id === activeVehicle)?.icon}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex">
                    <div className="mr-3 mt-1">
                      <div className="h-4 w-4 rounded-full bg-swiggy-orange"></div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-swiggy-dark dark:text-white">Pickup</div>
                      <div className="text-xs text-swiggy-dark/70 dark:text-white/70">{pickup}</div>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <div className="mr-3 flex flex-col items-center">
                      <div className="h-8 border-l border-dashed border-swiggy-gray dark:border-muted"></div>
                    </div>
                    <div></div>
                  </div>
                  
                  <div className="flex">
                    <div className="mr-3 mt-1">
                      <div className="h-4 w-4 rounded-full bg-swiggy-orange"></div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-swiggy-dark dark:text-white">Destination</div>
                      <div className="text-xs text-swiggy-dark/70 dark:text-white/70">{destination || 'Please enter destination'}</div>
                    </div>
                  </div>
                </div>
                
                <div className="border-t border-swiggy-gray dark:border-muted pt-3">
                  <div className="flex justify-between text-sm">
                    <div className="text-swiggy-dark/70 dark:text-white/70">Distance</div>
                    <div className="font-medium text-swiggy-dark dark:text-white">{formatDistanceInKm(distance)}</div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div className="text-swiggy-dark/70 dark:text-white/70">Estimated time</div>
                    <div className="font-medium text-swiggy-dark dark:text-white">{formatTime(calculateETA(distance))}</div>
                  </div>
                </div>
              </div>
              
              <div className="border border-swiggy-gray dark:border-muted rounded-xl p-4">
                <h3 className="font-medium text-swiggy-dark dark:text-white mb-3">Payment Method</h3>
                
                <div className="space-y-2">
                  <div 
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer ${
                      paymentMethod === 'cash' 
                        ? 'border-swiggy-orange bg-swiggy-orange/5 dark:bg-swiggy-orange/10' 
                        : 'border-swiggy-gray dark:border-muted'
                    }`}
                    onClick={() => setPaymentMethod('cash')}
                  >
                    <div className="flex items-center">
                      <div className="h-6 w-6 mr-3 text-swiggy-orange">💵</div>
                      <span className="text-swiggy-dark dark:text-white">Cash</span>
                    </div>
                    {paymentMethod === 'cash' && (
                      <div className="h-4 w-4 rounded-full bg-swiggy-orange"></div>
                    )}
                  </div>
                  
                  <div 
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer ${
                      paymentMethod === 'card' 
                        ? 'border-swiggy-orange bg-swiggy-orange/5 dark:bg-swiggy-orange/10' 
                        : 'border-swiggy-gray dark:border-muted'
                    }`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <div className="flex items-center">
                      <div className="h-6 w-6 mr-3 text-swiggy-orange">💳</div>
                      <span className="text-swiggy-dark dark:text-white">Card</span>
                    </div>
                    {paymentMethod === 'card' && (
                      <div className="h-4 w-4 rounded-full bg-swiggy-orange"></div>
                    )}
                  </div>
                  
                  <div 
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer ${
                      paymentMethod === 'upi' 
                        ? 'border-swiggy-orange bg-swiggy-orange/5 dark:bg-swiggy-orange/10' 
                        : 'border-swiggy-gray dark:border-muted'
                    }`}
                    onClick={() => setPaymentMethod('upi')}
                  >
                    <div className="flex items-center">
                      <div className="h-6 w-6 mr-3 text-swiggy-orange">📱</div>
                      <span className="text-swiggy-dark dark:text-white">UPI</span>
                    </div>
                    {paymentMethod === 'upi' && (
                      <div className="h-4 w-4 rounded-full bg-swiggy-orange"></div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="border border-swiggy-gray dark:border-muted rounded-xl p-4">
                <h3 className="font-medium text-swiggy-dark dark:text-white mb-3">Fare Breakdown</h3>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <div className="text-swiggy-dark/70 dark:text-white/70">Base fare</div>
                    <div className="text-swiggy-dark dark:text-white">
                      {formatCurrency(vehicleOptions.find(v => v.id === activeVehicle)?.basePrice || 0)}
                    </div>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <div className="text-swiggy-dark/70 dark:text-white/70">Distance charge</div>
                    <div className="text-swiggy-dark dark:text-white">
                      {formatCurrency(calculatePrice(activeVehicle) - (vehicleOptions.find(v => v.id === activeVehicle)?.basePrice || 0))}
                    </div>
                  </div>
                  
                  <div className="pt-2 border-t border-swiggy-gray dark:border-muted">
                    <div className="flex justify-between">
                      <div className="font-medium text-swiggy-dark dark:text-white">Total</div>
                      <div className="font-semibold text-swiggy-dark dark:text-white">{formatCurrency(calculatePrice(activeVehicle))}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-8 bg-swiggy-lightgray dark:bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Map Column */}
            <div className="lg:w-3/5">
              <Map />
              
              <div className="mt-4 p-4 bg-white dark:bg-card rounded-xl shadow-sm border border-swiggy-gray dark:border-muted">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded-full bg-swiggy-orange/10 flex items-center justify-center">
                      <MapPin className="h-4 w-4 text-swiggy-orange" />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-swiggy-dark dark:text-white">Distance</h3>
                      <p className="text-xs text-swiggy-dark/70 dark:text-white/70">{formatDistanceInKm(distance)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded-full bg-swiggy-orange/10 flex items-center justify-center">
                      <Clock className="h-4 w-4 text-swiggy-orange" />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-swiggy-dark dark:text-white">Estimated Time</h3>
                      <p className="text-xs text-swiggy-dark/70 dark:text-white/70">{formatTime(calculateETA(distance))}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded-full bg-swiggy-orange/10 flex items-center justify-center">
                      <Star className="h-4 w-4 text-swiggy-orange" />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-swiggy-dark dark:text-white">Rating</h3>
                      <p className="text-xs text-swiggy-dark/70 dark:text-white/70">4.8/5</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form Column */}
            <div className="lg:w-2/5">
              <div className="bg-white dark:bg-card rounded-xl shadow-md border border-swiggy-gray dark:border-muted overflow-hidden relative">
                {/* Step Indicator */}
                <div className="border-b border-swiggy-gray dark:border-muted p-4">
                  <div className="flex items-center">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex-1 flex items-center">
                        <div 
                          className={`h-6 w-6 rounded-full flex items-center justify-center ${
                            step === bookingStep 
                              ? 'bg-swiggy-orange text-white' 
                              : step < bookingStep 
                                ? 'bg-swiggy-orange/20 text-swiggy-orange' 
                                : 'bg-swiggy-gray dark:bg-muted text-swiggy-dark dark:text-white/50'
                          }`}
                        >
                          {step < bookingStep ? '✓' : step}
                        </div>
                        {step < 3 && (
                          <div 
                            className={`flex-1 h-0.5 mx-1 ${
                              step < bookingStep 
                                ? 'bg-swiggy-orange' 
                                : 'bg-swiggy-gray dark:bg-muted'
                            }`}
                          ></div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Step Content */}
                <div className="p-4">
                  {renderStepContent()}
                </div>
                
                {/* Action Buttons */}
                <div className="p-4 border-t border-swiggy-gray dark:border-muted">
                  <button
                    onClick={handleContinue}
                    disabled={!pickup || (!destination && bookingStep === 1)}
                    className={`swiggy-btn-primary w-full flex items-center justify-center ${
                      (!pickup || (!destination && bookingStep === 1)) 
                        ? 'opacity-50 cursor-not-allowed' 
                        : ''
                    }`}
                  >
                    {bookingStep === 3 ? 'Book Now' : 'Continue'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}