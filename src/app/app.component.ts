import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'tdForm';

  // @ViewChild('signUpForm') signUpForm !: NgForm

  // onSubmit(){
  //   console.log(this.signUpForm)
  // }

  @ViewChild('signUpForm') signUpForm !: NgForm

  onSubmit(){
    console.log(this.signUpForm)
    
  }
@ViewChild('signInForm') signInForm !: NgForm

onSignIn(){
  console.log(this.signInForm)
}

}
