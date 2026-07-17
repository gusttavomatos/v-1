import { Component } from '@angular/core';
import { EpiDetalhe } from '../epi-detalhe/epi-detalhe';

import { OnInit } from '../../../../node_modules/@angular/core/types/core';
import { EpiService } from '../epi';
import { Epi } from '../epi.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-epi-list',
  imports: [RouterModule, CommonModule],
  templateUrl: './epi-list.html',
  styleUrl: './epi-list.scss',
})

export class EpiList implements OnInit {
  epis: Epi[] = [];
  constructor(private epiService: EpiService) { }
  ngOnInit(): void{
  this.epiService.listar().subscribe({
  next: (epis) => this.epis = epis,
  error: (error) => console.error('Erro ao listar os EPIs:', error)
  });
  }
}