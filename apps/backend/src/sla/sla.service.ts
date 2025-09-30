import { Injectable } from '@nestjs/common';
import { DateTime } from 'luxon';
import { SLAPolicy } from 'src/entities/sla-policy.entity';

interface SlaTargets {
  firstResponseTargetAt: Date;
  resolutionTargetAt: Date;
}

@Injectable()
export class SlaService {
  private readonly START_HOUR = 9;
  private readonly END_HOUR = 17;
  calculateSlaDate(startDate: Date, minutes: number): Date {
    let current = DateTime.fromJSDate(startDate, { zone: 'America/Bogota' });
    let remainingMinutes = minutes;

    while (remainingMinutes > 0) {
      if (current.weekday >= 6) {
        current = current
          .plus({ days: 1 })
          .startOf('day')
          .set({ hour: this.START_HOUR });
        continue;
      }

      if (current.hour < this.START_HOUR) {
        current = current.set({ hour: this.START_HOUR });
      } else if (current.hour >= this.END_HOUR) {
        current = current
          .plus({ days: 1 })
          .startOf('day')
          .set({ hour: this.START_HOUR });
        continue;
      }
      const endOfDay = current.set({ hour: this.END_HOUR });
      const workingMinutesToday = endOfDay.diff(current, 'minutes').minutes;

      if (remainingMinutes <= workingMinutesToday) {
        current = current.plus({ minutes: remainingMinutes });
        remainingMinutes = 0;
      } else {
        remainingMinutes -= workingMinutesToday;
        current = endOfDay
          .plus({ days: 1 })
          .startOf('day')
          .set({ hour: this.START_HOUR });
      }
    }

    return current.toJSDate();
  }

  calculateSlaTargets(policy: SLAPolicy): SlaTargets {
    const now = new Date();
    const firstResponseTargetAt = new Date(
      now.getTime() + policy.firstResponseTargetMinutes * 60000,
    );
    const resolutionTargetAt = new Date(
      now.getTime() + policy.resolutionTargetMinutes * 60000,
    );

    return {
      firstResponseTargetAt,
      resolutionTargetAt,
    };
  }
}
