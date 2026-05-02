class User {
  public id: number;
  protected name: string;
  protected email: string;
  private password: string;
  public phone: string;
  private _age: number;
  public notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this._age = 0;
    this.age = age;
  }

  get age(): number {
    return this._age;
  }

  set age(value: number) {
    if (value < 18 || value > 60) {
      throw new Error("between 18 > 60");
    }
    this._age = value;
  }

  displayInfo() {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Age: ${this._age}`);
  }
}

class Admin extends User {
  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }

  manageNotes(notebook: NoteBook) {
    console.log(`Admin ${this.name} is managing notes in notebook: ${notebook.title}`);
    console.log(`Total notes: ${notebook.getNotes().length}`);
  }
}

class Note {
  public id: number;
  public tittle: string;
  public content: string;
  public userId: User;

  constructor(id: number, tittle: string, content: string, userId: User) {
    this.id = id;
    this.tittle = tittle;
    this.content = content;
    this.userId = userId;
  }

  preview(): string {
    return this.content.length > 50
      ? this.content.substring(0, 50) + "..."
      : this.content;
  }
}

class NoteBook {
  public title: string;
  private notes: Note[] = [];

  constructor(title: string) {
    this.title = title;
  }

  addNote(note: Note) {
    this.notes.push(note);
  }

  removeNote(noteId: number) {
    this.notes = this.notes.filter((note) => note.id !== noteId);
  }

  getNotes(): Note[] {
    return this.notes;
  }
}

class Storage<T> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  removeItem(index: number): void {
    this.items.splice(index, 1);
  }

  getAllItems(): T[] {
    return this.items;
  }
}

const user1 = new User(1, "Ahmed", "ahmed@email.com", "pass123", "01001234567", 25);
const admin1 = new Admin(2, "Sara", "sara@email.com", "adminpass", "01009876543", 30);

const notebook1 = new NoteBook("Work Notes");
const notebook2 = new NoteBook("Personal Notes");

user1.notebooks.push(notebook1);
user1.notebooks.push(notebook2);

const note1 = new Note(1, "Meeting", "Discuss project timeline with the team tomorrow morning.", user1);
const note2 = new Note(2, "Ideas", "New feature ideas for the app.", user1);

notebook1.addNote(note1);
notebook1.addNote(note2);

const storage = new Storage();
storage.addItem(user1);
storage.addItem(admin1);

user1.displayInfo();
console.log(note1.preview());
admin1.manageNotes(notebook1);
console.log(storage.getAllItems());