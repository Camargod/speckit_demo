import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { Column as ColumnModel } from '../../models/column.model';
import { Task as TaskModel } from '../../models/task.model';
import { Task } from '../task/task';

@Component({
  selector: 'app-column',
  imports: [CommonModule, Task, DragDropModule, MatInputModule, MatButtonModule, MatFormFieldModule],
  templateUrl: './column.html',
  styleUrl: './column.scss',
  animations: [
    trigger('taskAnimation', [
      transition('* <=> *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(-15px)' }),
          stagger('50ms',
            animate('550ms ease-out',
              style({ opacity: 1, transform: 'translateY(0px)' })))
        ], { optional: true }),
        query(':leave', [
          animate('50ms', style({ opacity: 0 }))
        ], { optional: true })
      ])
    ])
  ]
})
export class Column {
  @Input() column: ColumnModel | undefined;
  @Output() addTask = new EventEmitter<TaskModel>();
  @Output() updateTask = new EventEmitter<TaskModel>();
  @Output() deleteTask = new EventEmitter<string>();

  addNewTask(title: string) {
    if (this.column) {
      const newTask: TaskModel = {
        id: Date.now().toString(),
        title,
        description: '',
        columnId: this.column.id,
      };
      this.addTask.emit(newTask);
    }
  }

  onUpdateTask(task: TaskModel) {
    this.updateTask.emit(task);
  }

  onDeleteTask(taskId: string) {
    this.deleteTask.emit(taskId);
  }
}
