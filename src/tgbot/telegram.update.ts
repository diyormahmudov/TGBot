import { Update, Start, Ctx, Action } from 'nestjs-telegraf';
import { Context } from 'telegraf';
import { PrismaService } from '../prisma/prisma.service';

@Update()
export class TelegramUpdate {
  constructor(private prisma: PrismaService) {}

  private schedules: Record<string, Record<string, Record<string, string>>> = {
    'PTI': {
      '1': {
        '5092': `📅 Расписание группы ПТИ-5092:

Понедельник
Группа 5092

⏰ 10:00 - 11:45
Практика
📝 Правоведение
Антонова Татьяна Александровна
5поточная
по нижней неделе, с 03.11.

⏰ 10:00 - 11:45
Практика
📝 Психология
Птущенко Н. С.
5поточная
по нижней неделе, по 20.10.

⏰ 12:00 - 14:45
Практика
📝 Математика
Матвеева Ольга Павловна
3315

⏰ 17:00 - 18:45
Практика
📝 Основы российской государственности
Шипулин Всеволод Олегович
4поточная
//////////////////////////


Вторник
Группа 5092

⏰ 10:00 - 11:45
Практика
📝 История России
Борисевич Даниил Андреевич
3315
по нижней неделе

⏰ 12:00 - 13:45
Лекция
📝 Математика
Матвеева Ольга Павловна
2поточная

⏰ 14:00 - 15:45
Лекция
📝 Психология
Гаджибабаева Джавганат Ражидиновна
2поточная
по верхней неделе, до 14.10 включительно

⏰ 14:00 - 15:45
Лекция
📝 Правоведение
Антонова Татьяна Александровна
2поточная
по верхней неделе, с 11.11.

⏰ 15:00 - 16:45
Лекция
📝 История России
Матвеев Олег Владимирович
2поточная
по нижней неделе, по 21.10 включительно

⏰ 16:00 - 17:45
Лекция
📝 Информатика
Алексеева Юлия Владимировна
2поточная
по верхней неделе
//////////////////////////



Среда
Группа 5092

⏰ 8:00 - 9:45
🏀 Физическая культура и спорт
Спортзал

⏰ 10:00 - 13:45
Практика
📝 1) Основы программирования: Алгоритмические языки и программирование.
Кулаков Игорь Юрьевич
3315

⏰ 10:00 - 13:45
Практика
📝 2) Основы программирования: Алгоритмические языки и программирование.
Иванов Денис Дмитриевич
3312
/////////////////////////



Четверг
Группа 5092

⏰ 9:00 - 11:45
Лабораторная
📝 Информатика
Архипова Гелиря Асхатовна
4207

⏰ 14:00 - 15:45
📝 Основы проектной деятельности
https://portal.novsu.ru/study/newUniversity/i.1531736/?id=1651915
//////////////////////////



Пятница
Группа 5092

⏰ 10:00 - 11:45
Практика
📝 Русский язык и культура речи
Макаров Владлен Иванович
5поточная

⏰ 13:00 - 14:45
Практика
📝 Иностранный язык
Лебедева Елена Анатольевна
1331
ИГУМ, англ.язык, по верхней неделе

⏰ 14:00 - 14:45
Практика
📝 История России
Борисевич Даниил Андреевич
с использованием ДОТ

⏰ 15:00 - 15:45
Лекция
📝 История России
Матвеев Олег Владимирович
с использованием ДОТ

⏰ 16:00 - 16:45
Лекция
📝 Основы российской государственности
Хвощевская Ирина Валерьевна
с использованием ДОТ
///////////////////////////


Суббота
Группа 5092

⏰ 14:00 - 14:45
Лекция
📝 Психология
Гаджибабаева Джавганат Ражидиновна
с использованием ДОТ

⏰ 15:00 - 17:45
Лекция
📝 Основы программирования: Алгоритмические языки и программирование.
Винник Л. И.
2поточная

⏰ 15:00 - 15:45
Лекция
📝 Правоведение
Антонова Татьяна Александровна
с использованием ДОТ, с 15.11.

⏰ 16:00 - 16:45
Практика
📝 Правоведение
Антонова Татьяна Александровна
с использованием ДОТ, с 15.11.

⏰ 17:00 - 17:45
Практика
📝 Психология
Птущенко Н. С.
с использованием ДОТ

⏰ 18:00 - 18:45
Практика
📝 Иностранный язык
Лебедева Елена Анатольевна
с использованием ДОТ`,
        '5093': 'Пока отсутствует расписание',
        '5094': 'Пока отсутствует расписание',
      },
      '2': {}, '3': {}, '4': {}
    },
    'MI': {
      '1': { '101': 'Пока отсутствует расписание' },
      '2': {}, '3': {}, '4': {}
    }
  };

  @Start()
  async start(@Ctx() ctx: Context) {
    const from = ctx.from;
    if (!from) return;

    await this.prisma.user.upsert({
      where: { telegramId: String(from.id) },
      update: {},
      create: {
        telegramId: String(from.id),
        username: from.username ?? null,
        firstName: from.first_name ?? null,
      },
    });

    await ctx.reply(
      `Привет, ${from.first_name ?? 'пользователь'}! 👋\nВыберите свой институт 👇`,
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '📘 МИ', callback_data: 'inst_MI' },
              { text: '⚛️ ПТИ', callback_data: 'inst_PTI' },
            ],
            [{ text: '❓ Помощь', callback_data: 'help' }],
          ],
        },
      },
    );
  }

  @Action(/inst_.+/)
  async onInstitute(@Ctx() ctx: Context) {
    const from = ctx.from;
    if (!from) return;

    const instCode = (ctx.callbackQuery as any).data.replace('inst_', '');

    await this.prisma.user.update({
      where: { telegramId: String(from.id) },
      data: { institut: instCode },
    });

    await ctx.answerCbQuery();
    await ctx.reply(`✅ Институт выбран: ${instCode}\nТеперь выберите курс:`, {
      reply_markup: {
        inline_keyboard: [
          [
            { text: '1️⃣ Курс', callback_data: 'course_1' },
            { text: '2️⃣ Курс', callback_data: 'course_2' },
          ],
          [
            { text: '3️⃣ Курс', callback_data: 'course_3' },
            { text: '4️⃣ Курс', callback_data: 'course_4' },
          ],
        ],
      },
    });
  }

  @Action(/course_.+/)
  async onCourse(@Ctx() ctx: Context) {
    const from = ctx.from;
    if (!from) return;

    const course = (ctx.callbackQuery as any).data.replace('course_', '');

    await this.prisma.user.update({
      where: { telegramId: String(from.id) },
      data: { course: Number(course) },
    });

    await ctx.answerCbQuery();
    await ctx.reply(`✅ Курс ${course} выбран.\nТеперь выберите группу:`, {
      reply_markup: {
        inline_keyboard: [
          [
            { text: '5092', callback_data: 'group_5092' },
            { text: '5093', callback_data: 'group_5093' },
          ],
          [{ text: '5094', callback_data: 'group_5094' }],
        ],
      },
    });
  }

  @Action(/group_.+/)
  async onGroup(@Ctx() ctx: Context) {
    const from = ctx.from;
    if (!from) return;

    const group = (ctx.callbackQuery as any).data.replace('group_', '');

    await this.prisma.user.update({
      where: { telegramId: String(from.id) },
      data: { group },
    });

    await ctx.answerCbQuery();

    const user = await this.prisma.user.findUnique({
      where: { telegramId: String(from.id) },
    });

    if (!user?.institut || !user?.course) {
      await ctx.reply('Ошибка: институт или курс не выбран');
      return;
    }

    const schedule = this.schedules[user.institut]?.[String(user.course)]?.[group]
      ?? `Для института ${user.institut}, курса ${user.course}, группы ${group} пока нет расписания 📭`;

    await ctx.reply(`✅ Группа ${group} выбрана.\n\n${schedule}`);
  }
}
