import mongoose, { Schema } from 'mongoose';
const StationSchema = new Schema({
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, trim: true, unique: true },
    line: { type: String, required: true },
    lat: { type: Number },
    lng: { type: Number }
}, { timestamps: true });
const EdgeSchema = new Schema({
    from: { type: Schema.Types.ObjectId, ref: 'Station', required: true },
    to: { type: Schema.Types.ObjectId, ref: 'Station', required: true },
    time: { type: Number, required: true },
    distance: { type: Number, required: true },
    line: { type: String, required: true },
    interchangePenalty: { type: Number, default: 0 }
}, { timestamps: true });
export const Station = mongoose.model('Station', StationSchema);
export const Edge = mongoose.model('Edge', EdgeSchema);
