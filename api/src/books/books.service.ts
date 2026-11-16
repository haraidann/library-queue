import { Injectable } from '@nestjs/common';

@Injectable()
export class BooksService {

  private books = [
    { id: '1', title: 'Мастер и Маргарита', author: 'М. Булгаков' },
  ];

  findAll() { return this.books; }
}
