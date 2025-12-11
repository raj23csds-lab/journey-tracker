import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IJourney extends Document {
  user: Types.ObjectId | null; // null for public/anonymous
  fromStation: Types.ObjectId;
  toStation: Types.ObjectId;
  optimizedFor: 'time' | 'interchanges';
  route: Array<{
    station: Types.ObjectId;
    line: string;
    time: number;
    distance: number;
  }>;
  totalTime: number;
  totalDistance: number;
  totalFare: number;
}

const JourneySchema = new Schema<IJourney>({
  user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  fromStation: { type: Schema.Types.ObjectId, ref: 'Station', required: true },
  toStation: { type: Schema.Types.ObjectId, ref: 'Station', required: true },
  optimizedFor: { type: String, enum: ['time', 'interchanges'], default: 'time' },
  route: [{
    station: { type: Schema.Types.ObjectId, ref: 'Station', required: true },
    line: { type: String, required: true },
    time: { type: Number, required: true },
    distance: { type: Number, required: true },
  }],
  totalTime: { type: Number, required: true },
  totalDistance: { type: Number, required: true },
  totalFare: { type: Number, required: true },
}, { timestamps: true });

export default mongoose.model<IJourney>('Journey', JourneySchema);
