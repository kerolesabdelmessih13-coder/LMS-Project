import { Component, OnInit } from '@angular/core';
import { Lesson } from '../models/lesson.model';
import { LessonService } from '../service/lesson.service';

@Component({ selector: 'app-lesson', templateUrl: './lesson.component.html', styleUrls: ['./lesson.component.css'] })
export class LessonComponent implements OnInit {
  listOfLessons: Lesson[] = [];
  newLesson: Lesson = this.emptyLesson();
  selectedLesson: Lesson = this.emptyLesson();
  editing = false;
  searchId = '';
  loading = false;
  isPaginated = false;
  pageNumber = 0;
  pageSize = 5;
  totalPages = 0;
  errorMessage = '';
  successMessage = '';

  constructor(private lessonService: LessonService) {}
  ngOnInit(): void { this.getLessonData(); }
  emptyLesson(): Lesson { return { id: 0, lessonName: '', content: '', courseId: '' }; }

  getLessonData(): void {
    this.loading = true; this.errorMessage = '';
    this.lessonService.getLessons().subscribe({
      next: data => { this.listOfLessons = data; this.isPaginated = false; this.pageNumber = 0; this.totalPages = Math.ceil(data.length / this.pageSize); this.loading = false; },
      error: () => { this.loading = false; this.errorMessage = 'Unable to load lessons. Check the API connection.'; }
    });
  }
  createLesson(lesson: Lesson): void {
    this.errorMessage = ''; this.successMessage = '';
    if (!lesson.lessonName.trim() || !lesson.content.trim() || !lesson.courseId.trim()) { this.errorMessage = 'Complete all lesson fields before saving.'; return; }
    this.lessonService.createLesson(lesson).subscribe({ next: () => { this.successMessage = 'Lesson created successfully.'; this.newLesson = this.emptyLesson(); this.refreshData(); }, error: () => { this.errorMessage = 'Lesson could not be created. Confirm that the course ID exists.'; } });
  }
  selectLesson(lesson: Lesson): void { this.selectedLesson = { ...lesson }; this.editing = true; this.errorMessage = ''; this.successMessage = ''; }
  updateLesson(id: number, lesson: Lesson): void {
    this.errorMessage = ''; this.successMessage = '';
    if (!lesson.lessonName.trim() || !lesson.content.trim() || !lesson.courseId.trim()) { this.errorMessage = 'Complete all lesson fields before updating.'; return; }
    this.lessonService.updateLesson(id, lesson).subscribe({ next: () => { this.successMessage = 'Lesson updated successfully.'; this.editing = false; this.selectedLesson = this.emptyLesson(); this.refreshData(); }, error: () => { this.errorMessage = 'Lesson could not be updated.'; } });
  }
  cancelEdit(): void { this.editing = false; this.selectedLesson = this.emptyLesson(); }
  deleteLesson(id: number): void {
    if (!window.confirm(`Delete lesson ${id}? This action cannot be undone.`)) return;
    this.errorMessage = ''; this.successMessage = '';
    this.lessonService.deleteLesson(id).subscribe({ next: () => { this.successMessage = 'Lesson deleted successfully.'; this.refreshData(); }, error: () => { this.errorMessage = 'Lesson could not be deleted.'; } });
  }
  findLessonById(): void {
    const id = Number(this.searchId);
    if (!id || id < 1) { this.errorMessage = 'Enter a valid lesson ID.'; return; }
    this.loading = true; this.errorMessage = ''; this.successMessage = '';
    this.lessonService.getLessonById(id).subscribe({ next: lesson => { this.listOfLessons = [lesson]; this.isPaginated = false; this.totalPages = 1; this.loading = false; }, error: () => { this.listOfLessons = []; this.loading = false; this.errorMessage = `Lesson ${id} was not found.`; } });
  }
  loadPage(page: number): void {
    if (page < 0 || (this.totalPages > 0 && page >= this.totalPages)) return;
    this.loading = true; this.errorMessage = '';
    this.lessonService.getLessonsByPage(page, this.pageSize).subscribe({ next: result => { this.listOfLessons = result.content; this.pageNumber = result.number; this.totalPages = result.totalPages; this.isPaginated = true; this.loading = false; }, error: () => { this.loading = false; this.errorMessage = 'Lesson pagination is unavailable.'; } });
  }
  refreshData(): void { if (this.isPaginated) this.loadPage(this.pageNumber); else this.getLessonData(); }
  showAllLessons(): void { this.searchId = ''; this.getLessonData(); }
}
