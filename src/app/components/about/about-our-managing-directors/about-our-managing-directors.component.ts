import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-about-our-managing-directors',
  standalone: true,
  imports: [],
  templateUrl: './about-our-managing-directors.component.html',
  styleUrl: './about-our-managing-directors.component.css'
})
export class AboutOurManagingDirectorsComponent {
	@Input() designation : string = ''
	@Input() Name : string = ''
	@Input() Education : string = ''
	@Input() Age : string = ''
	@Input() Spe : string = ''
	@Input() Img : string = ''
	@Input() Achievements : string = ''
}
