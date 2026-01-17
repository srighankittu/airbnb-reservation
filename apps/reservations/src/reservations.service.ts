import { Injectable } from '@nestjs/common';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { ReservationsRepository } from './reservations.repository';
import { Types } from 'mongoose';

@Injectable()
export class ReservationsService {
  constructor(
    private readonly reservationsRepository: ReservationsRepository,
  ) {}
  create(createReservationDto: CreateReservationDto) {
    return this.reservationsRepository.create({
      ...createReservationDto,
      timestamp: new Date(),
      userId: '123', // jwt token
    });
  }

  findAll() {
    return this.reservationsRepository.find({});
  }

  findOne(_id: Types.ObjectId) {
    return this.reservationsRepository.findOne({ _id });
  }

  update(_id: Types.ObjectId, updateReservationDto: UpdateReservationDto) {
    return this.reservationsRepository.findOneAndUpdate(
      { _id },
      {
        $set: updateReservationDto,
      },
    );
  }

  remove(_id: Types.ObjectId) {
    return this.reservationsRepository.findOneAndDelete({ _id });
  }
}
