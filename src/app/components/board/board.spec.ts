import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BoardComponent } from './board';
import { BoardService } from '../../services/board';
import { of } from 'rxjs';
import { Board } from '../../models/board.model';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

describe('Board', () => {
  let component: BoardComponent;
  let fixture: ComponentFixture<BoardComponent>;
  let boardService: jasmine.SpyObj<BoardService>;

  beforeEach(async () => {
    const boardServiceSpy = jasmine.createSpyObj('BoardService', [
      'getBoard',
      'addTask',
      'updateTask',
      'deleteTask',
      'moveTask',
    ]);

    const board: Board = {
      columns: [
        { id: '1', title: 'To Do', tasks: [] },
        { id: '2', title: 'In Progress', tasks: [] },
        { id: '3', title: 'Done', tasks: [] },
      ],
    };
    boardServiceSpy.getBoard.and.returnValue(board);

    await TestBed.configureTestingModule({
      imports: [BoardComponent],
      providers: [{ provide: BoardService, useValue: boardServiceSpy }, provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(BoardComponent);
    component = fixture.componentInstance;
    boardService = TestBed.inject(BoardService) as jasmine.SpyObj<BoardService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add a task', () => {
    const task = { id: '1', title: 'Test Task', description: 'Test Description', columnId: '1' };
    component.addTask(task, '1');
    expect(boardService.addTask).toHaveBeenCalledWith(task, '1');
  });

  it('should move a task', () => {
    component.moveTask('1', '2');
    expect(boardService.moveTask).toHaveBeenCalledWith('1', '2');
  });
});
