import {
  Body,
  Controller,
  Header,
  HttpCode,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtGuard } from '../auth/jwt.guard';
import { AiService } from './ai.service';
import { CreatePlanDraftDto } from './dto/create-plan-draft.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Post('plan-draft')
  @UseGuards(JwtGuard)
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  createPlanDraft(@Body() dto: CreatePlanDraftDto) {
    return this.ai.generatePlanDraft(dto.prompt);
  }
}
