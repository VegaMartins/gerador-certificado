import { CommonModule, NgClass } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule } from "@angular/router";


@Component({
  selector: 'app-navbar', // nome do componente
  imports: [RouterLink, RouterLinkActive, RouterModule, NgClass, CommonModule], // importar as bib que vou usart nesse compnentes
  templateUrl: './navbar.html', // referencia  arquivos html
  styleUrl: './navbar.css', // referencia  arquivos html
})
export class Navbar {}

