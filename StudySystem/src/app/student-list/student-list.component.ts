import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { DataService } from '../services/data.service';
import { Student } from '../modal/student';
import { ToastService } from '../services/toastr.service';
import { ConfirmationDialogService } from '../services/confirmation-dialog.service';

/**
 * Компонент отображения списка студентов
 * Показывает таблицу со всеми студентами и предоставляет возможность их удаления
 */
@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {
  studentsList: Student[] = [];

  constructor(private auth: AuthService,
              private DataService: DataService,
              private toastr: ToastService,
              private confirmationDialogService: ConfirmationDialogService) { }

  ngOnInit(): void {
    this.OnGotAllStudents();
  }
  OnUserLogout() {
    this.auth.logout();
  }

  // Уведомления об удалении студента
  OnShowStudentDeleted() {
    this.toastr.showStudentDeleteSucces();
  }

  /**
   * Загрузка списка всех студентов из базы данных
   */
  OnGotAllStudents() {

    this.DataService.getAllStudents().subscribe(
      {
        next: (res) => this.studentsList = res.map((e: any) => {
          const data = e.payload.doc.data();
          data.id = e.payload.doc.id;
          return data;
        }),
        error: (err) => console.log(err),
        complete: () => console.log("Загрузка завершена")
      });
  }

  /**
   * Удаление студента из базы данных
   * @param student - объект студента для удаления
   */
  OnDeletedStudent(student: Student) {
    if (window.confirm('Вы уверены, что хотите удалить студента ' + student.first_name + " " + student.last_name + "?")) {
      this.DataService.deleteStudent(student);
      this.OnShowStudentDeleted();
    }
  }

  public openConfirmationDialog() {
    this.confirmationDialogService.confirm('Подтвердите действие', 'Вы действительно хотите удалить этого студента?')
      .then((confirmed) => console.log('Пользователь подтвердил:', confirmed))
      .catch(() => console.log('Пользователь отменил диалог'));
  }
}
