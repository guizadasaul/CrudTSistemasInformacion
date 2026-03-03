import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { User } from '../models/user';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html'
})
export class UsersComponent implements OnInit {

  users: User[] = [];

  newUser: User = {
    name: '',
    email: ''
  };

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  addUser() {
    if (!this.newUser.name || !this.newUser.email) return;

    this.userService.createUser(this.newUser).subscribe(() => {
      this.newUser = { name: '', email: '' };
      this.loadUsers();
    });
  }

  deleteUser(id?: number) {
    if (!id) return;

    this.userService.deleteUser(id).subscribe(() => {
      this.loadUsers();
    });
  }
}