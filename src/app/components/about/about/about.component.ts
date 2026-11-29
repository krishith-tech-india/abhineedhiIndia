import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { QualityComponent } from '../quality/quality.component';
import { CardsComponent } from '../cards/cards.component';
import { FooterComponent } from '../../common/footer/footer.component';
import { AboutComponent as HomeAboutComponent } from '../../home/about/about.component';
import { ObserveElementDirective } from '../../../Directives/observer/observe-element.directive';
import { AboutOurManagingDirectorsComponent } from '../about-our-managing-directors/about-our-managing-directors.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [NgFor, QualityComponent, CardsComponent, FooterComponent,HomeAboutComponent, ObserveElementDirective, AboutOurManagingDirectorsComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
    
	about: any = {
		title: "Abhinitee India",
		imgUrl: "/assets/Images/MANUFACTURING-COMPETENCY/VMC/DSC04627.JPG",
		storyHeading: null,
		descriptionHeader: "Abhinitee India",
		story: "AbhiniteeIndia stands at the forefront of precision engineering, specializing in the manufacturing of a diverse range of dies tailored to meet the exacting needs of industries worldwide. With a focus on excellence and innovation, we take pride in our expertise in High-Pressure Die Casting (HPDC), delivering superior quality dies that elevate production efficiency and product integrity. While our proficiency in Low-Pressure Die Casting (LPDC) and other casting techniques remains unparalleled, it is our mastery of HPDC that truly sets us apart. Combining cutting-edge technology with meticulous craftsmanship, we strive to exceed industry standards and surpass client expectations at every turn. Partner with AbhiniteeIndia for precision, reliability, and innovation in die manufacturing, where HPDC takes center stage in our commitment to excellence"
	}

	onElementIntersecting(element: HTMLElement, cssClassName: string) {
		element.classList.add('animate__animated')
		element.classList.add(cssClassName)
	}

	directors : any[] =[
		{
			designation : 'DIRECTOR',
			Name : 'MR. JITENDRA INGALE',
			Education : 'B.E. (Mechanical)',
			Age : '63',
			Spe : 'Die Design, Development & Manufacturing',
			Img : '/assets/Images/Director/Mr.JitendraIngale.jpg',
			Achievements : 'SMED In PDC Dies Execution, Designed Automated Design Software - PROMOULD, PDC Dies Upto 1800T, Self Sufficient In-House Machining Upto 90%'
		},
		{
			designation : 'DIRECTOR',
			Name : 'MR. MANGESH THORAT',
			Education : 'B.E. (Mechanical)',
			Age : '63',
			Spe : 'Die Design, Development & Manufacturing',
			Img : '/assets/Images/Director/Mr.MangeshThorat2.jpg',
			Achievements : 'SMED In PDC Dies Execution, Designed Automated Design Software - PROMOULD, PDC Dies Upto 1800T, Self Sufficient In-House Machining Upto 90%'
		},
		{
			designation : 'MANAGING DIRECTOR',
			Name : 'MR. NITEEN JADHAV',
			Education : 'B.E. (Mechanical)',
			Age : '63',
			Spe : 'Die Design, Development & Manufacturing',
			Img : '/assets/Images/Director/Mr.NiteenJadhav.jpg',
			Achievements : 'SMED In PDC Dies Execution, Designed Automated Design Software - PROMOULD, PDC Dies Upto 1800T, Self Sufficient In-House Machining Upto 90%'
		},
		{
			designation : 'DIRECTOR',
			Name : 'MR. HARISH SHRIRAO',
			Education : 'B.E. (Mechanical)',
			Age : '63',
			Spe : 'Die Design, Development & Manufacturing',
			Img : '/assets/Images/Director/Mr.HarishShrirao.jpg',
			Achievements : 'SMED In PDC Dies Execution, Designed Automated Design Software - PROMOULD, PDC Dies Upto 1800T, Self Sufficient In-House Machining Upto 90%'
		},
		{
			designation : 'DIRECTOR',
			Name : 'MISS. VIDULA AHER',
			Education : 'B.E. (Mechanical)',
			Age : '63',
			Spe : 'Die Design, Development & Manufacturing',
			Img : '/assets/Images/Director/vidhulaaahir.jpg',
			Achievements : 'SMED In PDC Dies Execution, Designed Automated Design Software - PROMOULD, PDC Dies Upto 1800T, Self Sufficient In-House Machining Upto 90%'
		}
		
	] 
}
