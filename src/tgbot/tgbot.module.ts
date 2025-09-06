import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from 'src/prisma/prisma.module';
import { TelegrafModule } from 'nestjs-telegraf';
import { TelegramUpdate } from './telegram.update';

const token = process.env.BOT_TOKEN;
if (!token) {
  throw new Error('BOT_TOKEN не указан в .env');
}

@Module({
  imports: [
    ConfigModule.forRoot(),
    PrismaModule,
    TelegrafModule.forRoot({
      token: token,
    }),
  ],
  providers: [TelegramUpdate],
})
export class TgbotModule {}
