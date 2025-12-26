import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { PostModel } from './model/post.model';


@Module({
  imports:[SequelizeModule.forFeature([PostModel])],
  controllers: [PostsController],
  providers: [PostsService],
})
export class PostsModule {}
