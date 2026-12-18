import { Component, OnInit } from '@angular/core';
import { User } from '../models/user.model';
import { UserService } from '../service/user.service';

@Component({ selector: 'app-user', templateUrl: './user.component.html', styleUrls: ['./user.component.css'] })
export class UserComponent implements OnInit {
  listOfUsers: User[] = [];
  newUser: User = this.emptyUser();
  selectedUser: User = this.emptyUser();
  editing = false;
  searchId = '';
  loading = false;
  isPaginated = false;
  pageNumber = 0;
  pageSize = 5;
  totalPages = 0;
  errorMessage = '';
  successMessage = '';

  constructor(private userService: UserService) {}
  ngOnInit(): void { this.getUserData(); }
  emptyUser(): User { return { id: 0, firstName: '', lastName: '', email: '', password: '', role: 'USER' }; }

  getUserData(): void {
    this.loading = true; this.errorMessage = '';
    this.userService.getUsers().subscribe({ next: data => { this.listOfUsers = data; this.isPaginated = false; this.pageNumber = 0; this.totalPages = Math.ceil(data.length / this.pageSize); this.loading = false; }, error: () => { this.loading = false; this.errorMessage = 'Unable to load users. Check the API connection.'; } });
  }
  createUser(user: User): void {
    this.errorMessage = ''; this.successMessage = '';
    if (!user.firstName.trim() || !user.lastName.trim() || !user.email.trim() || !user.password.trim() || !user.role.trim()) { this.errorMessage = 'Complete all user fields. A password is required for a new account.'; return; }
    this.userService.createUser(user).subscribe({ next: () => { this.successMessage = 'User created successfully.'; this.newUser = this.emptyUser(); this.refreshData(); }, error: () => { this.errorMessage = 'User could not be created. Check the email and role values.'; } });
  }
  selectUser(user: User): void { this.selectedUser = { ...user, password: '' }; this.editing = true; this.errorMessage = ''; this.successMessage = ''; }
  updateUser(id: number, user: User): void {
    this.errorMessage = ''; this.successMessage = '';
    if (!user.firstName.trim() || !user.lastName.trim() || !user.email.trim() || !user.role.trim()) { this.errorMessage = 'Complete the user details before updating.'; return; }
    this.userService.updateUser(id, user).subscribe({ next: () => { this.successMessage = 'User updated successfully.'; this.editing = false; this.selectedUser = this.emptyUser(); this.refreshData(); }, error: () => { this.errorMessage = 'User could not be updated.'; } });
  }
  cancelEdit(): void { this.editing = false; this.selectedUser = this.emptyUser(); }
  deleteUser(id: number): void {
    if (!window.confirm(`Delete user ${id}? This action cannot be undone.`)) return;
    this.errorMessage = ''; this.successMessage = '';
    this.userService.deleteUser(id).subscribe({ next: () => { this.successMessage = 'User deleted successfully.'; this.refreshData(); }, error: () => { this.errorMessage = 'User could not be deleted. The user may still have enrollments.'; } });
  }
  findUserById(): void {
    const id = Number(this.searchId);
    if (!id || id < 1) { this.errorMessage = 'Enter a valid user ID.'; return; }
    this.loading = true; this.errorMessage = ''; this.successMessage = '';
    this.userService.getUserById(id).subscribe({ next: user => { this.listOfUsers = [user]; this.isPaginated = false; this.totalPages = 1; this.loading = false; }, error: () => { this.listOfUsers = []; this.loading = false; this.errorMessage = `User ${id} was not found.`; } });
  }
  loadPage(page: number): void {
    if (page < 0 || (this.totalPages > 0 && page >= this.totalPages)) return;
    this.loading = true; this.errorMessage = '';
    this.userService.getUsersByPage(page, this.pageSize).subscribe({ next: result => { this.listOfUsers = result.content; this.pageNumber = result.number; this.totalPages = result.totalPages; this.isPaginated = true; this.loading = false; }, error: () => { this.loading = false; this.errorMessage = 'User pagination is unavailable.'; } });
  }
  refreshData(): void { if (this.isPaginated) this.loadPage(this.pageNumber); else this.getUserData(); }
  showAllUsers(): void { this.searchId = ''; this.getUserData(); }
}
