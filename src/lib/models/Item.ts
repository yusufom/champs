import mongoose, { Schema, Document } from "mongoose";

export interface IItem extends Document {
  title: string;
  description: string;
  category: "won" | "lost";
  createdAt: Date;
}

const ItemSchema = new Schema<IItem>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: ["won", "lost"], required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Item || mongoose.model<IItem>("Item", ItemSchema);
