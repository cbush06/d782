import { Module } from "@nestjs/common";
import { HealthModule } from "./health/health.module";
import { IndexController } from "./index.controller";

@Module({
    imports: [HealthModule],
    controllers: [IndexController],
    providers: [],
})
export class AppModule {}
