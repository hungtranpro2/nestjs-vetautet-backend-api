import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { RegisterUserDto } from './dto/register-user.dto';
import { User } from './entities/user.entity';
import { DbService } from 'src/db/db.service';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class UserService {
  @Inject(DbService)
  dbService: DbService;

  async login(loginUserDto: LoginUserDto) {
    const users = (await this.dbService.read()) as User[];
    const user = users.find(
      (u) =>
        u.accountName === loginUserDto.accountName &&
        u.password === loginUserDto.password,
    );
    if (!user) {
      throw new BadRequestException('Invalid account name or password');
    }
    return user;
  }

  async register(registerUserDto: RegisterUserDto) {
    const users = (await this.dbService.read()) as User[];

    // check if accountName already exists
    const existingUser = users.find(
      (user) => user.accountName === registerUserDto.accountName,
    );
    if (existingUser) {
      throw new BadRequestException('Account name already exists');
    }

    const user = new User();
    user.accountName = registerUserDto.accountName;
    user.password = registerUserDto.password;

    users.push(user);

    // save file
    await this.dbService.write(users);
    return user;
  }

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    return `This action returns all user`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
