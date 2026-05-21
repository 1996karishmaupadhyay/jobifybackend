import { IsEnum, IsString } from "class-validator";
import { Role } from "src/common/enums/role.enums";

export class CreateUsersDto{
   @IsString()
   name?: string;

    @IsString()
    email?: string;

    @IsString()
    password?: string;
    
    @IsEnum(Role)
    role?: Role;

}