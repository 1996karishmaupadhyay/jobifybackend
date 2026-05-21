import { Role } from "src/common/enums/role.enums";
import { HydratedDocument } from "mongoose";
import { Prop, Schema ,SchemaFactory } from "@nestjs/mongoose";


export type USERDOCUMENT=HydratedDocument<Users>;
@Schema({
    timestamps:true
})

export class Users{
@Prop({
    required:true
})
name?: string ;

@Prop({
    required:true,
    unique:true
})
email?: string ;
@Prop({
    required:true
})
password?: string ;

@Prop({
    required:true,
    enum:Role
})
role?: Role ;
}

export const UserSchema=SchemaFactory.createForClass(Users)