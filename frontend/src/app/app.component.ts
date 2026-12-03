import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Vehicule {
  idVehicule: number;
  immatriculation: string;
  marque: string;
  modele: string;
  categorie: string;
  tarifJournalier: number;
  statut: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private http = inject(HttpClient);
  vehicules: Vehicule[] = [];
  erreur = '';

  ngOnInit(): void {
    this.http.get<Vehicule[]>('/api/vehicules').subscribe({
      next: (data) => (this.vehicules = data),
      error: () => (this.erreur = 'Impossible de charger les véhicules')
    });
  }
}
