import { Component } from '@angular/core';
import { SectionComponent } from '../../common/section/section.component';
import { NgFor } from '@angular/common';
import { LeftArrowComponent } from '../../common/left-arrow/left-arrow.component';
import { RightArrowComponent } from '../../common/right-arrow/right-arrow.component';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [SectionComponent,NgFor,LeftArrowComponent,RightArrowComponent],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.css'
})
export class ClientsComponent {

	clients: any[] = [
		{
		  heading : "Direct-clients",
		  clientUrls : [
			'/assets/Images/clients/Direct/1.TVS_logo.png',
			'/assets/Images/clients/Direct/10.wabco.png',
			'/assets/Images/clients/Direct/2.Volvo_Trucks_&_Bus_logo.jpg',
			'/assets/Images/clients/Direct/3.Royal-Enfield-Logo.png',
			'/assets/Images/clients/Direct/4.Mahindra-Logo.png',
			'/assets/Images/clients/Direct/5.Ford_logo_flat.svg.png',
			'/assets/Images/clients/Direct/6.Hero-Logo.png',
			'/assets/Images/clients/Direct/7.DANA.png',
			'/assets/Images/clients/Direct/8.CUMMINS.png',
			'/assets/Images/clients/Direct/9.boash.jpeg'
		  ],
		  animation: 'animate__fadeInLeft'
		},{
		  heading : "Our-clients",
		  clientUrls : [
			'/assets/Images/clients/inDirect/1.jpeg',
			'/assets/Images/clients/inDirect/2.jpeg',
			'/assets/Images/clients/inDirect/3.BAXY.jpg',
			'/assets/Images/clients/inDirect/3.jpeg',
			'/assets/Images/clients/inDirect/4.jpeg',
			'/assets/Images/clients/inDirect/5.jpeg',
			'/assets/Images/clients/inDirect/6.jpeg',
			'/assets/Images/clients/inDirect/7.jpeg',
			'/assets/Images/clients/inDirect/Alicon.jpeg',
			'/assets/Images/clients/inDirect/bajaj.jpeg',
			'/assets/Images/clients/inDirect/Cast-4-aluminium.jpeg',
			'/assets/Images/clients/inDirect/Endurance.jpeg',
			'/assets/Images/clients/inDirect/Jaya_Hind_Industries_logo.jpg',
			'/assets/Images/clients/inDirect/Linamar.jpeg',
			'/assets/Images/clients/inDirect/mareli-motherson.jpeg',
			'/assets/Images/clients/inDirect/Motherson-Sumi.jpg',
			'/assets/Images/clients/inDirect/Phoenix-Mecano.jpeg',
			'/assets/Images/clients/inDirect/Rockman.jpeg',
			'/assets/Images/clients/inDirect/Sandhar.jpeg',
			'/assets/Images/clients/inDirect/Spark-Minda.jpg',
			'/assets/Images/clients/inDirect/The-Metals-Company.jpeg',
			'/assets/Images/clients/inDirect/UNO-MINDA.jpg',
		  ],
		  animation: 'animate__fadeInRight'
		}
	]
}
