import mongoose, { Model, Schema, Types } from "mongoose";

// 这是 TypeScript 接口，描述一个用户对象长什么样。
export interface IUser {
  _id?: Types.ObjectId;
  name: string;
  email: string;
  image?: string;
  role: "admin" | "member";     //两个角色：管理员和成员
  createdAt?: Date;
  updatedAt?: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    image: {
      type: String,
      default: "",
    },
    role: {
      type: String,
      enum: ["admin", "member"],
      default: "member",
    },
  },
  {
    timestamps: true,   // 自动添加 createdAt 和 updatedAt 字段
  }
);

// 这是 Next.js + 热更新开发环境里很常见的写法，避免反复编译时报错：OverwriteModelError: Cannot overwrite `User` model once compiled
const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;