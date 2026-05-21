import { Body, Controller, Post } from "@nestjs/common";
import { CreateUserDto } from "./users.dto";

@Controller('users')
export class UsersController {

constructor(
    private readonly usersService:UsersService;
){}
    @Post()
    createUser(@Body() dto :CreateUserDto){
        return this.usersService.create(dto);
    }
}