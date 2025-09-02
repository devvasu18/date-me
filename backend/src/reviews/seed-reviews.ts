import { Model } from 'mongoose';
import { Review } from './schemas/review.schema';

export async function seedReviews(reviewModel: Model<Review>) {
  const sampleReviews = [
    {
      userName: 'Sarah Johnson',
      userEmail: 'sarah.j@example.com',
      rating: 5,
      review: 'Amazing platform! I met my soulmate here and we\'re getting married next month. The interface is beautiful and the matching system works perfectly. Highly recommend to anyone looking for love!'
    },
    {
      userName: 'Mike Chen',
      userEmail: 'mike.chen@example.com',
      rating: 5,
      review: 'Best dating app I\'ve ever used! Found my perfect match within a week. The chat feature is smooth and the user profiles are detailed. Thank you Date Me for bringing us together!'
    },
    {
      userName: 'Emma Davis',
      userEmail: 'emma.davis@example.com',
      rating: 4,
      review: 'Great app with lots of genuine people. The verification process gives me confidence that I\'m talking to real users. Only minor issue is the limited free features, but overall very satisfied.'
    },
    {
      userName: 'James Wilson',
      userEmail: 'james.w@example.com',
      rating: 5,
      review: 'Incredible experience! The algorithm matched me with someone who shares all my interests. We\'ve been dating for 6 months now and couldn\'t be happier. Worth every penny!'
    },
    {
      userName: 'Lisa Brown',
      userEmail: 'lisa.brown@example.com',
      rating: 4,
      review: 'Love the design and user experience. Met some great people here. The only thing I\'d improve is the search filters, but overall it\'s a solid dating platform.'
    },
    {
      userName: 'David Martinez',
      userEmail: 'david.m@example.com',
      rating: 3,
      review: 'Decent app with good features. The interface is clean and easy to use. However, I wish there were more active users in my area. Still managed to find a few good matches.'
    },
    {
      userName: 'Anna Taylor',
      userEmail: 'anna.taylor@example.com',
      rating: 5,
      review: 'Perfect! Found my boyfriend here and we\'re planning our future together. The app is intuitive, safe, and effective. Couldn\'t ask for more from a dating platform.'
    },
    {
      userName: 'Robert Anderson',
      userEmail: 'robert.a@example.com',
      rating: 4,
      review: 'Good app with quality users. The matching system is smart and the chat feature works well. Some minor bugs here and there, but nothing major. Would recommend!'
    },
    {
      userName: 'Maria Garcia',
      userEmail: 'maria.garcia@example.com',
      rating: 5,
      review: 'Fantastic platform! The user verification process is excellent and gives me peace of mind. Met my current partner here and we\'re very happy together. Thank you Date Me!'
    },
    {
      userName: 'John Smith',
      userEmail: 'john.smith@example.com',
      rating: 2,
      review: 'The app has potential but needs improvement. Too many inactive profiles and the matching algorithm could be better. Customer support is responsive though.'
    }
  ];

  try {
    // Clear existing reviews
    await reviewModel.deleteMany({});
    console.log('Cleared existing reviews');

    // Insert sample reviews
    await reviewModel.insertMany(sampleReviews);
    console.log(`Seeded ${sampleReviews.length} sample reviews`);
  } catch (error) {
    console.error('Error seeding reviews:', error);
  }
}
