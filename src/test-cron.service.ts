import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression, Interval, Timeout } from '@nestjs/schedule';

@Injectable()
export class TestCronService {
  private readonly logger = new Logger(TestCronService.name);

  // Runs every minute using asterisk expression
  @Cron('* * * * *', {
    name: 'asterisk-every-minute',
    timeZone: 'Africa/Addis_Ababa',
  })
  handleAsteriskEveryMinute() {
    this.logger.log('Running cron: asterisk-every-minute');
  }

  // Runs every minute using CronExpression enum
  @Cron(CronExpression.EVERY_MINUTE, {
    name: 'enum-every-minute',
    timeZone: 'Africa/Addis_Ababa',
  })
  handleEnumEveryMinute() {
    this.logger.log('Running cron: enum-every-minute');
  }

  // Runs every 2 seconds using declarative interval
  @Interval('every-2-seconds', 2000)
  handleEvery2Seconds() {
    this.logger.log('declarative interval every 2 seconds (2000ms)');
  }

  // Runs once after 5 seconds using declarative timeout
  @Timeout('after-5-seconds', 5000)
  handleAfter5Seconds() {
    this.logger.log('declarative timeout after 5 seconds (5000ms)');
  }
}
