import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Student } from '../modal/student';
import { Mark } from '../modal/mark';
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { AngularFirestoreCollection } from '@angular/fire/compat/firestore';
@Injectable({
  providedIn: 'root'
})

export class DataService {

  markRef: AngularFirestoreCollection <Mark>;

  constructor(private afs: AngularFirestore) {
    this.markRef = afs.collection<Mark>('Mark');
   }

  studentsList: Student[] = [];
  markList: Mark[] = [];

  /**
   * Добавление нового студента в базу данных
   * @param student - объект студента для добавления
   */
  addStudent(student: Student) {
    student.id = this.afs.createId();
    if (!this.studentsList.includes(student)) {
      this.studentsList.push(student);
    }
    return this.afs.collection('/Students').add(student);
  }

  /**
   * Добавление оценки для студента
   * @param mark - объект оценки
   * @param id - идентификатор студента
   */
  addMark(mark: Mark, id : any){
    this.markList.push(mark)
    return this.afs.doc("/Students/"+id).collection('/Mark').add(mark)
  }

  /**
   * Получение списка всех студентов из базы данных
   * @returns Observable с данными студентов
   */
  getAllStudents() {
    return this.afs.collection('/Students').snapshotChanges();
  }

  /**
   * Получение всех оценок студента
   * @param id - идентификатор студента
   * @returns Observable с данными оценок
   */
  getAllMarks(id : any) {
    return this.afs.doc("/Students/"+id).collection('/Mark').snapshotChanges();
  }

  /**
   * Получение оценок студента по ID
   * @param id - идентификатор студента
   * @returns Observable с данными оценок
   */
  getMarksById(id : any) {
    return this.afs.doc("/Students/"+id).collection('/Mark').valueChanges();
  }

  /**
   * Получение данных студента по ID
   * @param id - идентификатор студента
   * @returns Observable с данными студента
   */
  getStudentById(id : any) {
    return this.afs.doc("/Students/"+id).valueChanges();
  }

  /**
   * Удаление студента из базы данных
   * @param student - объект студента для удаления
   */
  deleteStudent(student: Student) {
    if (this.studentsList.indexOf(student) !== -1) {
      const index: number = this.studentsList.indexOf(student);
      const removed = this.studentsList.splice(index, 1);
      console.warn("Удален студент: " + removed);
    }
    this.afs.doc('/Students/' + student.id).delete();
  }

  /**
   * Удаление оценки студента
   * @param mark - объект оценки для удаления
   * @param id - идентификатор студента
   */
  deleteMark(mark: Mark, id: any) {
    if (this.markList.indexOf(mark) !== -1) {
      const index: number = this.markList.indexOf(mark);
      const removed = this.markList.splice(index, 1);
      console.warn("Удалена оценка: " + removed);
    }
    return this.afs.doc("/Students/"+id).collection("/Mark" + id).add(mark)
  }
}
