import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserModel } from './users/model/User.model';
import { PostsModule } from './posts/posts.module';
import { PostModel } from './posts/model/post.model';



@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }),
    SequelizeModule.forRoot({
      dialect: 'postgres',
      database: process.env.DB_NAME,
      username: process.env.DB_USER,
      port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
      password: process.env.DB_PASS,
      host: process.env.DB_HOST,
      models: [UserModel, PostModel],
      synchronize: true,
      autoLoadModels: true,
      logging: false,
    }),
    UsersModule,
    PostsModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
