import { Component } from '@angular/core';
import { SectionComponent } from '../../common/section/section.component';
import { NgFor } from '@angular/common';
import { ObserveElementDirective } from '../../../Directives/observer/observe-element.directive';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [SectionComponent,NgFor,ObserveElementDirective],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.css'
})
export class ClientsComponent {

  clients: any[] = [
    {
      heading : "Direct-clients",
      clientUrls : [
        // '/assets/Images/clients/1.jpeg',
        // '/assets/Images/clients/2.jpeg',
        // '/assets/Images/clients/3.jpeg',
        // '/assets/Images/clients/4.jpeg',
        // '/assets/Images/clients/5.jpeg',
        // '/assets/Images/clients/6.jpeg',
        // '/assets/Images/clients/7.jpeg',
        // '/assets/Images/clients/8.jpeg',
        // '/assets/Images/clients/Alicon.jpeg',
        // '/assets/Images/clients/bajaj.jpeg'
        // '/assets/Images/clients/Bronze-Alu.jpeg'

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
        // '/assets/Images/clients/Cast-4-aluminium.jpeg',
        // '/assets/Images/clients/continental-engines.jpeg',
        // '/assets/Images/clients/Endurance.jpeg',
        // '/assets/Images/clients/Jaya_Hind_Industries_logo.jpg',
        // '/assets/Images/clients/Linamar.jpeg',
        // '/assets/Images/clients/mareli-motherson.jpeg',
        // '/assets/Images/clients/Motherson-Sumi.jpg',
        // '/assets/Images/clients/Phoenix-Mecano.jpeg',
        // '/assets/Images/clients/Rockman.jpeg',
        // '/assets/Images/clients/Sandhar.jpeg',
        // '/assets/Images/clients/Spark-Minda.jpg',
        // '/assets/Images/clients/techsence-engineering.jpeg',
        // '/assets/Images/clients/The-Metals-Company.jpeg',
        // '/assets/Images/clients/UNO-MINDA.jpg'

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

  onElementIntersecting(element: HTMLElement, cssClassName: string) {
    element.classList.add('animate__animated')
    element.classList.add(cssClassName)
  }
}
