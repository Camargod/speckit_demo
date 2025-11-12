import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-test-material',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './test-material.html',
  styleUrl: './test-material.scss',
})
export class TestMaterial {

}
