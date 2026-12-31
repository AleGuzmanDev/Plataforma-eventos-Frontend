
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControlOptions
} from "@angular/forms";

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {


  
   loginForm!: FormGroup;
  constructor(private formBuilder: FormBuilder) { 
    this.crearFormulario();
  }


  private crearFormulario() {
  this.loginForm = this.formBuilder.group({
  
   email: ['', [Validators.required, Validators.email]],
   password: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(7)]],
  
 },
   
 );

}



public ingresar() {
   console.log(this.loginForm.value);
}





}
