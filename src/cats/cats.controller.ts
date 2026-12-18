import {

  Body,
  Controller,
  Delete,

  Get,

  HttpException,

  HttpStatus,

  Post,
  Res,
  UseFilters,

} from '@nestjs/common';
import { isString } from '@nestjs/common/internal';
import { CreateCatDto } from './dto/create-cat.dto.js';
import { CatsService } from './cats.service.js';
import { Cats } from './cats.interface.js';
import { ForbiddenException } from './forbidden.exception.js';
import { HttpExceptionFilter } from '../http-exception/http-exception.filter.js';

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
  // @Post()
  // async create(@Body() createCatDto: CreateCatDto) {
  //   return 'This action adds a new cat'
  // }
  // @Get()
  // async findAll(@Query('age') age: number, @Query('bread') bread: string) {
  //   return `This action returns all cats with age ${age} and bread ${bread}`
  // }
  // @Post()
  // create(@Body() createCatDto: CreateCatDto) {
  //   return 'This action adds a new cat'
  // }
  // @Get()
  // findAll(@Query() query: ListAllEntities) {
  //   return `This action return all cats (limits: ${query.limit} items)`
  // }
  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return `This action return a cat with id ${id}`
  // }
  // @Put(':id')
  // update(@Param('id') id: string, @Body() updateCatDto: UpdateCatDto) {
  //   return `This action updates a cat with id ${id}`
  // }
  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return `This action removes a cat with id ${id}`
  // }
  // @Post()
  // create(@Res() res: Response) {
  //   res.status(HttpStatus.CREATED).send();
  // }
  // @Get()
  // findAll(@Res() res: Response) {
  //   res.status(HttpStatus.OK).json([]);
  // }
  // constructor(private catsService: CatsService) { }
  // @Post()
  // async create(@Body() createCatDto: CreateCatDto) {
  //   this.catsService.create(createCatDto);
  // }
  // @Get()
  // async findAll(): Promise<Cats[]>{
  //   return this.catsService.findAll();
  // }
  // @Get()
  // async findAll() {
  //   throw new HttpException('Forbidden', HttpStatus.FORBIDDEN);
  // }
  // @Get()
  // async findAll() {
  //   try {
  //     await this.findAll();
  //   } catch (error) {
  //     throw new HttpException({
  //       status: HttpStatus.FORBIDDEN,
  //       error: 'This is a custom message',
  //     }, HttpStatus.FORBIDDEN, {
  //       cause: error
  //     })
  //   }
  // }
  // @Get()
  // async findAll() {
  //   throw new ForbiddenException();
  //   
  // }
  @Post()
  @UseFilters(new HttpExceptionFilter())
  async create(@Body() creatCatDto: CreateCatDto) {
    throw new ForbiddenException();
  }
}


