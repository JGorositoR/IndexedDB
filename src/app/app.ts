import { AfterViewInit, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxIndexedDBService } from 'ngx-indexed-db';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface User {
  id?: number;
  name: string;
  email: string;
}
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  users: User[] = [];
  name = '';
  email = '';

  isOnline = signal<boolean>(navigator.onLine);
  private onlineHandler = () => this.isOnline.set(true);
  private offlineHandler = () => this.isOnline.set(false);

  constructor(private dbService: NgxIndexedDBService) {}

  ngOnInit() {
    this.isOnline.set(navigator.onLine);
    window.addEventListener('online', this.onlineHandler);
    window.addEventListener('offline', this.offlineHandler);
  }

  ngAfterViewInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.dbService.getAll<User>('users').subscribe(users => this.users = users);
  }

  addUser() {
    if (!this.name || !this.email) return;
    this.dbService.add('users', { name: this.name, email: this.email }).subscribe(() => {
      this.loadUsers();
      this.name = '';
      this.email = '';
    });
  }

  deleteUser(id: number) {
    this.dbService.delete('users', id).subscribe(() => this.loadUsers());
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onlineHandler);
    window.removeEventListener('offline', this.offlineHandler);
  }
}
