import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task as TaskModel } from '../../models/task.model';

@Component({
  selector: 'app-task',
  imports: [CommonModule, FormsModule],
  templateUrl: './task.html',
  styleUrl: './task.scss',
})
export class Task {
  @Input() task: TaskModel | undefined;
  @Output() updateTask = new EventEmitter<TaskModel>();
  @Output() deleteTask = new EventEmitter<string>();

  update() {
    if (this.task) {
      this.updateTask.emit(this.task);
    }
  }

  delete() {
    if (this.task) {
      this.deleteTask.emit(this.task.id);
    }
  }
}
