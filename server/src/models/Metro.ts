import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IStation extends Document {
  name: string;
  code: string;
  line: string; // e.g., 'Red', 'Blue'
  lat?: number;
  lng?: number;
}

export interface IEdge extends Document {
  from: Types.ObjectId; // Station
  to: Types.ObjectId;   // Station
  time: number;         // minutes
  distance: number;     // km
  line: string;
  interchangePenalty?: number; // optional extra cost when line changes
}

const StationSchema = new Schema<IStation>({
  name: { type: String, required: true, trim: true },
  code: { type: String, required: true, trim: true, unique: true },
  line: { type: String, required: true },
  lat: { type: Number },
  lng: { type: Number }
}, { timestamps: true });

const EdgeSchema = new Schema<IEdge>({
  from: { type: Schema.Types.ObjectId, ref: 'Station', required: true },
  to: { type: Schema.Types.ObjectId, ref: 'Station', required: true },
  time: { type: Number, required: true },
  distance: { type: Number, required: true },
  line: { type: String, required: true },
  interchangePenalty: { type: Number, default: 0 }
}, { timestamps: true });

export const Station = mongoose.model<IStation>('Station', StationSchema);
export const Edge = mongoose.model<IEdge>('Edge', EdgeSchema);
