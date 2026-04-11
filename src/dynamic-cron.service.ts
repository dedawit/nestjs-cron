import { Injectable, Logger } from '@nestjs/common';
import { SchedulerRegistry, Timeout } from '@nestjs/schedule';
import { CronJob, CronTime } from 'cron';
import { DateTime } from 'luxon';

@Injectable()
export class DynamicCronService {
  private readonly logger = new Logger(DynamicCronService.name);

  constructor(private readonly schedulerRegistry: SchedulerRegistry) {}

  // Creates dynamic-job after 10 seconds and demonstrates all scheduler methods
  @Timeout('create-dynamic-cron', 10000)
  async createDynamicCron() {
    const job = new CronJob('* * * * * *', () => {
      this.logger.log('[dynamic-job] tick');
    });

    this.schedulerRegistry.addCronJob('dynamic-job', job);
    job.start();
    this.logger.log('dynamic-job created and started (every second)');

    const cronJob = this.schedulerRegistry.getCronJob('dynamic-job');

    // stop() - stops the running cron job
    cronJob.stop();
    this.logger.log('stop()     — dynamic-job stopped');

    // start() - restarts the stopped cron job
    cronJob.start();
    this.logger.log('start()    — dynamic-job restarted');

    // setTime() - stops the job and restarts it with a new schedule (every 5 seconds)
    cronJob.setTime(new CronTime('*/5 * * * * *'));
    cronJob.start();
    this.logger.log(
      'setTime()  — schedule changed to every 5 seconds, job restarted',
    );

    // wait 5 seconds so the job executes at least once before checking lastDate()
    await new Promise((resolve) => setTimeout(resolve, 5000));

    // lastDate() - returns last DateTime of execution (null if not yet executed)
    this.logger.log(
      `lastDate() — last execution: ${cronJob.lastDate() ? DateTime.fromJSDate(cronJob.lastDate()!) : 'not yet executed'}`,
    );

    // nextDate() - returns next DateTime of execution as a luxon DateTime
    this.logger.log(`nextDate() — next execution: ${cronJob.nextDate()}`);
  }

  // Stops and deletes dynamic-job after 30 seconds
  @Timeout('delete-dynamic-cron', 30000)
  deleteDynamicCron() {
    const cronJob = this.schedulerRegistry.getCronJob('dynamic-job');
    cronJob.stop();
    this.schedulerRegistry.deleteCronJob('dynamic-job');
    this.logger.log('dynamic-job stopped and deleted after 30 seconds');
  }
}
