import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
    constructor(private prisma: PrismaService) { }

    async reserve(data: CreateBookingDto) {
        const event = await this.prisma.event.findUnique({
            where: { id: data.event_id },
        });

        if (!event) {
            throw new NotFoundException('Event not found');
        }

        const count = await this.prisma.booking.count({
            where: { event_id: data.event_id },
        });

        if (count >= event.total_seats) {
            throw new BadRequestException('No seats left');
        }

        try {
            return await this.prisma.booking.create({
                data: {
                    event_id: data.event_id,
                    user_id: data.user_id,
                },
            });
        } catch (err) {
            if (err.code === 'P2002') {
                throw new BadRequestException('You already booked this event');
            }
            throw err;
        }
    }
}
