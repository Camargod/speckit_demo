import { Injectable } from '@angular/core';
import { Board } from '../models/board.model';
import { Column } from '../models/column.model';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class BoardService {
  private _board: Board = { columns: [] };

  constructor() {
    this.loadBoard();
  }

  getBoard(): Board {
    return this._board;
  }

  private loadBoard() {
    const board = localStorage.getItem('board');
    if (board) {
      this._board = JSON.parse(board);
    } else {
      // Initialize with default data if no board is found in local storage
      this._board = {
        columns: [
          { id: '1', title: 'To Do', tasks: [] },
          { id: '2', title: 'In Progress', tasks: [] },
          { id: '3', title: 'Done', tasks: [] },
        ],
      };
    }
  }

  saveBoard() {
    localStorage.setItem('board', JSON.stringify(this._board));
  }

  addTask(task: Task, columnId: string) {
    const column = this._board.columns.find((c) => c.id === columnId);
    if (column) {
      column.tasks.push(task);
      this.saveBoard();
    }
  }

  updateTask(updatedTask: Task) {
    this._board.columns.forEach((column) => {
      const taskIndex = column.tasks.findIndex((task) => task.id === updatedTask.id);
      if (taskIndex > -1) {
        column.tasks[taskIndex] = updatedTask;
        this.saveBoard();
      }
    });
  }

  deleteTask(taskId: string) {
    this._board.columns.forEach((column) => {
      column.tasks = column.tasks.filter((task) => task.id !== taskId);
    });
    this.saveBoard();
  }

  moveTask(taskId: string, newColumnId: string) {
    let taskToMove: Task | undefined;
    let oldColumn: Column | undefined;

    // Find the task and its old column
    for (const column of this._board.columns) {
      const taskIndex = column.tasks.findIndex((task) => task.id === taskId);
      if (taskIndex > -1) {
        taskToMove = column.tasks.splice(taskIndex, 1)[0];
        oldColumn = column;
        break;
      }
    }

    // Add the task to the new column
    if (taskToMove) {
      const newColumn = this._board.columns.find((c) => c.id === newColumnId);
      if (newColumn) {
        newColumn.tasks.push(taskToMove);
        this.saveBoard();
      }
    }
  }
}
