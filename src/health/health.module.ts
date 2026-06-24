
import { Module } from '@nestjs/common';
import { HealthCheckService, TerminusModule } from '@nestjs/terminus';
import { HealthController } from './health.controller';


@Module({
    imports: [
        TerminusModule.forRoot({
            errorLogStyle: 'pretty',
        })
    ],
    controllers: [HealthController],
})
export class HealthModule { }
