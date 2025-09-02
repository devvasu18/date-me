import { Controller, Get, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  async create(@Body() createReviewDto: CreateReviewDto) {
    try {
      console.log('Creating review:', createReviewDto);
      const review = await this.reviewsService.create(createReviewDto);
      console.log('Review created successfully:', review);
      return {
        message: 'Review created successfully',
        review
      };
    } catch (error) {
      console.error('Error creating review:', error);
      throw new HttpException(
        'Failed to create review: ' + error.message,
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get()
  async findAll() {
    try {
      console.log('Fetching all reviews');
      const reviews = await this.reviewsService.findAll();
      const averageRating = await this.reviewsService.getAverageRating();
      const ratingDistribution = await this.reviewsService.getRatingDistribution();
      
      console.log('Reviews fetched successfully:', reviews.length);
      return {
        message: 'Reviews fetched successfully',
        reviews,
        averageRating,
        ratingDistribution,
        totalReviews: reviews.length
      };
    } catch (error) {
      console.error('Error fetching reviews:', error);
      throw new HttpException(
        'Failed to fetch reviews: ' + error.message,
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
