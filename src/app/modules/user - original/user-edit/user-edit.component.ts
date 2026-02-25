import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UserService } from '../service/user.service';
import { ToastrService } from 'ngx-toastr';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-user-edit',
  templateUrl: './user-edit.component.html',
  styleUrls: ['./user-edit.component.scss']
})

export class UserEditComponent implements OnInit {

  @Input() user:any;
  @Output() userEdit:EventEmitter<any> = new EventEmitter();
  
    name:any = null;
    surname:any = null;
    email:any = null;
    password:any = null;
    confirmation_password:any = null;

    state:any = 1;

    imagen_previsualizada:any = './assets/media/avatars/300-6.jpg';
    FILE_AVATAR:any = null;

    isLoading:any = null;
        
    constructor(
      public userService:UserService,
      public toat:ToastrService,
      public modal:NgbActiveModal,
    ){  }
  
    ngOnInit(): void{
      this.isLoading = this.userService.isLoading$;
      //this.modal.dismiss();
      this.name = this.user.name;
      this.surname = this.user.surname;
      this.email = this.user.email;
      this.state = this.user.state;
      this.imagen_previsualizada = this.user.avatar;
    }
  
    processAvatar($event:any){
      if ($event.target.files[0].type.indexOf('image') < 0) {
        this.toat.error('Solamente se aceptan imagenes', 'VALIDACIÓN');    
        return;
      }
      this.FILE_AVATAR = $event.target.files[0];
      let reader = new FileReader();
      reader.readAsDataURL(this.FILE_AVATAR);
      reader.onloadend =  () => this.imagen_previsualizada = reader.result;
    }
  
    store(){
      if (!this.name || !this.surname || !this.email) {
        this.toat.error('Necesitas llenar todos los campos', 'VALICACIÓN');       
      } 
      if (this.password) {
        if (this.password != this.confirmation_password) {
        this.toat.error('Las contraseñas no son iguales', 'VALICACIÓN');        
        }        
      } 
      
      let formData = new FormData();
  
      formData.append('name', this.name);
      formData.append('surname', this.surname); 
      formData.append('email', this.email);
      formData.append('state', this.state);
      if (this.password) {
        formData.append('password', this.password);
      }

      if (this.FILE_AVATAR) {
        formData.append('imagen', this.FILE_AVATAR);        
      }     
      
      
      this.userService.update(formData, this.user.id).subscribe((resp:any) => {
        console.log(resp);
        this.userEdit.emit(resp.user);
        this.toat.success('El usuario se actualizo correctamente', 'VALICACIÓN'); 
        this.modal.close()
      });
  
             
    }

}





