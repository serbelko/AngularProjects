import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';
import { GoogleAuthProvider } from '@angular/fire/auth';
import { ToastService } from './toastr.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private fireauth: AngularFireAuth, private router: Router, private toastr: ToastService) { }
  message: string = ''

  // Уведомления при входе в систему

  OnShowLoginSuccess(){
   this.toastr.showLoginSucces();
  }

  OnShowLoginError(){
    this.toastr.showLoginError();
  }

  OnShowLoginInfo(){
    this.toastr.showLoginInfo();
  }

  // Уведомления при регистрации

   OnShowRegistrationSuccess(){
    this.toastr.showRegistrationSucces();
   }

   OnShowRegistrationWarning(){
     this.toastr.showRegistrationWarning();
  }

  // Уведомление при выходе из системы

  OnShowUserLoggedOutInfo(){
    this.toastr.showUserLoggedOutInfo();
 }

   // Уведомления при восстановлении пароля

   OnShowForgotPasswordInfo(){
    this.toastr.showForgotPasswordInfo();
 }

 OnShowForgotPasswordError(){
  this.toastr.showForgotPasswordError();
}
  // Метод входа в систему

  login(email : string, password : string): void {
    this.fireauth.signInWithEmailAndPassword(email,password).then( res => {
        localStorage.setItem('token','true');

        if(res.user?.emailVerified == true){
          this.OnShowLoginSuccess();
          this.router.navigate(['dashboard']);
        } else{
          this.router.navigate(['login']);
          this.OnShowLoginInfo();
        }

    }, err => {
        this.OnShowLoginError();
        this.router.navigate(['/login']);
    })
  }

 // Метод регистрации

 register(email : string, password : string) {
  this.fireauth.createUserWithEmailAndPassword(email, password).then( res => {
    this.OnShowForgotPasswordInfo();
    this.OnShowRegistrationSuccess();
    this.sendEmailForVarification(res.user);
    this.router.navigate(['/login']);
  }, err => {
    this.OnShowRegistrationWarning();
    this.router.navigate(['/register']);
  })
}

 // Метод выхода из системы

  logout() {
    this.OnShowUserLoggedOutInfo();
    this.fireauth.signOut().then(() =>{
      localStorage.removeItem('token');
      this.router.navigate(['/login']);
    }, err => {
      alert(err.message);
    })
  }

  // Метод восстановления пароля

 forgotPassword(email : string){
    this.fireauth.sendPasswordResetEmail(email).then(() => {
      this.OnShowForgotPasswordInfo();
      this.router.navigate(['/login']);
    }, err => {
      this.OnShowForgotPasswordError();
    })
 }


  // Подтверждение email
  sendEmailForVarification(user : any) {
    console.log(user);
    user.sendEmailVerification().then((res : any) => {
      this.router.navigate(['/login']);
    }, (err : any) => {
      this.OnShowForgotPasswordError();
    })
  }

    // Вход через Google
    googleSignIn() {
      return this.fireauth.signInWithPopup(new GoogleAuthProvider).then(res => {

        this.router.navigate(['/dashboard']);
        localStorage.setItem('token',JSON.stringify(res.user?.uid));
        this.OnShowRegistrationSuccess();

      }, err => {
        this.OnShowRegistrationWarning();
      })
    }
}
