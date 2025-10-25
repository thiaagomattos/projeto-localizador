import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import swal from 'sweetalert2';
import { OnInit } from '@angular/core';
import { ApiService } from '../../../service/api.service';
import { NgIf } from '@angular/common';

export interface EnderecoProps {
    id: number;
    cep: string;
    rua: string;
    numero: number | null;
    complemento: string;
    bairro: string;
    cidade: string;
    estado: string;
}

@Component({
    selector: 'app-endereco-modal',
    templateUrl: './endereco-modal.component.html',
    standalone: true,
    imports: [FormsModule, MatFormFieldModule, MatInputModule, NgIf],
})
export class EnderecoModalComponent implements OnInit {
    isEdit: boolean = false;
    isBuscandoCep: boolean = false;
    isCepValido: boolean = false;
    isSalvando: boolean = false;
    endereco: EnderecoProps = {
        id: 0,
        cep: '',
        rua: '',
        numero: null,
        complemento: '',
        bairro: '',
        cidade: '',
        estado: '',
    }

    constructor(
        @Inject(MAT_DIALOG_DATA) public data: EnderecoProps | null,
        public dialogRef: MatDialogRef<EnderecoModalComponent>,
        private apiService: ApiService
    ) {}

    ngOnInit(): void {
        if (this.data) {
            this.isEdit = true;
            this.endereco = this.data
        }
    }

    close(): void {
        this.dialogRef.close();
    }

    buscarCep(cep: string): void {
        if (/^\d{8}$/.test(cep)) {
            this.isBuscandoCep = true
            this.apiService.getCep(cep).subscribe((response) => {
            if (response.success) {
                swal.fire({
                    title: 'Sucesso',
                    text: 'CEP encontrado com sucesso!',
                    icon: 'success',
                })
                this.endereco = {
                    id: response.dados.id,
                    cep: cep,
                    rua: response.dados.rua,
                    numero: response.dados.numero,
                    complemento: response.dados.complemento ? response.dados.complemento : '',
                    bairro: response.dados.bairro,
                    cidade: response.dados.cidade,
                    estado: response.dados.estado,
                }
                this.isCepValido = true;
                this.isBuscandoCep = false;
            } else {
                swal.fire({
                    title: 'Erro',
                    text: 'CEP não encontrado.',
                    icon: 'error',
                })
                this.isCepValido = false;
                this.isBuscandoCep = false;
            }
        })
        } else {
            swal.fire({
                title: 'Erro',
                text: 'CEP inválido.',
                icon: 'error',
            });
        }
        
    }

    salvarEndereco(endereco: EnderecoProps): void {

        if (this.endereco.cep != '' 
            && this.endereco.rua != ''
            && this.endereco.bairro != ''
            && this.endereco.cidade != ''
            && this.endereco.estado != ''
            && this.endereco.numero != null
        ) {
            this.isSalvando = true;
            this.apiService.postEndereco(this.endereco, this.isEdit).subscribe(
                (response) => {
                    if (response.success) {
                        swal.fire({
                            title:'Sucesso',
                            text: this.isEdit? 'Endereço atualizado com sucesso!' : 'Endereço cadastrado com sucesso!',
                            icon:'success',
                        }).then(() => {
                            this.dialogRef.close(response);
                        });
                        } else {
                            swal.fire({
                                title:'Erro',
                                text: this.isEdit ? 'Erro ao atualizar endereço': 'Erro ao cadastrar endereço',
                                icon:'error',
                            });
                        }
                        },
                        (error) => {
                            swal.fire({
                                title: 'Erro',
                                text: this.isEdit ? 'Erro ao atualizar endereço': 'Erro ao cadastrar endereço',
                                icon: 'error',
                                allowOutsideClick: () => false,
                            });
                        })

        } else {
            swal.fire({
                title:'Erro',
                text:'Você deve preencher os campos obrigatórios',
                icon:'warning',
            });
        }
        this.isSalvando = false;
    }
}
