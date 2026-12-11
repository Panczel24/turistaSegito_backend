import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { TuristaSegitoModule } from './turista-segito/turista-segito.module.js';
import { TownsModule } from './towns/towns.module.js';
import { PoitypesModule } from './poitypes/poitypes.module.js';
import { PoisModule } from './pois/pois.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), TuristaSegitoModule, TownsModule, PoitypesModule, PoisModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
