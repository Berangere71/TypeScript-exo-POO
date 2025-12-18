class Person {
    // Déclaration des attributs
    public firstName: string;
    public lastName: string;
    public age: number;
    
    // Constructeur
    constructor(firstName: string, lastName: string, age: number) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }
    
    // Méthode pour afficher les informations
    showInfo() {
        console.log("Bonjour", this.firstName, this.lastName, "tu as", this.age, "ans");
    }
}

// Création d'une instance de la classe Person
const personne = new Person("Bérangère", "Brunat", 54);

// Appel de la méthode showInfo
personne.showInfo();

class Animal {
    name: string;
    species: string;
    soundOfCry: string;

    // Constructeur
    constructor(name: string, species: string, soundOfCry: string) {
        this.name = name;          // Initialisation de l'attribut name
        this.species = species;    // Initialisation de l'attribut species
        this.soundOfCry = soundOfCry; // Initialisation de l'attribut soundOfCry
    }

    // Méthode pour faire le son
    makeSound() {
        console.log("Le", this.name, "fait partie de l'espèce", this.species, "il a un cri appelé", this.soundOfCry);
    }
}

// Création d'une instance de la classe Animal
const animaux = new Animal("chimpanzé", "pan troglodyte", "hurlement");

// Appel de la méthode makeSound
animaux.makeSound();

class Book {
    title: string;
    author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }
}

// Tableau pour stocker les livres
let books: Book[] = [];

// Ajout de livres au tableau
books.push(new Book("Dune", "Franck Herbert"));
books.push(new Book("1984", "George Orwell"));
books.push(new Book("Le Petit Prince", "Antoine de Saint-Exupéry"));

// Affichage des informations des livres dans la console
for (let book of books) {
    console.log("Titre :", book.title);
    console.log("Auteur :", book.author);
}

class Rectangle {

    width: number;
    height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;

    }

    getArea(){
        console.log("le rectangle fait", this.width * this.height,"M2");
    }
}

const Rectangles= new Rectangle (6,10);
Rectangles.getArea();

class Student {

    name: string;
    grade: string;

constructor(name: string, grade: string) {
    this.name = name;
    this.grade = grade;

}

}

// Tableau pour stocker les livres
let Students: Student[] = [];

// Ajout de livres au tableau
Students.push(new Student("Bertrand", "bachelier"));
Students.push(new Student("Amaury", "licencier"));
Students.push(new Student("Meiko", "doctorant"));

// Affichage des informations des livres dans la console
for (let student of Students) {
    console.log("nom:", student.name);
    console.log("son niveau d'études:", student.grade);
}


class Movie {

    title: string;
    year: number;

    constructor(title: string, year: number) {

        this.title = title;
        this.year = year;

    }


    getInfo() {
        console.log("Le titre du film est", this.title, "il est sorti en", this.year);
    }
}

// Création d'une instance de Movie
const movie = new Movie("Dune", 2023); 
movie.getInfo();


class Product {
    name: string;
    price: number;

    constructor(name: string, price: number) {
        this.name = name;
        this.price = price;
    }
}

// Tableau pour stocker les produits
let products: Product[] = [];

// Ajout de produits au tableau
products.push(new Product("champignons", 4));
products.push(new Product("céleris", 2));
products.push(new Product("riz", 1.70));
products.push(new Product("yaourts", 3.90));

// Affichage des informations des produits dans la console
for (let product of products) {
    console.log("Le produit :", product.name, "coûte", product.price, "euros");
}

class City {
    name: string;
    population: number;

    constructor(name: string, population: number) {

        this.name = name;
        this.population = population;
    }
    describe() {
        console.log ("la ville de", this.name, "a une population de", this.population)}
    }
    const city = new City ("Paris", 2004987); 
    city.describe(); 

class Computer {
    brand: string;
    ram: number;

    constructor (brand: string, ram: number) {
        this.brand = brand;
        this.ram = ram;
    }

    information(){
        console.log ("le marque d'ordinateur", this.brand, "contient", this.ram, "GO de RAM");
    }
}

const computer = new Computer ("Dell", 16);
computer.information();

class BankAccount {
    private balance : number;

    constructor (balance:number) {
        this.balance = balance;
    }


    public showBalance () : void {

        console.log ("Le solde de votre compte est :", this.balance, "euros")
    }
}

const monCompte = new BankAccount (800);
monCompte.showBalance();

class SafeBox {
    // Propriété privée
    private secretCode: string;

    // Constructeur
    constructor(Code: string) {
        this.secretCode = Code; // Initialisation du code secret
    }

    // Méthode publique pour ouvrir la boîte
    public open(code: string): boolean {
        if (code === this.secretCode) {
            console.log("Boîte ouverte avec succès !");
            return true; // Code correct
        } else {
            console.log("Code incorrect. Accès refusé !");
            return false; // Code incorrect
        }
    }
}

// Utilisation de la classe SafeBox
const maSafeBox = new SafeBox("1234"); // Création d'une SafeBox avec un code secret de "1234"
maSafeBox.open("1234"); // Affiche : Boîte ouverte avec succès !
maSafeBox.open("5678"); // Affiche : Code incorrect. Accès refusé !


class Email {

    private content : string;

    constructor (content: string) {
        this.content = content;
    }

    public read() : void {
        console.log("l'adresse mail est :", this.content);     }
}
const email = new Email ("berangerebrunat@hotmail.fr");

email.read ();


class Thermostat {
    private Temperature : number;

    constructor (temperature:number){

        this.Temperature = temperature;
    }
    public showTemperature() : void {
        console.log ("la température est :", this.Temperature, "°C")
    }
}
let thermostat = new Thermostat (19);
thermostat.showTemperature();

// class Door {
//     // Propriété privée pour représenter l'état de la porte
//     private isLocked: boolean;

//     // Constructeur pour initialiser l'état de la porte
//     constructor() {
//         this.isLocked = false; // La porte est déverrouillée par défaut
//     }

//     // Méthode pour déverrouiller la porte
//     public unlock(): void {
//         if (this.isLocked) {
//             this.isLocked = false; // Déverrouille la porte
//             console.log("La porte a été déverrouillée.");
//         } else {
//             console.log("La porte est déjà déverrouillée.");
//         }
//     }

//     // Méthode pour verrouiller la porte
//     public lock(): void {
//         if (!this.isLocked) {
//             this.isLocked = true; // Verrouille la porte
//             console.log("La porte a été verrouillée.");
//         } else {
//             console.log("La porte est déjà verrouillée.");
//         }
//     }

//     // Méthode pour afficher l'état de la porte
//     public showStatus(): void {
//         const status = this.isLocked ? "verrouillée" : "déverrouillée";
//         console.log(`La porte est ${status}.`);
//     }
// }

// // Utilisation de la classe Door
// const maPorte = new Door(); // Création d'une instance de la classe Door
// maPorte.showStatus(); // Affiche l'état de la porte (déverrouillée)

// maPorte.lock(); // Verrouille la porte
// maPorte.showStatus(); // Affiche l'état de la porte (verrouillée)

// // maPorte.unlock(); // Déverrouille la porte
// maPorte.showStatus(); // Affiche l'état de la porte (déverrouillée)


class Door {
    private isLocked: string; // Changer le nom pour refléter son utilisation

    constructor(key: string) {
        this.isLocked = key; // Initialisation de la clé de verrouillage
    }

    public open(key: string): boolean {
        if (key === this.isLocked) {
            console.log("La porte s'ouvre avec succès.");
            return true; // La porte s'ouvre
        } else {
            console.log("Ce n'est pas la bonne clé, la porte ne s'ouvre pas.");
            return false; // La porte ne s'ouvre pas
        }
    }
}

// Utilisation de la classe Door
const myDoor = new Door("coeur"); // Utiliser une majuscule pour le nom de la classe
myDoor.open("coeur"); // Affiche : La porte s'ouvre avec succès.
myDoor.open("carreau"); // Affiche : Ce n'est pas la bonne clé, la porte ne s'ouvre pas.


class Score {
    private point: number;

    // Constructeur
    constructor(point: number) {
        this.point = point; // Initialisation avec la valeur passée
    }

    // Méthode pour ajouter des points
    public addPoint(value: number): void {
        if (value < 0) {
            console.log("Vous ne pouvez pas avoir un score négatif");
        } else {
            this.point += value; // Ajout des points
            console.log("Points ajoutés :", value, "Nouveau score :",this.point);
        }
    }

    // Méthode pour afficher le score
    public showScore(): void {
        console.log("Le score actuel est :", this.point);
    }
}

// Utilisation de la classe Score
const myScore = new Score(0); // Création d'une instance avec un score initial de 0
myScore.addPoint(10); // Ajoute 10 points
myScore.addPoint(5);  // Ajoute 5 points
myScore.addPoint(-3); // Essaie d'ajouter un nombre négatif de points
myScore.showScore();  // Affiche le score actuel

class Light {
    // Propriété privée pour représenter l'état de la lumière
    private isOn: boolean;

    // Constructeur pour initialiser l'état de la lumière
    constructor() {
        this.isOn = false; // La lumière est éteinte par défaut
    }

    // Méthode pour allumer la lumière
    public turnOn(): void {
        if (!this.isOn) {
            this.isOn = true; // Change l'état à "allumé"
            console.log("La lumière est allumée.");
        } else {
            console.log("La lumière est déjà allumée.");
        }
    }

    // Méthode pour éteindre la lumière
    public turnOff(): void {
        if (this.isOn) {
            this.isOn = false; // Change l'état à "éteint"
            console.log("La lumière est éteinte.");
        } else {
            console.log("La lumière est déjà éteinte.");
        }
    }

    // Méthode pour afficher l'état de la lumière
    public showStatus(): void {
        const status = this.isOn ? "allumée" : "éteinte";
        console.log("La lumière est", status);
    }
}

// Utilisation de la classe Light
const maLumiere = new Light(); // Création d'une instance de Light
maLumiere.showStatus(); // Affiche l'état actuel de la lumière
maLumiere.turnOn();     // Allume la lumière
maLumiere.turnOff();    // Éteint la lumière
maLumiere.turnOff();    // Essaie d'éteindre la lumière déjà éteinte
maLumiere.showStatus(); // Affiche l'état actuel de la lumière



class Car {
    private vitesse: number; // Propriété privée pour stocker la vitesse de la voiture

    // Constructeur de la classe qui initialise la vitesse
    constructor(vitesse: number) {
        this.vitesse = vitesse; // Initialisation de la vitesse avec la valeur passée
    }

    // Méthode pour afficher la vitesse
    public showspeed(): void {
        if (this.vitesse > 0) {
            console.log("La vitesse de la voiture est :", this.vitesse, "km/h");
        } else {
            console.log("La voiture est à l'arrêt.");
        }
    }
}

// Utilisation de la classe Car
const car = new Car(90); // Crée une instance de Car avec une vitesse initiale de 90
car.showspeed(); // Affiche la vitesse


class Password {
    private value : string;

    constructor (value:string) {
        this.value = value;
    }

    public check(password: string) : boolean {
        return password === this.value;
    }
}
const MyPassword = new Password ("MDP");
console.log (MyPassword.check("MDP"));
console.log (MyPassword.check ("False"));

class Wallet {

    private money : number;

    constructor (money: number) {
    
    this.money = money;

    }

    public addMoney (value : number) : void {
        if(value<0) {
            console.log ("Vous ne pouvez pas avoir de l'argent en négatif dans votre portefeuille");
        }
        else {
            this.money += value;
            console.log("votre portefeuille contient", value, "euros");
        }

  
    public showMoney(): void {
        console.log("Votre portefeuille contient désormais", this.money, "euros"); 
    }
}
}

const MyWallet = new Wallet (0);
MyWallet.addMoney (10);
MyWallet.addMoney (15);
MyWallet.showMoney ();

class User {
    private password: string; // Propriété privée pour stocker le mot de passe
    public username: string;   // Propriété publique pour stocker le nom d'utilisateur

    // Constructeur pour initialiser le nom d'utilisateur et le mot de passe
    constructor(username: string, password: string) {
        this.username = username; // Initialisation de username
        this.password = password; // Initialisation de password
    }

    // Méthode pour vérifier le mot de passe
    public checkPassword(pass: string): boolean {
        return pass === this.password; // Renvoie true si le mot de passe est correct
    }

    // Getter pour obtenir le nom d'utilisateur
    get getUsername(): string {
        return this.username; // Renvoie le nom d'utilisateur
    }

    // Setter pour modifier le nom d'utilisateur
    set setUsername(newUsername: string) {
        this.username = newUsername; // Modifie le nom d'utilisateur
    }
}

// Utilisation de la classe User
const user = new User("JohnDoe", "securePassword123"); // Création d'une instance de User

// Vérification du mot de passe
console.log(user.checkPassword("securePassword123")); // Affiche: true
console.log(user.checkPassword("wrongPassword")); // Affiche: false

// Utilisation des accesseurs get et set
console.log(user.getUsername); // Affiche: JohnDoe
user.setUsername = "JaneDoe"; // Changement du nom d'utilisateur
console.log(user.getUsername); // Affiche: JaneDoe


class Car {
    private brand: string; // Propriété privée pour la marque
    private speed: number; // Propriété privée pour la vitesse

    constructor(brand: string, speed: number) {
        this.brand = brand; // Initialisation de la marque
        this.speed = speed; // Initialisation de la vitesse
    }

    // Getter pour obtenir la marque
    get getBrand(): string {
        return this.brand; // Renvoie la marque
    }

    // Setter pour modifier la marque de la voiture
    set setBrand(newBrand: string) {
        this.brand = newBrand; // Met à jour la marque
    }

    // Getter pour obtenir la vitesse
    public get getSpeed(): number {
        return this.speed; // Renvoie la vitesse
    }

    // Setter pour modifier la vitesse
    public set setSpeed(newSpeed: number) {
        if (newSpeed < 0) {
            console.log("La voiture ne peut pas avoir une vitesse négative");
        } else {
            this.speed = newSpeed; // Met à jour la vitesse
            console.log("Ma", this.brand, "roule à", this.speed, "Km/h");
        }
    }
}

// Utilisation de la classe Car
const cars = new Car("Mercedes", 180); // Création d'une instance de Car
console.log(cars.getBrand); // Affiche la marque de la voiture
console.log(cars.getSpeed); // Affiche la vitesse actuelle
cars.setSpeed = 200; // Met à jour la vitesse à 200 Km/h
cars.setSpeed = -50; // Essaie de mettre une vitesse négative




class Student {
    public name: string; // Propriété publique pour le nom de l'étudiant
    private average: number; // Propriété privée pour la moyenne
    private grades: number[]; // Tableau pour stocker les notes

    // Constructeur pour initialiser le nom et le tableau de notes
    constructor(name: string) {
        this.name = name; // Initialisation du nom
        this.average = 0; // Initialisation de la moyenne à 0
        this.grades = []; // Initialise le tableau des notes
    }

    // Méthode pour ajouter une note
    public addGrade(grade: number): void {
        if (grade < 0 || grade > 20) {
            console.log("La note doit être comprise entre 0 et 20");
        } else {
            this.grades.push(grade); // Ajoute la note au tableau
            this.setAverage(this.calculateAverage()); // Met à jour la moyenne
            console.log("Note ajoutée :", grade);
        }
    }

    // Méthode pour calculer la moyenne des notes
    private calculateAverage(): number {
        if (this.grades.length === 0) {
            return 0; // Évite la division par zéro si aucune note n'est ajoutée
        }
        const total = this.grades.reduce((acc, grade) => acc + grade, 0); // Somme des notes
        return total / this.grades.length; // Calcul de la moyenne
    }

    // Setter pour définir la moyenne
    public setAverage(value: number): void {
        this.average = value; // Met à jour la moyenne
    }

    // Getter pour obtenir la moyenne
    public getAverage(): number {
        return this.average; // Renvoie la moyenne
    }

    // Méthode pour afficher les informations de l'étudiant
    public showInfo(): void {
        console.log("Nom de l'étudiant :", this.name);
        console.log("Moyenne :",this.getAverage().toFixed(2));
        console.log(`Notes : ${this.grades.join(", ")}`);
    }
}

// Utilisation de la classe Student
const student1 = new Student("Alice"); // Création d'une instance de Student
student1.addGrade(10); // Ajoute une note de 85
student1.addGrade(12); // Ajoute une note de 90
student1.addGrade(6); // Ajoute une note de 78
student1.addGrade(21); // Essaye d'ajouter une note invalide
student1.showInfo(); // Affiche les informations de l'étudiant