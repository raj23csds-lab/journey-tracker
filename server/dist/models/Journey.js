import mongoose, { Schema } from 'mongoose';
const JourneySchema = new Schema({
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
export default mongoose.model('Journey', JourneySchema);
