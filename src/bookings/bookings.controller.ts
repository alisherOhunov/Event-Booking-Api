import { Controller, Post, Body } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Controller('api/bookings')
export class BookingsController {
    constructor(private readonly bookingsService: BookingsService) { }

    @Post('reserve')
    async reserve(@Body() dto: CreateBookingDto) {
        const booking = await this.bookingsService.reserve(dto);
        return { message: 'Booking successful', booking };
    }
}
