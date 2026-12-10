import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Param,
  Post,
  Query,
  Redirect,
  Req,
} from '@nestjs/common';
import { isString } from '@nestjs/common/internal';
import { Observable } from 'rxjs/internal/Observable';
import { of } from 'rxjs/internal/observable/of';
import { z } from 'zod';
import { CreateCatDto } from './dto/create-cat.dto.js';

@Controller('cats')
export class CatsController {
  // @Get()
  // findAll(): string {
  //   return 'This action returns all cats';
  // }
  // @Get()
  // findAll(@Req() request: Request): string {
  //   return 'This action returns all cats';
  // }
  // @Post()
  // create(@Body({ schema: createCatSchema }) createCatDto: CreateCatDto) {
  //   return this.catsService.create(createCatDto);
  // }
  // @Get(':id')
  // findOne(
  //   @Param('id', { schema: z.coerce.number().int().positive() }) id: number,
  // ) {
  //   return this.catService.findOne(id);
  // }
  // @Post()
  // create(): string{
  //   return 'This action adds a new cat'
  // }
  // @Get()
  // findAll(): string{
  //   return 'This action returns all cats'
  // }
  // @Get('abcd/*')
  // findAll() {
  //   return 'This route use a wildcard';
  // }
  // @Post()
  // @Header('Cache-Control', 'no-store')
  // // @HttpCode(201)
  // create() {
  //   return 'This action adds a new cat';
  // }
  // @Get('docs')
  // @Redirect('https://docs.nestjs.com', 302)
  // getDocs(@Query('version') version: string) {
  //   if (version && version === '5') {
  //     return { url: 'https://docs.nestjs.com/v5/' };
  //   }
  // }
  // @Get(':id')
  // findOne(@Param() params: any): string {
  //   console.log(isString(params.id));
  //   return `This action returns a #${params.id} cat`;
  // }
  // @Get()
  // async findAll(): Promise<any[]> {
  //   return [];
  // }
  // @Get()
  // findAll(): Observable<any[]> {
  //   return of([]);
  // }
  @Post()
  async create(@Body() createCatDto: CreateCatDto) {
    return 'This action adds a new cat'
  }
  @Get()
  async findAll(@Query('age') age: number, @Query('bread') bread: string) {
    return `This action returns all cats with age ${age} and bread ${bread}`
  }
}
