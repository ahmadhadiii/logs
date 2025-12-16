import { Controller, Get, Post, Body, Patch, Param, Delete, Injectable, Query, Request } from '@nestjs/common';
import { BlogsService } from './blogs.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { PrismaService, } from 'src/prisma.service';
import {QueryBlogDto } from './dto/query-blog-dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { UseGuards } from '@nestjs/common';
import { Roles } from 'src/enums/roles.decorator';
import { RolesGuard } from 'src/enums/roles.guard';
import { Role } from '@prisma/client';


@Controller('blogs')
@UseGuards(AuthGuard, RolesGuard)
export class BlogsController {
  constructor(private readonly blogsService: BlogsService, private prisma: PrismaService) {}

  @Get()
  async list (@Query()query: QueryBlogDto, @Request()request){

  console.log("usertoken",request["user"])

    const blog = await this.blogsService.findAll(query)
    return blog
  }

  @Post()
  create(@Body() createBlogDto: CreateBlogDto, @Request()request) {

    const userId = request["user"].id
  
    return this.blogsService.create(createBlogDto,userId);
  }

   


  @Get(':id')
  @Roles(Role.USER)
  findOne(@Param('id') id: string) {
    return this.blogsService.findOne(Number(id));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBlogDto: UpdateBlogDto) {
    return this.blogsService.updated(+id, updateBlogDto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.blogsService.deleteuser(+id);
  }
}
