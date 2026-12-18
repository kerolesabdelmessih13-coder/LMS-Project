import { Component, OnInit } from '@angular/core';
import { Enrollment } from '../models/enrollment.model';
import { EnrollmentService } from '../service/enrollment.service';

@Component({ selector: 'app-enrollment', templateUrl: './enrollment.component.html', styleUrls: ['./enrollment.component.css'] })
export class EnrollmentComponent implements OnInit {
  listOfEnrollments: Enrollment[] = [];
  newEnrollment: Enrollment = this.emptyEnrollment();
  selectedEnrollment: Enrollment = this.emptyEnrollment();
  editing = false;
  searchId = '';
  userFilterId = '';
  showingUserEnrollments = false;
  loading = false;
  isPaginated = false;
  pageNumber = 0;
  pageSize = 5;
  totalPages = 0;
  errorMessage = '';
  successMessage = '';

  constructor(private enrollmentService: EnrollmentService) {}
  ngOnInit(): void { this.getEnrollmentData(); }
  emptyEnrollment(): Enrollment { return { id: 0, courseId: 0, userId: 0 }; }

  getEnrollmentData(): void {
    this.loading = true; this.errorMessage = '';
    this.enrollmentService.getEnrollments().subscribe({ next: data => { this.listOfEnrollments = data; this.isPaginated = false; this.showingUserEnrollments = false; this.pageNumber = 0; this.totalPages = Math.ceil(data.length / this.pageSize); this.loading = false; }, error: () => { this.loading = false; this.errorMessage = 'Unable to load enrollments. Check the API connection.'; } });
  }
  createEnrollment(enrollment: Enrollment): void {
    this.errorMessage = ''; this.successMessage = '';
    if (!enrollment.courseId || !enrollment.userId) { this.errorMessage = 'Enter an existing course ID and user ID.'; return; }
    this.enrollmentService.createEnrollment(enrollment).subscribe({ next: () => { this.successMessage = 'Enrollment created successfully.'; this.newEnrollment = this.emptyEnrollment(); this.refreshData(); }, error: () => { this.errorMessage = 'Enrollment could not be created. Confirm that the course and user IDs exist.'; } });
  }
  selectEnrollment(enrollment: Enrollment): void { this.selectedEnrollment = { ...enrollment }; this.editing = true; this.errorMessage = ''; this.successMessage = ''; }
  updateEnrollment(id: number, enrollment: Enrollment): void {
    this.errorMessage = ''; this.successMessage = '';
    if (!enrollment.courseId || !enrollment.userId) { this.errorMessage = 'Enter an existing course ID and user ID.'; return; }
    this.enrollmentService.updateEnrollment(id, enrollment).subscribe({ next: () => { this.successMessage = 'Enrollment updated successfully.'; this.editing = false; this.selectedEnrollment = this.emptyEnrollment(); this.refreshData(); }, error: () => { this.errorMessage = 'Enrollment could not be updated.'; } });
  }
  cancelEdit(): void { this.editing = false; this.selectedEnrollment = this.emptyEnrollment(); }
  deleteEnrollment(id: number): void {
    if (!window.confirm(`Delete enrollment ${id}? This action cannot be undone.`)) return;
    this.errorMessage = ''; this.successMessage = '';
    this.enrollmentService.deleteEnrollment(id).subscribe({ next: () => { this.successMessage = 'Enrollment deleted successfully.'; this.refreshData(); }, error: () => { this.errorMessage = 'Enrollment could not be deleted.'; } });
  }
  findEnrollmentById(): void {
    const id = Number(this.searchId);
    if (!id || id < 1) { this.errorMessage = 'Enter a valid enrollment ID.'; return; }
    this.loading = true; this.errorMessage = ''; this.successMessage = '';
    this.enrollmentService.getEnrollmentById(id).subscribe({ next: item => { this.listOfEnrollments = [item]; this.isPaginated = false; this.showingUserEnrollments = false; this.totalPages = 1; this.loading = false; }, error: () => { this.listOfEnrollments = []; this.loading = false; this.errorMessage = `Enrollment ${id} was not found.`; } });
  }
  loadPage(page: number): void {
    if (page < 0 || (this.totalPages > 0 && page >= this.totalPages)) return;
    this.loading = true; this.errorMessage = '';
    this.enrollmentService.getEnrollmentsByPage(page, this.pageSize).subscribe({ next: result => { this.listOfEnrollments = result.content; this.pageNumber = result.number; this.totalPages = result.totalPages; this.isPaginated = true; this.showingUserEnrollments = false; this.loading = false; }, error: () => { this.loading = false; this.errorMessage = 'Enrollment pagination is unavailable.'; } });
  }
  filterByUser(): void {
    const id = Number(this.userFilterId);
    if (!id || id < 1) { this.errorMessage = 'Enter a valid user ID.'; return; }
    this.loading = true; this.errorMessage = ''; this.successMessage = '';
    this.enrollmentService.getUserEnrollments(id, 0, this.pageSize).subscribe({ next: result => { this.listOfEnrollments = result.content; this.pageNumber = result.number; this.totalPages = result.totalPages; this.isPaginated = true; this.showingUserEnrollments = true; this.loading = false; }, error: () => { this.loading = false; this.errorMessage = `Could not load enrollments for user ${id}.`; } });
  }
  private loadCurrentPage(): void {
    if (this.showingUserEnrollments && this.userFilterId) {
      this.loading = true;
      this.enrollmentService.getUserEnrollments(Number(this.userFilterId), this.pageNumber, this.pageSize).subscribe({ next: result => { this.listOfEnrollments = result.content; this.pageNumber = result.number; this.totalPages = result.totalPages; this.loading = false; }, error: () => { this.loading = false; this.errorMessage = 'Could not load this page of user enrollments.'; } });
    } else { this.loadPage(this.pageNumber); }
  }
  previousPage(): void { if (this.pageNumber > 0) { this.pageNumber--; this.loadCurrentPage(); } }
  nextPage(): void { if (this.pageNumber + 1 < this.totalPages) { this.pageNumber++; this.loadCurrentPage(); } }
  refreshData(): void { if (this.isPaginated) this.loadCurrentPage(); else this.getEnrollmentData(); }
  showAllEnrollments(): void { this.searchId = ''; this.userFilterId = ''; this.getEnrollmentData(); }
}
