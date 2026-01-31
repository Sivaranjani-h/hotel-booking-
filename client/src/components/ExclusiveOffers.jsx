import React from 'react';
import Title from './Title';
import assets from './assets'; // Assuming you have an assets file

const ExclusiveOffers = () => {
  // Exclusive offers data array
  const exclusiveOffers = [
    {
      id: 1,
      image: 'https://example.com/offer1.jpg',
      priceOff: 30,
      title: 'Weekend Getaway Package',
      description: 'Enjoy a relaxing weekend stay with complimentary breakfast',
      expiryDate: 'Dec 15, 2024'
    },
    {
      id: 2,
      image: 'https://example.com/offer2.jpg',
      priceOff: 25,
      title: 'Family Vacation Deal',
      description: 'Perfect for family vacations with extra beds included',
      expiryDate: 'Jan 20, 2025'
    },
    {
      id: 3,
      image: 'https://example.com/offer3.jpg',
      priceOff: 40,
      title: 'Honeymoon Special',
      description: 'Romantic package with champagne and spa treatment',
      expiryDate: 'Feb 28, 2025'
    },
    // Add more offers as needed
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="container mx-auto">
        <Title 
          title="Exclusive Offers" 
          subTitle="Discover our limited-time offers and special packages to enhance your stay and create unforgettable memories."
          align="center"
          font="font-playfair"
        />
        
        {/* View All Offers Button */}
        <div className="flex justify-center mt-8">
          <button className='group flex items-center gap-2 font-medium cursor-pointer text-blue-600 hover:text-blue-800 transition-colors'>
            View All Offers
            <img 
              src={assets.arrowIcon} 
              alt="arrow-icon"
              className='group-hover:translate-x-1 transition-transform duration-300'
            />
          </button>
        </div>

        {/* Offers Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12'>
          {exclusiveOffers.map((item) => (
            <div 
              key={item.id} 
              className='group relative flex flex-col items-start justify-between gap-4 pt-12 md:pt-16 px-6 rounded-xl text-white bg-no-repeat bg-cover bg-center min-h-[400px] hover:scale-[1.02] transition-transform duration-300 shadow-lg hover:shadow-xl'
              style={{ backgroundImage: `url(${item.image})` }}
            >
              {/* Background overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent rounded-xl"></div>
              
              {/* Content container */}
              <div className="relative z-10 w-full h-full flex flex-col justify-between p-4">
                {/* Discount badge */}
                <div className='px-3 py-1 bg-white text-gray-800 font-medium rounded-full text-xs self-start'>
                  {item.priceOff}% OFF
                </div>
                
                {/* Offer details */}
                <div className="mt-auto">
                  <p className='text-2xl font-medium font-playfair mb-2'>
                    {item.title}
                  </p>
                  <p className='text-white/90 mb-3 text-sm'>
                    {item.description}
                  </p>
                  <p className='text-xs text-white/70 mb-4'>
                    Expires {item.expiryDate}
                  </p>
                  
                  <button className='flex items-center gap-2 font-medium cursor-pointer text-white hover:text-blue-200 transition-colors'>
                    View Offer Details
                    <img 
                      className='invert group-hover:translate-x-1 transition-transform duration-300' 
                      src={assets.arrowIcon} 
                      alt="arrow-icon" 
                    />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExclusiveOffers;