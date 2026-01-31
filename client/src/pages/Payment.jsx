import React from 'react'
import { useParams } from 'react-router-dom'
import { roomsDummyData } from '../assets/assets'
import { assets } from '../assets/assets'

const Payment = () => {
  const { roomId } = useParams()
  const room = roomsDummyData.find(r => r._id === roomId)

  if (!room) {
    return <div className="p-8">Hotel not found</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Payment Details</h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Hotel Details */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Hotel Details</h2>
            
            <img 
              src={room.images[0]} 
              alt={room.hotel.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            
            <div className="space-y-3">
              <h3 className="text-lg font-medium">{room.hotel.name}</h3>
              
              <div className="flex items-center gap-2 text-gray-600">
                <img src={assets.locationIcon} alt="location" className="w-4 h-4" />
                <span>{room.hotel.address}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <img src={assets.starIconFilled} alt="rating" className="w-4 h-4" />
                <span>4.5 Rating</span>
              </div>
              
              <div className="text-2xl font-bold text-gray-800">
                ${room.pricePerNight} <span className="text-sm font-normal">/night</span>
              </div>
            </div>
          </div>

          {/* Booking Details */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Booking Summary</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Check-in:</span>
                <span className="font-medium">Select Date</span>
              </div>
              
              <div className="flex justify-between">
                <span>Check-out:</span>
                <span className="font-medium">Select Date</span>
              </div>
              
              <div className="flex justify-between">
                <span>Guests:</span>
                <span className="font-medium">1 Guest</span>
              </div>
              
              <div className="flex justify-between">
                <span>Nights:</span>
                <span className="font-medium">1 Night</span>
              </div>
              
              <hr className="my-4" />
              
              <div className="flex justify-between text-lg font-semibold">
                <span>Total:</span>
                <span>${room.pricePerNight}</span>
              </div>
              
              <button className="w-full bg-black text-white py-3 rounded-lg mt-6 hover:bg-gray-800 transition-colors">
                Proceed to Payment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Payment