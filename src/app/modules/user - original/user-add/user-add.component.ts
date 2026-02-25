import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../service/user.service';
  

@Component({
  selector: 'app-user-add',
  templateUrl: './user-add.component.html',
  styleUrls: ['./user-add.component.scss']
})
export class UserAddComponent implements OnInit {  
  @Output() userAdd:EventEmitter<any> = new EventEmitter();
  name:any = null;
  surname:any = null;
  email:any = null;
  password:any = null;
  confirmation_password:any = null;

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
    if (!this.name || !this.surname || !this.email || !this.password || !this.confirmation_password || !this.FILE_AVATAR) {
      this.toat.error('Necesitas lleanr todos los campos', 'VALICACIÓN');       
    } 
    if (this.password != this.confirmation_password) {
      this.toat.error('Las contraseñas no son iguales', 'VALICACIÓN');        
    }  
    
    let formData = new FormData();

    formData.append('name', this.name);
    formData.append('surname', this.surname); 
    formData.append('email', this.email);
    formData.append('password', this.password);
    formData.append('role_id', "1");
    formData.append('type_user', "1");
    formData.append('imagen', this.FILE_AVATAR);
    
    this.userService.register(formData).subscribe((resp:any) => {
      console.log(resp);
      this.userAdd.emit(resp.user);
      this.toat.success('Usuario registrado correctamente', 'VALICACIÓN'); 
      this.modal.close()
    });           
  }

}
