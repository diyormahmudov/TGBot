import { Module } from '@nestjs/common';
import { TgbotModule } from './tgbot/tgbot.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [TgbotModule,PrismaModule]
})
export class AppModule {}
