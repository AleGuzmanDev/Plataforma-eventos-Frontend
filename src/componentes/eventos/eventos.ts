import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators, AbstractControlOptions } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-eventos',
  imports: [ReactiveFormsModule],
  templateUrl: './eventos.html',
  styleUrl: './eventos.css',
})
export class Eventos {

  crearEventoForm!: FormGroup;


  tiposDeEvento: string[];
  estadoEvento: string[];

constructor(private formBuilder: FormBuilder) {
 this.crearFormulario();
 this.tiposDeEvento = ['MUSICALES', 'ARTE', 'DEPORTIVOS', 'FESTIVALES', 'OTROS']; 
 this.estadoEvento = ['ACTIVO', 'INACTIVO', 'CANCELADO']; 
}

private crearFormulario() {
  this.crearEventoForm = this.formBuilder.group({
   nombre: ['', [Validators.required]],
   direccion: ['', [Validators.required]],
   ciudad: [ '', [Validators.required]], 
   descripcion: ['', [Validators.required]],
   tipoEvento: ['', [Validators.required]],
   imagen: ['', [Validators.required]],     
   fecha: ['', Validators.required],                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     
   localidades: this.formBuilder.array([]),
   artista: ['', Validators.required],
   imagenLocalidades: ['', [Validators.required]],
   estadoEvento: ['',Validators.required]

 });
}

public onFileChange(event:any, tipo:string){
 if (event.target.files.length > 0) {
   const files = event.target.files;     


   switch(tipo){
     case 'localidades':
       this.crearEventoForm.get('imagenLocalidades')?.setValue(files[0]);
       break;
     case 'portada':
       this.crearEventoForm.get('imagenPortada')?.setValue(files[0]);
       break;
   }

 }
}

public crearEvento(){
 console.log(this.crearEventoForm.value);
}


}