import { Schema, model, InferSchemaType } from 'mongoose';

const attachmentSchema = new Schema(
  {
    url: { type: String, required: true, trim: true },
    receivedAt: { type: Date, required: true }
  },
  { _id: false }
);

const reportSchema = new Schema(
  {
    agentName: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['draft', 'submitted'],
      default: 'draft',
      required: true
    },
    startedAt: { type: Date, required: true },
    submittedAt: { type: Date, default: null },
    attachments: { type: [attachmentSchema], default: [] }
  },
  {
    versionKey: false,
    toJSON: {
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        return ret;
      }
    }
  }
);

export type ReportDocument = InferSchemaType<typeof reportSchema>;
export const Report = model('Report', reportSchema);
