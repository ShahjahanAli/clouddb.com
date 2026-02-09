import mongoose, { Schema, Document } from 'mongoose';

export interface IDatabase extends Document {
  userId: string;
  name: string;
  type: string;
  host: string;
  port: number;
  username?: string;
  password?: string;
  databaseName: string;
  connectionString?: string;
  status: 'online' | 'offline';
  createdAt: Date;
  lastHealthCheck?: Date;
  healthStatus?: {
    isHealthy: boolean;
    responseTime?: number;
    lastError?: string;
    uptime?: number;
    connections?: number;
    memoryUsage?: number;
  };
  analytics?: {
    totalQueries?: number;
    totalTransactions?: number;
    avgQueryTime?: number;
    lastAnalyticsUpdate?: Date;
  };
}

const DatabaseSchema: Schema = new Schema({
  userId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  type: { type: String, required: true, default: 'mongodb' },
  host: { type: String, default: null },
  port: { type: Number, default: null },
  username: { type: String, default: null },
  password: { type: String, default: null },
  databaseName: { type: String, required: true },
  connectionString: { type: String, default: null },
  status: { type: String, enum: ['online', 'offline'], default: 'online' },
  createdAt: { type: Date, default: Date.now },
  lastHealthCheck: { type: Date, default: null },
  healthStatus: {
    type: {
      isHealthy: { type: Boolean, default: true },
      responseTime: { type: Number, default: null },
      lastError: { type: String, default: null },
      uptime: { type: Number, default: null },
      connections: { type: Number, default: null },
      memoryUsage: { type: Number, default: null },
    },
    default: null,
  },
  analytics: {
    type: {
      totalQueries: { type: Number, default: 0 },
      totalTransactions: { type: Number, default: 0 },
      avgQueryTime: { type: Number, default: 0 },
      lastAnalyticsUpdate: { type: Date, default: null },
    },
    default: null,
  },
}, {
  strict: true,
  timestamps: false,
});

export default mongoose.models.Database || mongoose.model<IDatabase>('Database', DatabaseSchema);
