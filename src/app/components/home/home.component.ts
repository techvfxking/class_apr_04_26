import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class Home {

  protected _inputValue: string = "";
  protected _taskList: Array<TTask> = [];

  protected AddToDoItem = ($event: PointerEvent) => {
    if (this._inputValue.trim() === "") {
      alert("Please enter some valid input...");
      return;
    }
    this._taskList.push({
      content: this._inputValue,
      isCompleted: false
    });
    this._inputValue = "";
  }

  protected DeleteToDoItem = ($event: PointerEvent, index: number) => {
    
  }
}

type TTask = {
  content: string;
  isCompleted: boolean;
}
