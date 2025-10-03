import { IsInt, IsString } from 'class-validator';

export class CreateBookingDto {
    @IsInt()
    event_id: number;

    @IsString()
    user_id: string;
}
