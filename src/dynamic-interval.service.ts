import { Injectable, Logger } from '@nestjs/common';
import { SchedulerRegistry, Timeout } from '@nestjs/schedule';

@Injectable()
export class DynamicIntervalService {
  private readonly logger = new Logger(DynamicIntervalService.name);

  constructor(private readonly schedulerRegistry: SchedulerRegistry) {}

  // Creates dynamic-interval after 5 seconds and registers it with SchedulerRegistry
  @Timeout('create-dynamic-interval', 5000)
  createDynamicInterval() {
    const interval = setInterval(() => {
      this.logger.log('[dynamic-interval] tick every 2 seconds');
    }, 2000);

    this.schedulerRegistry.addInterval('dynamic-interval', interval);
    this.logger.log('dynamic-interval created and started (every 2 seconds)');

    // getInterval() - retrieves the registered interval reference
    const ref = this.schedulerRegistry.getInterval('dynamic-interval');
    this.logger.log(`getInterval() — interval ref retrieved, id: ${ref}`);
  }

  // Deletes dynamic-interval after 20 seconds
  @Timeout('delete-dynamic-interval', 20000)
  deleteDynamicInterval() {
    this.schedulerRegistry.deleteInterval('dynamic-interval');
    this.logger.log('dynamic-interval deleted after 20 seconds');
  }
}
