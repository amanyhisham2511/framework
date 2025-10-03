import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css']
})
export class PortfolioComponent {
  images: string[] = [
    'poert1.png',
    'port2.png',
    'port3.png',
    'poert1.png',
    'port2.png',
    'port3.png'
  ];

  selectedImage: string | null = null;

  openModal(img: string) {
    this.selectedImage = img;
    const modal = document.getElementById('imageModal');
    if (modal) {
      const bsModal = new (window as any).bootstrap.Modal(modal);
      bsModal.show();
    }
  }

  closeModal(event: MouseEvent) {
    if ((event.target as HTMLElement).id === 'imageModal') {
      const modal = document.getElementById('imageModal');
      if (modal) {
        const bsModal = (window as any).bootstrap.Modal.getInstance(modal);
        bsModal.hide();
      }
    }
  }
}
