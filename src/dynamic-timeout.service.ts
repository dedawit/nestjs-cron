import { Injectable, Logger } from '@nestjs/common';
import { SchedulerRegistry, Timeout } from '@nestjs/schedule';

@Injectable()
export class DynamicTimeoutService {
  private readonly logger = new Logger(DynamicTimeoutService.name);

  constructor(private readonly schedulerRegistry: SchedulerRegistry) {}

  // Creates dynamic-timeout after 5 seconds and registers it with SchedulerRegistry
  @Timeout('create-dynamic-timeout', 5000)
  createDynamicTimeout() {
    const timeout = setTimeout(() => {
      this.logger.log('[dynamic-timeout] fired after 10 seconds');
    }, 10000);

    this.schedulerRegistry.addTimeout('dynamic-timeout', timeout);
    this.logger.log(
      'dynamic-timeout created and registered (fires in 10 seconds)',
    );

    // getTimeout() - retrieves the registered timeout reference
    const ref = this.schedulerRegistry.getTimeout('dynamic-timeout');
    this.logger.log(`getTimeout() — timeout ref retrieved, id: ${ref}`);
  }

  // Deletes dynamic-timeout after 20 seconds (before it fires)
  @Timeout('delete-dynamic-timeout', 20000)
  deleteDynamicTimeout() {
    this.schedulerRegistry.deleteTimeout('dynamic-timeout');
    this.logger.log('dynamic-timeout deleted after 20 seconds ');
  }
}
