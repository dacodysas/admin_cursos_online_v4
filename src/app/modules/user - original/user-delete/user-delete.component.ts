import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UserService } from '../service/user.service';
import { ToastrService } from 'ngx-toastr';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-user-delete',
  templateUrl: './user-delete.component.html',
  styleUrls: ['./user-delete.component.scss']
})
export class UserDeleteComponent implements OnInit{

  @Input() user:any;
  @Output() userDelete:EventEmitter<any> = new EventEmitter();

  isLoading:any = null;

  constructor(
        public userService:UserService,
        public toat:ToastrService,
        public modal:NgbActiveModal,
      ){  }
  ngOnInit(){
    this.isLoading = this.userService.isLoading$;
  }

  delete(){
    this.userService.deleteUser(this.user.id).subscribe((resp:any)=> {
      //console.log(resp);
      this.userDelete.emit('');
      this.modal.dismiss();
    });
  }

}
