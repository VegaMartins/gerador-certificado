import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./_components/navbar/navbar";
import { PrimaryButton } from "./_components/primary-button/primary-button";
import { SecondaryButton } from "./_components/secondary-button/secondary-button";
import { ItemCertificado } from "./_components/item-certificado/item-certificado";
import { BaseUi } from "./_components/base-ui/base-ui";
import { Certificados } from "./pages/certificados/certificados";
import { CommonModule } from '@angular/common';
import { CertificadoService } from './_services/certificado';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, BaseUi, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  protected readonly title = signal('gerador-certificado');

  constructor(private certificadoService: CertificadoService){}

  ngOnInit(): void {
   const certificados = localStorage.getItem('certificados');
   this.certificadoService.certificados = certificados ? JSON.parse(certificados) : [];
  }
}
