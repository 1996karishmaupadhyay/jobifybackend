import { Role } from "src/common/enums/role.enums";
import { HydratedDocument } from "mongoose";
import { Prop, Schema } from "@nestjs/mongoose";

export type USERDOCUMENT=HydratedDocument<Users>;
@Schema({
    timestamps:true
})

export class Users{
@Prop({
    required:true
})
name: string;
}