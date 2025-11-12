import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Task } from './task';
import { Task as TaskModel } from '../../models/task.model';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

describe('Task', () => {
  let component: Task;
  let fixture: ComponentFixture<Task>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Task, FormsModule],
      providers: [provideNoopAnimations()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Task);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit updateTask event on update', () => {
    const task: TaskModel = { id: '1', title: 'Test Task', description: 'Test Description', columnId: '1' };
    component.task = task;
    spyOn(component.updateTask, 'emit');
    component.update();
    expect(component.updateTask.emit).toHaveBeenCalledWith(task);
  });

  it('should emit deleteTask event on delete', () => {
    const task: TaskModel = { id: '1', title: 'Test Task', description: 'Test Description', columnId: '1' };
    component.task = task;
    spyOn(component.deleteTask, 'emit');
    component.delete();
    expect(component.deleteTask.emit).toHaveBeenCalledWith('1');
  });
});
