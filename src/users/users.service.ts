import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserModel } from './model/User.model';
import { InjectModel } from '@nestjs/sequelize';

@Injectable()
export class UsersService {
  constructor(@InjectModel(UserModel) private usersModel: typeof UserModel) { }
  async create(createUserDto: CreateUserDto) {
    await this.usersModel.create(createUserDto as any)
    return { message: 'User create successfully', status: 201 };
  }

  async findAll() {
    let users = await this.usersModel.findAll();
    return { users, status: 200 };
  }

  async findOne(id: string) {
    let user = await this.usersModel.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    let user = await this.usersModel.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    await this.usersModel.update(updateUserDto, { where: { id } })
    return { message: 'User update successfully', status: 200 };
  }

  async remove(id: string) {
    let user = await this.usersModel.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    await this.usersModel.destroy({ where: { id } })
    return { message: 'User delete successfully', status: 200 };
  }
}
