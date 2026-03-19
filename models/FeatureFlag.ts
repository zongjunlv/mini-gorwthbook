import { Schema, models, model, Model } from "mongoose";


export interface IFeatureFlag {
  key: string;
  name: string;
  description: string;
  enabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const FeatureFlagSchema = new Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    enabled: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const FeatureFlag =
  (models.FeatureFlag as Model<IFeatureFlag>)  || model<IFeatureFlag>("FeatureFlag", FeatureFlagSchema);