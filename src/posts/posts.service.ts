import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { InjectModel } from '@nestjs/sequelize';
import { PostModel } from './model/post.model';

@Injectable()
export class PostsService {
  constructor(@InjectModel(PostModel) readonly postModel: typeof PostModel) { }
  async create(createPostDto: CreatePostDto) {
    await this.postModel.create({ ...createPostDto });
    return { message: 'Post create successfully', status: 201 };
  }

  async findAll() {
    let posts = await this.postModel.findAll();
    return { posts, status: 200 };
  }

  async findOne(id: string) {
    let post = await this.postModel.findOne({ where: { id } });
    if (!post) throw new NotFoundException('Post not found!');
    return { post, status: 200 };
  }

  async update(id: string, updatePostDto: UpdatePostDto) {
    let post = await this.postModel.findOne({ where: { id } });
    if (!post) throw new NotFoundException('Post not found!');
    await this.postModel.update(updatePostDto, { where: { id } })
    return { message: 'Post update successfully', status: 200 };
  }

  async remove(id: number) {
    let post = await this.postModel.findOne({ where: { id } });
    if (!post) throw new NotFoundException('Post not found!');
    await this.postModel.destroy({ where: { id } })
    return { message: 'Post delete successfully', status: 200 };
  }
}
