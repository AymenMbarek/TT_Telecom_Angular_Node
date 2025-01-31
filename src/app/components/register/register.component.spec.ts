<form (ngSubmit)="onRegister()" #registerForm = "ngForm" >
  <div class="form-group" >
    <label for= "email" > Email </label>
      < input
      type = "email"
      id = "email"
      name = "email"
  [(ngModel)] = "email"
required
class="form-control"
  />
  </div>

  < div class="form-group" >
    <label for= "password" > Mot de passe </label>
      < input
      type = "password"
id = "password"
name = "password"
[(ngModel)] = "password"
required
class="form-control"
  />
  </div>

  < button type = "submit" class="btn-register"[disabled] = "registerForm.invalid" >
    S'inscrire
      </button>

      < p > Déjà un compte ? <a routerLink="/login" > Se connecter < /a></p >
        </form>
