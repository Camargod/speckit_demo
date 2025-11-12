import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { BoardService } from '../../services/board';
import { Task as TaskModel } from '../../models/task.model';
import { Column } from '../column/column';
import { Board } from '../../models/board.model';

@Component({
  selector: 'app-board',
  imports: [CommonModule, Column, DragDropModule],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class BoardComponent {
  boardService = inject(BoardService);
  board: Board;

  constructor() {
    this.board = this.boardService.getBoard();
  }

  addTask(task: TaskModel, columnId: string) {
    this.boardService.addTask(task, columnId);
  }

  updateTask(task: TaskModel) {
    this.boardService.updateTask(task);
  }

  deleteTask(taskId: string) {
    this.boardService.deleteTask(taskId);
  }

  moveTask(taskId: string, columnId: string) {
    this.boardService.moveTask(taskId, columnId);
  }

  drop(event: CdkDragDrop<TaskModel[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }
    this.boardService.saveBoard();
  }
}
