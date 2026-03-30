import { Component, input, Input } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-postdetails',
  imports: [JsonPipe],
  templateUrl: './postdetails.html',
  styleUrl: './postdetails.css',
})
export class Postdetails {
  // post: any = input()
  @Input()post:any
}
