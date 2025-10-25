import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../service/api.service';
import { OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { EnderecoModalComponent } from './endereco-modal/endereco-modal.component';
import { EnderecoProps } from './endereco-modal/endereco-modal.component';
import swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  imports: [CommonModule],
})
export class HomeComponent implements OnInit {
  loading: boolean = true;
  isEdit: boolean = false;
  enderecos: EnderecoProps[] = [];

  constructor(
    private apiService: ApiService,
    private dialog: MatDialog,
  ) 
  {}

    ngOnInit() {
        this.getItems();
    }

    openCadastroModal(): void {
        const dialogRef = this.dialog.open(EnderecoModalComponent, {
        });

        dialogRef.afterClosed().subscribe(() => {
            this.getItems();
        });
    }

    openEditCadastroModal(endereco: EnderecoProps | null): void {
        const dialogRef = this.dialog.open(EnderecoModalComponent, {
            data: {
                ...endereco
            },
        });

        dialogRef.afterClosed().subscribe(() => {
            this.getItems();
        });
    }

    excluirEndereco(id: number): void {
        swal.fire({
            title: 'Confirmação',
            text: 'Tem certeza que deseja excluir este endereço?',
            icon: 'warning',
            confirmButtonText: 'Sim, excluir',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: "#d33",
            showCancelButton: true,
        }).then((result) => {
            if (result.isConfirmed) {
                this.apiService.delete(id).subscribe(response => {
                    if (response.success) {
                        swal.fire({
                            title: 'Sucesso',
                            text: 'Endereço excluído com sucesso!',
                            icon: 'success',
                        })
                        this.getItems();
                    } else {
                        swal.fire({
                            title: 'Erro',
                            text: 'Erro ao excluir endereço.',
                            icon: 'error',
                        });
                    }
                });
            } else {
                swal.fire({
                    title: 'Erro',
                    text: 'Erro ao excluir endereço.',
                    icon: 'error',
                });
            }
        });
    }

    getItems(): void {
        this.apiService.get().subscribe(response => {
            if (response.success) {
                this.enderecos = response.enderecos;
                this.loading = false;
            }
    });
    }
}